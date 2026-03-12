package com.skillforge.dto.request;

import com.skillforge.model.enums.CourseLevel;
import jakarta.validation.constraints.*;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class CourseRequest {

    @NotBlank(message = "Title is required")
    @Size(max = 200)
    private String title;

    private String description;

    @NotBlank(message = "Category is required")
    private String category;

    @NotNull(message = "Level is required")
    private CourseLevel level;

    @NotNull
    @DecimalMin(value = "0.0")
    private BigDecimal price;

    private String thumbnailUrl;
    private String outcomes;
    private String requirements;
}
