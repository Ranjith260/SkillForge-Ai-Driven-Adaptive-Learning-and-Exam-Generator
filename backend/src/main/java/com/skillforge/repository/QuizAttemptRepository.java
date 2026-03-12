package com.skillforge.repository;

import com.skillforge.model.QuizAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface QuizAttemptRepository extends JpaRepository<QuizAttempt, Long> {
    List<QuizAttempt> findAllByStudentIdAndQuizId(Long studentId, Long quizId);
    List<QuizAttempt> findAllByStudentId(Long studentId);
    long countByStudentIdAndQuizId(Long studentId, Long quizId);
}
