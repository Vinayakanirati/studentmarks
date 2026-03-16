package com.example.student.dto;

import com.example.student.entity.Role;

public record TeacherDto(
                Long id,
                String username,
                String displayName,
                Role role,
                String subject) {
}
