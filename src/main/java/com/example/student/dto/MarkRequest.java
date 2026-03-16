package com.example.student.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record MarkRequest(
        @NotNull Long studentId,
        @NotNull @Min(0) @Max(100) Integer score
) {
}
