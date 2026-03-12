package com.skillforge.service;

import com.skillforge.exception.ResourceNotFoundException;
import com.skillforge.model.Question;
import com.skillforge.model.Quiz;
import com.skillforge.model.QuizAttempt;
import com.skillforge.repository.QuizAttemptRepository;
import com.skillforge.repository.QuizRepository;
import com.skillforge.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class QuizService {

    private final QuizRepository        quizRepository;
    private final QuizAttemptRepository quizAttemptRepository;
    private final UserRepository        userRepository;

    public List<Quiz> getQuizzesForCourse(Long courseId) {
        return quizRepository.findAllByCourseId(courseId);
    }

    public Quiz getQuizById(Long quizId) {
        return quizRepository.findById(quizId)
                .orElseThrow(() -> new ResourceNotFoundException("Quiz", quizId));
    }

    @Transactional
    public QuizAttempt submitAttempt(Long quizId, Long studentId, Map<Long, Long> answers) {
        var quiz    = quizRepository.findById(quizId).orElseThrow(() -> new ResourceNotFoundException("Quiz", quizId));
        var student = userRepository.findById(studentId).orElseThrow(() -> new ResourceNotFoundException("User", studentId));

        int score    = 0;
        int maxScore = quiz.getQuestions().size();

        for (Question question : quiz.getQuestions()) {
            Long selectedOptionId = answers.get(question.getId());
            if (selectedOptionId != null) {
                boolean correct = question.getOptions().stream()
                        .anyMatch(o -> o.getId().equals(selectedOptionId) && Boolean.TRUE.equals(o.getIsCorrect()));
                if (correct) score++;
            }
        }

        boolean passed = maxScore > 0 && (score * 100 / maxScore) >= quiz.getPassingScore();

        QuizAttempt attempt = QuizAttempt.builder()
                .student(student)
                .quiz(quiz)
                .score(score)
                .maxScore(maxScore)
                .passed(passed)
                .submittedAt(LocalDateTime.now())
                .build();

        log.info("Quiz {} attempt by student {}: {}/{} passed={}", quizId, studentId, score, maxScore, passed);
        return quizAttemptRepository.save(attempt);
    }

    public List<QuizAttempt> getMyAttempts(Long studentId, Long quizId) {
        return quizAttemptRepository.findAllByStudentIdAndQuizId(studentId, quizId);
    }
}
