package com.skillforge.service;

import com.skillforge.dto.request.LoginRequest;
import com.skillforge.dto.request.RegisterRequest;
import com.skillforge.dto.response.JwtResponse;
import com.skillforge.model.User;
import com.skillforge.model.enums.Role;
import com.skillforge.model.enums.UserStatus;
import com.skillforge.repository.UserRepository;
import com.skillforge.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository        userRepository;
    private final PasswordEncoder       passwordEncoder;
    private final JwtTokenProvider      jwtTokenProvider;
    private final AuthenticationManager authenticationManager;

    @Transactional
    public JwtResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email already registered: " + request.getEmail());
        }

        UserStatus initialStatus = request.getRole() == Role.INSTRUCTOR
                ? UserStatus.INACTIVE
                : UserStatus.ACTIVE;

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole())
                .status(initialStatus)
                .build();

        userRepository.save(user);
        log.info("New {} registered: {}", request.getRole(), request.getEmail());

        if (request.getRole() == Role.INSTRUCTOR) {
            return JwtResponse.builder()
                    .userId(user.getId())
                    .name(user.getName())
                    .email(user.getEmail())
                    .role(user.getRole().name())
                    .tokenType("pending_approval")
                    .build();
        }

        return buildJwtResponse(user);
    }

    public JwtResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        Optional<User> optUser = userRepository.findByEmail(request.getEmail());
        if (optUser.isEmpty()) {
            throw new IllegalArgumentException("User not found");
        }
        User user = optUser.get();

        if (user.getStatus() == UserStatus.SUSPENDED) {
            throw new IllegalArgumentException("Account suspended. Contact support.");
        }
        if (user.getStatus() == UserStatus.INACTIVE) {
            throw new IllegalArgumentException("Account pending approval by admin.");
        }

        log.info("User logged in: {}", request.getEmail());
        return buildJwtResponse(user);
    }

    private JwtResponse buildJwtResponse(User user) {
        org.springframework.security.core.userdetails.UserDetails userDetails =
                new org.springframework.security.core.userdetails.User(
                        user.getEmail(),
                        user.getPassword(),
                        List.of(new SimpleGrantedAuthority("ROLE_" + user.getRole().name()))
                );

        String accessToken  = jwtTokenProvider.generateToken(userDetails);
        String refreshToken = jwtTokenProvider.generateRefreshToken(userDetails);

        return JwtResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .tokenType("Bearer")
                .userId(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole().name())
                .build();
    }
}
