package com.example.eval.controller;

import com.example.eval.model.Student;
import com.example.eval.service.StudentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    // ✅ Add student under a mentor
    @PostMapping("/mentor/{mentorId}")
    public Student addStudent(@PathVariable Long mentorId, @RequestBody Student student) {
        return studentService.addStudent(mentorId, student);
    }

    // ✅ Get students of a mentor

    @GetMapping("/mentor/{mentorId}")
    public List<Student> getStudentsByMentor(@PathVariable Long mentorId) {
        return studentService.getStudentsByMentor(mentorId);
    }


    // ✅ Delete a student by ID
    // ✅ Delete a student only if belongs to mentor
    @DeleteMapping("/{studentId}/mentor/{mentorId}")
    public ResponseEntity<Void> deleteStudent(
            @PathVariable Long studentId,
            @PathVariable Long mentorId) {
        boolean deleted = studentService.deleteStudent(studentId, mentorId);
        if (deleted) {
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
