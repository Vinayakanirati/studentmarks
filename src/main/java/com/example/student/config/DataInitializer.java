package com.example.student.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.example.student.entity.Member;
import com.example.student.entity.Role;
import com.example.student.service.MemberService;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner init(MemberService memberService, PasswordEncoder passwordEncoder) {
        return args -> {
            if (memberService.findByUsername("admin") == null) {
                Member admin = new Member("admin", passwordEncoder.encode("admin123"), Role.ADMIN);
                admin.setDisplayName("Principal / HOD");
                memberService.save(admin);
            }

            if (memberService.findByUsername("teacher1") == null) {
                Member teacher = new Member("teacher1", passwordEncoder.encode("teach123"), Role.TEACHER);
                teacher.setDisplayName("Mrs. Smith");
                teacher.setSubject("Maths");
                memberService.save(teacher);
            }

            if (memberService.findByUsername("teacher2") == null) {
                Member teacher = new Member("teacher2", passwordEncoder.encode("teach123"), Role.TEACHER);
                teacher.setDisplayName("Mr. Johnson");
                teacher.setSubject("English");
                memberService.save(teacher);
            }

            if (memberService.findByUsername("teacher3") == null) {
                Member teacher = new Member("teacher3", passwordEncoder.encode("teach123"), Role.TEACHER);
                teacher.setDisplayName("Ms. Patel");
                teacher.setSubject("Physics");
                memberService.save(teacher);
            }

            if (memberService.findByUsername("teacher4") == null) {
                Member teacher = new Member("teacher4", passwordEncoder.encode("teach123"), Role.TEACHER);
                teacher.setDisplayName("Mr. Singh");
                teacher.setSubject("Telugu");
                memberService.save(teacher);
            }

            if (memberService.findByUsername("teacher5") == null) {
                Member teacher = new Member("teacher5", passwordEncoder.encode("teach123"), Role.TEACHER);
                teacher.setDisplayName("Ms. Garcia");
                teacher.setSubject("Science");
                memberService.save(teacher);
            }

            if (memberService.findByUsername("teacher6") == null) {
                Member teacher = new Member("teacher6", passwordEncoder.encode("teach123"), Role.TEACHER);
                teacher.setDisplayName("Mr. Lee");
                teacher.setSubject("C");
                memberService.save(teacher);
            }

            for (int i = 1; i <= 20; i++) {
                String rollNo = String.format("227Y1A66%02d", i);
                if (memberService.findByUsername(rollNo) == null) {
                    Member student = new Member(rollNo, passwordEncoder.encode(rollNo), Role.STUDENT);
                    student.setRollNo(rollNo);
                    
                    if (i == 1) {
                        student.setDisplayName("John Doe");
                        student.getMarks().put("Maths", 75);
                    } else if (i == 2) {
                        student.setDisplayName("Jane Rao");
                        student.getMarks().put("English", 82);
                    } else if (i == 10) {
                        student.setDisplayName("Emma Watson");
                        student.getMarks().put("Maths", 88);
                    } else if (i == 11) {
                        student.setDisplayName("Michael Scott");
                        student.getMarks().put("Science", 91);
                    } else {
                        student.setDisplayName("Student " + i);
                    }
                    
                    memberService.save(student);
                }
            }
        };
    }
}
