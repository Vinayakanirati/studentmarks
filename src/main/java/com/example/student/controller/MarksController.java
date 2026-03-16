package com.example.student.controller;

import java.security.Principal;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.student.dto.MarkRequest;
import com.example.student.dto.StudentDto;
import com.example.student.entity.Member;
import com.example.student.entity.Role;
import com.example.student.service.MemberService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/marks")
public class MarksController {

    private final MemberService memberService;

    public MarksController(MemberService memberService) {
        this.memberService = memberService;
    }

    @PostMapping
    public ResponseEntity<StudentDto> addMark(@Valid @RequestBody MarkRequest request, Principal principal) {
        Member teacher = memberService.findByUsername(principal.getName());
        if (teacher == null || teacher.getRole() != Role.TEACHER) {
            return ResponseEntity.status(403).build();
        }
        if (teacher.getSubject() == null || teacher.getSubject().isBlank()) {
            return ResponseEntity.badRequest().body(null);
        }

        Member student = memberService.findById(request.studentId());
        if (student == null || student.getRole() != Role.STUDENT) {
            return ResponseEntity.notFound().build();
        }

        student.getMarks().put(teacher.getSubject(), request.score());
        memberService.save(student);

        return ResponseEntity.ok(new StudentDto(
                student.getId(),
                student.getUsername(),
                student.getDisplayName(),
                student.getRollNo(),
                student.getMarks(),
                student.getRole(),
                student.getSubject()));
    }

    @GetMapping("/{studentId}")
    public ResponseEntity<StudentDto> viewMarks(@PathVariable Long studentId, Principal principal) {
        Member teacher = memberService.findByUsername(principal.getName());
        if (teacher == null || teacher.getRole() != Role.TEACHER) {
            return ResponseEntity.status(403).build();
        }

        Member student = memberService.findById(studentId);
        if (student == null || student.getRole() != Role.STUDENT) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(new StudentDto(
                student.getId(),
                student.getUsername(),
                student.getDisplayName(),
                student.getRollNo(),
                student.getMarks(),
                student.getRole(),
                student.getSubject()));
    }
}
