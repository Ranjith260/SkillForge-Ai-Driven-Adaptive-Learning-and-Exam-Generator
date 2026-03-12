package com.skillforge.service;

import com.skillforge.dto.request.CourseRequest;
import com.skillforge.dto.response.CourseResponse;
import com.skillforge.exception.ResourceNotFoundException;
import com.skillforge.model.Course;
import com.skillforge.model.enums.CourseStatus;
import com.skillforge.repository.CourseRepository;
import com.skillforge.repository.EnrollmentRepository;
import com.skillforge.repository.FeedbackRepository;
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
public class CourseService {

    private final CourseRepository     courseRepository;
    private final UserRepository       userRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final FeedbackRepository   feedbackRepository;

    public Page<CourseResponse> getPublishedCourses(String query, String category, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        Page<Course> courses;
        if (query != null && !query.isBlank()) {
            courses = courseRepository.searchPublished(query.trim(), pageable);
        } else if (category != null && !category.isBlank()) {
            courses = courseRepository.findPublishedByCategory(category, pageable);
        } else {
            courses = courseRepository.findAllByStatus(CourseStatus.PUBLISHED, pageable);
        }
        return courses.map(this::toResponse);
    }

    public CourseResponse getCourseById(Long id) {
        return courseRepository.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Course", id));
    }

    @Transactional
    public CourseResponse createCourse(CourseRequest request, Long instructorId) {
        var instructor = userRepository.findById(instructorId)
                .orElseThrow(() -> new ResourceNotFoundException("User", instructorId));

        Course course = Course.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .instructor(instructor)
                .category(request.getCategory())
                .level(request.getLevel())
                .price(request.getPrice())
                .thumbnailUrl(request.getThumbnailUrl())
                .status(CourseStatus.DRAFT)
                .build();

        courseRepository.save(course);
        log.info("Course created by {}: {}", instructorId, course.getTitle());
        return toResponse(course);
    }

    @Transactional
    public CourseResponse submitForReview(Long courseId, Long instructorId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));

        if (!course.getInstructor().getId().equals(instructorId)) {
            throw new IllegalArgumentException("You do not own this course");
        }
        course.setStatus(CourseStatus.PENDING);
        return toResponse(courseRepository.save(course));
    }

    @Transactional
    public CourseResponse approveCourse(Long courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));
        course.setStatus(CourseStatus.PUBLISHED);
        log.info("Course approved: {}", courseId);
        return toResponse(courseRepository.save(course));
    }

    @Transactional
    public CourseResponse rejectCourse(Long courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));
        course.setStatus(CourseStatus.REJECTED);
        return toResponse(courseRepository.save(course));
    }

    @Transactional
    public CourseResponse updateCourse(Long courseId, CourseRequest request, Long instructorId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));

        if (!course.getInstructor().getId().equals(instructorId)) {
            throw new IllegalArgumentException("You do not own this course");
        }
        course.setTitle(request.getTitle());
        course.setDescription(request.getDescription());
        course.setCategory(request.getCategory());
        course.setLevel(request.getLevel());
        course.setPrice(request.getPrice());
        return toResponse(courseRepository.save(course));
    }

    @Transactional
    public void deleteCourse(Long courseId, Long instructorId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", courseId));
        if (!course.getInstructor().getId().equals(instructorId)) {
            throw new IllegalArgumentException("You do not own this course");
        }
        courseRepository.delete(course);
    }

    private CourseResponse toResponse(Course course) {
        long   enrollmentCount = enrollmentRepository.countByCourseId(course.getId());
        Double averageRating   = feedbackRepository.findAverageRatingByCourseId(course.getId());

        return CourseResponse.builder()
                .id(course.getId())
                .title(course.getTitle())
                .description(course.getDescription())
                .instructorName(course.getInstructor().getName())
                .instructorId(course.getInstructor().getId())
                .category(course.getCategory())
                .level(course.getLevel())
                .price(course.getPrice())
                .thumbnailUrl(course.getThumbnailUrl())
                .status(course.getStatus())
                .totalModules(course.getTotalModules())
                .totalHours(course.getTotalHours())
                .enrollmentCount((int) enrollmentCount)
                .averageRating(averageRating)
                .createdAt(course.getCreatedAt())
                .build();
    }
}
