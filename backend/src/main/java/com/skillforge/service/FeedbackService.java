package com.skillforge.service;

import com.skillforge.exception.ResourceNotFoundException;
import com.skillforge.model.Feedback;
import com.skillforge.repository.CourseRepository;
import com.skillforge.repository.FeedbackRepository;
import com.skillforge.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;
    private final UserRepository     userRepository;
    private final CourseRepository   courseRepository;

    public List<Feedback> getCourseFeedback(Long courseId) {
        return feedbackRepository.findAllByCourseId(courseId);
    }

    @Transactional
    public Feedback submitFeedback(Long studentId, Long courseId, int rating, String review) {
        if (feedbackRepository.existsByStudentIdAndCourseId(studentId, courseId)) {
            throw new IllegalArgumentException("You have already submitted feedback for this course");
        }
        if (rating < 1 || rating > 5) {
            throw new IllegalArgumentException("Rating must be between 1 and 5");
        }

        var student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("User", studentId));
        var course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));

        return feedbackRepository.save(Feedback.builder()
                .student(student)
                .course(course)
                .rating(rating)
                .review(review)
                .build());
    }
}
