package com.skillforge.controller;

import com.skillforge.model.Quiz;
import com.skillforge.model.QuizAttempt;
import com.skillforge.service.QuizService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/quizzes")
@RequiredArgsConstructor
public class QuizController {

    private final QuizService quizService;

    @GetMapping("/course/{courseId}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<Quiz>> getCourseQuizzes(@PathVariable Long courseId) {
        return ResponseEntity.ok(quizService.getQuizzesForCourse(courseId));
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Quiz> getQuiz(@PathVariable Long id) {
        return ResponseEntity.ok(quizService.getQuizById(id));
    }

    @PostMapping("/{id}/attempt")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<QuizAttempt> submitAttempt(
            @PathVariable Long id,
            @RequestBody Map<Long, Long> answers) {
        return ResponseEntity.ok(quizService.submitAttempt(id, 1L, answers));
    }

    @GetMapping("/{id}/my-attempts")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<QuizAttempt>> myAttempts(@PathVariable Long id) {
        return ResponseEntity.ok(quizService.getMyAttempts(1L, id));
    }
}
