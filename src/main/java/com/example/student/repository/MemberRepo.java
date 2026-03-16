package com.example.student.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.student.entity.Member;

public interface MemberRepo extends JpaRepository<Member, Long> {
    Member findByUsername(String username);

    Member findByUsernameIgnoreCase(String username);
    
    Member findByRollNoIgnoreCase(String rollNo);
}
