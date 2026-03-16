package com.example.student.controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.student.dto.TeacherDto;
import com.example.student.dto.TeacherRequest;
import com.example.student.entity.Member;
import com.example.student.entity.Role;
import com.example.student.service.MemberService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/teachers")
public class TeacherController {

    private final MemberService memberService;
    private final PasswordEncoder passwordEncoder;

    public TeacherController(MemberService memberService, PasswordEncoder passwordEncoder) {
        this.memberService = memberService;
        this.passwordEncoder = passwordEncoder;
    }

    @GetMapping
    public List<TeacherDto> allTeachers() {
        return memberService.getAll().stream()
                .filter(m -> m.getRole() == Role.TEACHER)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    @PostMapping
    public ResponseEntity<TeacherDto> createTeacher(@Valid @RequestBody TeacherRequest request) {
        Member existing = memberService.findByUsername(request.username());
        if (existing != null) {
            return ResponseEntity.status(409).build();
        }

        Member teacher = new Member();
        teacher.setUsername(request.username());
        teacher.setPassword(passwordEncoder.encode(request.password()));
        teacher.setDisplayName(request.displayName());
        teacher.setRole(Role.TEACHER);
        teacher.setSubject(request.subject());

        Member saved = memberService.save(teacher);
        return ResponseEntity.ok(toDto(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TeacherDto> updateTeacher(@PathVariable Long id, @Valid @RequestBody TeacherRequest request) {
        Member teacher = memberService.findById(id);
        if (teacher == null || teacher.getRole() != Role.TEACHER) {
            return ResponseEntity.notFound().build();
        }

        teacher.setUsername(request.username());
        teacher.setDisplayName(request.displayName());
        // only update password if provided
        if (request.password() != null && !request.password().trim().isEmpty()) {
            teacher.setPassword(passwordEncoder.encode(request.password()));
        }
        teacher.setSubject(request.subject());

        return ResponseEntity.ok(toDto(memberService.save(teacher)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTeacher(@PathVariable Long id) {
        Member teacher = memberService.findById(id);
        if (teacher == null || teacher.getRole() != Role.TEACHER) {
            return ResponseEntity.notFound().build();
        }
        memberService.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    private TeacherDto toDto(Member member) {
        return new TeacherDto(
                member.getId(),
                member.getUsername(),
                member.getDisplayName(),
                member.getRole(),
                member.getSubject());
    }
}
