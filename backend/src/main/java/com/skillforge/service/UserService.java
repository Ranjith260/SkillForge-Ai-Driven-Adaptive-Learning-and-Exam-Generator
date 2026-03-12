package com.skillforge.service;

import com.skillforge.exception.ResourceNotFoundException;
import com.skillforge.model.User;
import com.skillforge.model.enums.Role;
import com.skillforge.model.enums.UserStatus;
import com.skillforge.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", id));
    }

    public Page<User> getAllStudents(String query, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return (query != null && !query.isBlank())
                ? userRepository.searchByRole(Role.STUDENT, query, pageable)
                : userRepository.findAllByRole(Role.STUDENT, pageable);
    }

    public Page<User> getAllInstructors(String query, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return (query != null && !query.isBlank())
                ? userRepository.searchByRole(Role.INSTRUCTOR, query, pageable)
                : userRepository.findAllByRole(Role.INSTRUCTOR, pageable);
    }

    public Page<User> getPendingInstructors(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return userRepository.findAllByRoleAndStatus(Role.INSTRUCTOR, UserStatus.INACTIVE, pageable);
    }

    @Transactional
    public User approveInstructor(Long instructorId) {
        User user = userRepository.findById(instructorId)
                .orElseThrow(() -> new ResourceNotFoundException("User", instructorId));
        user.setStatus(UserStatus.ACTIVE);
        log.info("Instructor approved: {}", instructorId);
        return userRepository.save(user);
    }

    @Transactional
    public User updateUserStatus(Long userId, UserStatus status) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", userId));
        user.setStatus(status);
        log.info("User {} status changed to {}", userId, status);
        return userRepository.save(user);
    }

    @Transactional
    public User updateProfile(Long userId, String name, String bio, String avatarUrl) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", userId));
        if (name != null)      user.setName(name);
        if (bio != null)       user.setBio(bio);
        if (avatarUrl != null) user.setAvatarUrl(avatarUrl);
        return userRepository.save(user);
    }
}
