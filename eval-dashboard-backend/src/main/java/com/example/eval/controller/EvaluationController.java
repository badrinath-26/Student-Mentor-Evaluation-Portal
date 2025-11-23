package com.example.eval.controller;

import com.example.eval.model.Evaluation;
import com.example.eval.model.Student;
import com.example.eval.service.EvaluationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/evaluations")
public class EvaluationController {

    private final EvaluationService evaluationService;

    public EvaluationController(EvaluationService evaluationService) {
        this.evaluationService = evaluationService;
    }

    // Add or update marks for a student
    // Add or update marks for a student
    @PostMapping("/student/{studentId}")
    public Evaluation addOrUpdateMarks(
            @PathVariable Long studentId,
            @RequestBody Map<String, Integer> marks) {

        Evaluation evaluation = new Evaluation();
        evaluation.setIdeation(marks.getOrDefault("ideation", 0));
        evaluation.setExecution(marks.getOrDefault("execution", 0));
        evaluation.setVivaPitch(marks.getOrDefault("vivaPitch", 0));

        return evaluationService.addOrUpdateMarks(studentId, evaluation);
    }


    // Get evaluation for a single student
    @GetMapping("/student/{studentId}")
    public Evaluation getEvaluationByStudent(@PathVariable Long studentId) {
        return evaluationService.getEvaluationByStudent(studentId);
    }

    // Lock marks for all students of a mentor
    @PostMapping("/mentor/{mentorId}/lock")
    public String lockMarks(@PathVariable Long mentorId) {
        evaluationService.lockMarks(mentorId);
        return "Marks locked successfully!";
    }

    // Get students without marks
    @GetMapping("/mentor/{mentorId}/pending")
    public List<Student> getPendingStudents(@PathVariable Long mentorId) {
        return evaluationService.getStudentsWithoutMarks(mentorId);
    }

    // Get students with marks
    @GetMapping("/mentor/{mentorId}/completed")
    public List<Evaluation> getCompletedStudents(@PathVariable Long mentorId) {
        return evaluationService.getStudentsWithMarks(mentorId);
    }

}
