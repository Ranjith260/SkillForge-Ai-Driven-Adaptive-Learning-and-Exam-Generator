package com.skillforge.dto.response;

import com.skillforge.model.enums.CourseLevel;
import com.skillforge.model.enums.CourseStatus;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data @Builder
public class CourseResponse {
    private Long id;
    private String title;
    private String description;
    private String instructorName;
    private Long instructorId;
    private String category;
    private CourseLevel level;
    private BigDecimal price;
    private String thumbnailUrl;
    private CourseStatus status;
    private Integer totalModules;
    private Double totalHours;
    private Integer enrollmentCount;
    private Double averageRating;
    private LocalDateTime createdAt;
}
