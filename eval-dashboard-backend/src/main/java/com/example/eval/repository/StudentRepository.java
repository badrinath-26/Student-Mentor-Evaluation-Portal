package com.example.eval.repository;

import com.example.eval.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {

    long countByMentorId(Long mentorId);

    Optional<Student> findByIdAndMentorId(Long id, Long mentorId);

    List<Student> findByMentorId(Long mentorId); // ✅ Add this
}
