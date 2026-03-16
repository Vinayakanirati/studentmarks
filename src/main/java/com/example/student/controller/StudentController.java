package com.example.student.controller;

import java.security.Principal;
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

import com.example.student.dto.StudentDto;
import com.example.student.dto.StudentRequest;
import com.example.student.entity.Member;
import com.example.student.entity.Role;
import com.example.student.service.MemberService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final MemberService memberService;
    private final PasswordEncoder passwordEncoder;

    public StudentController(MemberService memberService, PasswordEncoder passwordEncoder) {
        this.memberService = memberService;
        this.passwordEncoder = passwordEncoder;
    }

    @GetMapping("/me")
    public ResponseEntity<StudentDto> me(Principal principal) {
        Member member = memberService.findByUsername(principal.getName());
        if (member == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(toDto(member));
    }

    @GetMapping
    public List<StudentDto> allStudents() {
        return memberService.getAll().stream()
                .filter(m -> m.getRole() == Role.STUDENT)
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    @PostMapping
    public ResponseEntity<StudentDto> createStudent(@Valid @RequestBody StudentRequest request) {
        Member existing = memberService.findByUsername(request.username());
        if (existing != null) {
            return ResponseEntity.status(409).build();
        }

        Member student = new Member();
        student.setUsername(request.username());
        student.setPassword(passwordEncoder.encode(request.password()));
        student.setDisplayName(request.displayName());
        student.setRole(Role.STUDENT);
        student.setRollNo(request.rollNo());

        Member saved = memberService.save(student);
        return ResponseEntity.ok(toDto(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<StudentDto> updateStudent(@PathVariable Long id, @Valid @RequestBody StudentRequest request) {
        Member student = memberService.findById(id);
        if (student == null || student.getRole() != Role.STUDENT) {
            return ResponseEntity.notFound().build();
        }

        student.setUsername(request.username());
        student.setDisplayName(request.displayName());
        student.setPassword(passwordEncoder.encode(request.password()));
        student.setRollNo(request.rollNo());

        return ResponseEntity.ok(toDto(memberService.save(student)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
        Member student = memberService.findById(id);
        if (student == null || student.getRole() != Role.STUDENT) {
            return ResponseEntity.notFound().build();
        }
        memberService.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    private StudentDto toDto(Member member) {
        return new StudentDto(
                member.getId(),
                member.getUsername(),
                member.getDisplayName(),
                member.getRollNo(),
                member.getMarks(),
                member.getRole(),
                member.getSubject());
    }
}
