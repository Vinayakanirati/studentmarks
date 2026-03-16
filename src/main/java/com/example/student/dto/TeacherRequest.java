package com.example.student.dto;

import jakarta.validation.constraints.NotBlank;

public record TeacherRequest(
                @NotBlank String username,
                @NotBlank String password,
                @NotBlank String displayName,
                @NotBlank String subject) {
}
