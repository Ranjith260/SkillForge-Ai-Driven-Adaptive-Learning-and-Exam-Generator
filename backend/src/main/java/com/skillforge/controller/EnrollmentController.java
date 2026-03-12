package com.skillforge.controller;

import com.skillforge.model.Enrollment;
import com.skillforge.service.EnrollmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/enrollments")
@RequiredArgsConstructor
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    @PostMapping("/{courseId}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<Enrollment> enroll(@PathVariable Long courseId) {
        // In production: resolve studentId from JWT principal
        return ResponseEntity.status(201).body(enrollmentService.enroll(1L, courseId));
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<Enrollment>> myEnrollments() {
        return ResponseEntity.ok(enrollmentService.getMyEnrollments(1L));
    }

    @GetMapping("/{courseId}/progress")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<Enrollment> progress(@PathVariable Long courseId) {
        return ResponseEntity.ok(enrollmentService.getEnrollment(1L, courseId));
    }
}
