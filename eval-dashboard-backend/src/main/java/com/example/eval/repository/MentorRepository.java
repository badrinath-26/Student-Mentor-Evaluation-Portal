package com.example.eval.repository;

import com.example.eval.model.Mentor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MentorRepository extends JpaRepository<Mentor, Long> {
    // JPA will auto-generate all CRUD methods (findAll, save, deleteById, etc.)
}
