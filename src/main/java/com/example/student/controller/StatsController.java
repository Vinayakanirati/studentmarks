package com.example.student.controller;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.student.entity.Member;
import com.example.student.entity.Role;
import com.example.student.service.MemberService;

@RestController
@RequestMapping("/api/stats")
public class StatsController {

    private final MemberService memberService;

    public StatsController(MemberService memberService) {
        this.memberService = memberService;
    }

    @GetMapping("/subject-highest")
    @PreAuthorize("hasAnyRole('ADMIN','TEACHER','STUDENT')")
    public ResponseEntity<Map<String, SubjectTopper>> getSubjectTopper() {
        List<Member> students = memberService.getAll().stream()
                .filter(m -> m.getRole() == Role.STUDENT)
                .collect(Collectors.toList());

        Map<String, SubjectTopper> toppers = students.stream()
                .flatMap(s -> s.getMarks().entrySet().stream()
                        .map(entry -> new SubjectScore(entry.getKey(), s, entry.getValue())))
                .collect(Collectors.toMap(
                        SubjectScore::subject,
                        ss -> new SubjectTopper(ss.student.getId(), ss.student.getDisplayName(), ss.score),
                        (first, second) -> first.score() >= second.score() ? first : second));

        return ResponseEntity.ok(toppers);
    }

    @GetMapping("/overall-topper")
    @PreAuthorize("hasAnyRole('ADMIN','TEACHER','STUDENT')")
    public ResponseEntity<OverallTopper> getOverallTopper() {
        List<Member> students = memberService.getAll().stream()
                .filter(m -> m.getRole() == Role.STUDENT)
                .collect(Collectors.toList());

        Optional<OverallTopper> topper = students.stream()
                .map(s -> {
                    double avg = s.getMarks().values().stream().mapToInt(Integer::intValue).average().orElse(0);
                    return new OverallTopper(s.getId(), s.getDisplayName(), avg);
                })
                .max(Comparator.comparingDouble(OverallTopper::average));

        return ResponseEntity.ok(topper.orElse(null));
    }

    public static record SubjectTopper(Long studentId, String studentName, int score) {
    }

    private static record SubjectScore(String subject, Member student, int score) {
    }

    public static record OverallTopper(Long studentId, String studentName, double average) {
    }
}
