package com.example.eval.service;

import com.example.eval.model.Evaluation;
import com.example.eval.model.Student;
import com.example.eval.repository.EvaluationRepository;
import com.example.eval.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EvaluationService {

    private final EvaluationRepository evaluationRepository;
    private final StudentRepository studentRepository;

    public EvaluationService(EvaluationRepository evaluationRepository, StudentRepository studentRepository) {
        this.evaluationRepository = evaluationRepository;
        this.studentRepository = studentRepository;
    }

    // Add or update marks for a student
    public Evaluation addOrUpdateMarks(Long studentId, Evaluation evaluation) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        Evaluation existing = evaluationRepository.findByStudentId(studentId).orElse(null);

        if (existing != null) {
            if (existing.isLocked()) {
                throw new RuntimeException("Marks are locked and cannot be edited!");
            }
            existing.setIdeation(evaluation.getIdeation());
            existing.setExecution(evaluation.getExecution());
            existing.setVivaPitch(evaluation.getVivaPitch());
            return evaluationRepository.save(existing);
        } else {
            evaluation.setStudent(student);
            return evaluationRepository.save(evaluation);
        }
    }

    // Lock marks for all students of a mentor
    public void lockMarks(Long mentorId) {
        List<Evaluation> evaluations = evaluationRepository.findByStudent_Mentor_Id(mentorId);

        // check if all students have marks
        for (Evaluation e : evaluations) {
            if (e.getTotal() == 0) {
                throw new RuntimeException("All students must be evaluated before locking!");
            }
        }

        evaluations.forEach(e -> e.setLocked(true));
        evaluationRepository.saveAll(evaluations);
    }

    // Get students without marks
    public List<Student> getStudentsWithoutMarks(Long mentorId) {
        List<Student> students = studentRepository.findAll()
                .stream()
                .filter(s -> s.getMentor() != null && s.getMentor().getId().equals(mentorId))
                .toList();

        List<Long> evaluatedIds = evaluationRepository.findByStudent_Mentor_Id(mentorId)
                .stream()
                .map(e -> e.getStudent().getId())
                .toList();

        return students.stream()
                .filter(s -> !evaluatedIds.contains(s.getId()))
                .toList();
    }

    // Get students with marks
    public List<Evaluation> getStudentsWithMarks(Long mentorId) {
        return evaluationRepository.findByStudent_Mentor_Id(mentorId);
    }
    public Evaluation getEvaluationByStudent(Long studentId) {
        return evaluationRepository.findByStudentId(studentId)
                .orElseThrow(() -> new RuntimeException("No evaluation found for student " + studentId));
    }

}
