package com.skillforge.controller;

import com.skillforge.model.ActivityLog;
import com.skillforge.model.User;
import com.skillforge.model.enums.UserStatus;
import com.skillforge.service.ActivityLogService;
import com.skillforge.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UserService        userService;
    private final ActivityLogService activityLogService;

    // ── Users ─────────────────────────────────────────────────
    @GetMapping("/users")
    public ResponseEntity<Page<User>> getAllStudents(
            @RequestParam(required = false) String query,
            @RequestParam(defaultValue = "0")  int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(userService.getAllStudents(query, page, size));
    }

    @PatchMapping("/users/{id}/status")
    public ResponseEntity<User> updateUserStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        UserStatus status = UserStatus.valueOf(body.get("status").toUpperCase());
        return ResponseEntity.ok(userService.updateUserStatus(id, status));
    }

    // ── Instructors ───────────────────────────────────────────
    @GetMapping("/instructors")
    public ResponseEntity<Page<User>> getAllInstructors(
            @RequestParam(required = false) String query,
            @RequestParam(defaultValue = "0")  int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(userService.getAllInstructors(query, page, size));
    }

    @GetMapping("/instructors/pending")
    public ResponseEntity<Page<User>> getPendingInstructors(
            @RequestParam(defaultValue = "0")  int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(userService.getPendingInstructors(page, size));
    }

    @PatchMapping("/instructors/{id}/approve")
    public ResponseEntity<User> approveInstructor(@PathVariable Long id) {
        return ResponseEntity.ok(userService.approveInstructor(id));
    }

    // ── Logs ──────────────────────────────────────────────────
    @GetMapping("/logs")
    public ResponseEntity<Page<ActivityLog>> getLogs(
            @RequestParam(required = false) String type,
            @RequestParam(defaultValue = "0")  int page,
            @RequestParam(defaultValue = "50") int size) {
        if (type != null) return ResponseEntity.ok(activityLogService.getLogsByType(type, page, size));
        return ResponseEntity.ok(activityLogService.getAllLogs(page, size));
    }

    // ── Platform stats ────────────────────────────────────────
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        return ResponseEntity.ok(Map.of(
            "message", "Platform statistics endpoint — wire up aggregated queries here"
        ));
    }
}
