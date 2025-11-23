package com.example.eval.service;

import com.example.eval.model.Mentor;
import com.example.eval.model.Student;
import com.example.eval.repository.MentorRepository;
import com.example.eval.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final MentorRepository mentorRepository;

    public StudentService(StudentRepository studentRepository, MentorRepository mentorRepository) {
        this.studentRepository = studentRepository;
        this.mentorRepository = mentorRepository;
    }

    public Student addStudent(Long mentorId, Student student) {
        Mentor mentor = mentorRepository.findById(mentorId)
                .orElseThrow(() -> new RuntimeException("Mentor not found"));

        long studentCount = studentRepository.countByMentorId(mentorId);
        if (studentCount >= 4) {
            throw new RuntimeException("Mentor already has maximum (4) students.");
        }

        student.setMentor(mentor);
        return studentRepository.save(student);
    }

    public List<Student> getStudentsByMentor(Long mentorId) {
        Mentor mentor = mentorRepository.findById(mentorId)
                .orElseThrow(() -> new RuntimeException("Mentor not found"));
        return mentor.getStudents();
    }
    // ✅ Delete student by ID
    public boolean deleteStudent(Long studentId, Long mentorId) {
        try {
            return studentRepository.findByIdAndMentorId(studentId, mentorId)
                    .map(student -> {
                        studentRepository.delete(student);
                        return true;
                    })
                    .orElse(false);
        } catch (Exception e) {
            System.err.println("Error deleting student: " + e.getMessage());
            return false;
        }
    }


}


