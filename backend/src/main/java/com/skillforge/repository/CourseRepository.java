package com.skillforge.repository;

import com.skillforge.model.Course;
import com.skillforge.model.enums.CourseStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {

    Page<Course> findAllByStatus(CourseStatus status, Pageable pageable);

    List<Course> findAllByInstructorId(Long instructorId);

    @Query("SELECT c FROM Course c WHERE c.status = 'PUBLISHED' AND (LOWER(c.title) LIKE LOWER(CONCAT('%',:q,'%')) OR LOWER(c.category) LIKE LOWER(CONCAT('%',:q,'%')))")
    Page<Course> searchPublished(String q, Pageable pageable);

    @Query("SELECT c FROM Course c WHERE c.status = 'PUBLISHED' AND c.category = :category")
    Page<Course> findPublishedByCategory(String category, Pageable pageable);

    @Query("SELECT AVG(f.rating) FROM Feedback f WHERE f.course.id = :courseId")
    Double findAverageRating(Long courseId);

    long countByStatus(CourseStatus status);
}
