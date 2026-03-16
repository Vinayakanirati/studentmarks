package com.example.student.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.student.entity.Member;
import com.example.student.repository.MemberRepo;

@Service
public class MemberService {

    private final MemberRepo repo;

    public MemberService(MemberRepo repo) {
        this.repo = repo;
    }

    public Member save(Member member) {
        // Ensure roll numbers are unique for students
        if (member.getRole() == com.example.student.entity.Role.STUDENT && member.getRollNo() != null
                && !member.getRollNo().isEmpty()) {
            Member existing = repo.findAll().stream()
                    .filter(m -> m.getRole() == com.example.student.entity.Role.STUDENT)
                    .filter(m -> m.getRollNo() != null)
                    .filter(m -> m.getRollNo().equalsIgnoreCase(member.getRollNo()))
                    .findFirst()
                    .orElse(null);
            if (existing != null && !existing.getId().equals(member.getId())) {
                throw new IllegalArgumentException("Roll number already in use");
            }
        }
        return repo.save(member);
    }

    public List<Member> getAll() {
        return repo.findAll();
    }

    public Member findById(Long id) {
        return repo.findById(id).orElse(null);
    }

    public Member findByUsername(String username) {
        Member member = repo.findByUsernameIgnoreCase(username);
        if (member == null) {
            member = repo.findByRollNoIgnoreCase(username);
        }
        return member;
    }

    public void deleteById(Long id) {
        repo.deleteById(id);
    }
}
