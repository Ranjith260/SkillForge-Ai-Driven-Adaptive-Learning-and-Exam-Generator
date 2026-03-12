package com.skillforge.controller;

import com.skillforge.model.Feedback;
import com.skillforge.service.FeedbackService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/feedback")
@RequiredArgsConstructor
public class FeedbackController {

    private final FeedbackService feedbackService;

    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<Feedback>> getCourseFeedback(@PathVariable Long courseId) {
        return ResponseEntity.ok(feedbackService.getCourseFeedback(courseId));
    }

    @PostMapping("/course/{courseId}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<Feedback> submitFeedback(
            @PathVariable Long courseId,
            @RequestBody Map<String, Object> body) {
        int    rating = (Integer) body.get("rating");
        String review = (String)  body.getOrDefault("review", "");
        return ResponseEntity.status(201).body(feedbackService.submitFeedback(1L, courseId, rating, review));
    }
}
