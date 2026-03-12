package com.skillforge.controller;

import com.skillforge.model.MentorMessage;
import com.skillforge.repository.MentorMessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/mentor")
@RequiredArgsConstructor
public class MentorController {

    private final MentorMessageRepository mentorMessageRepository;

    @GetMapping("/messages")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<MentorMessage>> getMessages() {
        // In production: resolve userId from JWT principal
        return ResponseEntity.ok(mentorMessageRepository.findAllByReceiverIdOrderByCreatedAtAsc(1L));
    }

    @GetMapping("/unread-count")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Long> unreadCount() {
        return ResponseEntity.ok(mentorMessageRepository.countByReceiverIdAndReadAtIsNull(1L));
    }
}
