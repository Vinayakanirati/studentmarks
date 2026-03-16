package com.example.student.dto;

import java.util.Map;

import com.example.student.entity.Role;

public record StudentDto(
                Long id,
                String username,
                String displayName,
                String rollNo,
                Map<String, Integer> marks,
                Role role,
                String subject) {
}
