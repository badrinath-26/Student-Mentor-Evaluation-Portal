package com.example.eval.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

@Entity
public class Evaluation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int ideation;
    private int execution;
    private int vivaPitch;

    private int total;   // auto-calculated

    private boolean locked = false; // final submission lock

    @OneToOne
    @JoinColumn(name = "student_id", unique = true, nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Student student;

    // --- Constructors ---
    public Evaluation() {}

    public Evaluation(Student student, int ideation, int execution, int vivaPitch) {
        this.student = student;
        this.ideation = ideation;
        this.execution = execution;
        this.vivaPitch = vivaPitch;
        this.total = ideation + execution + vivaPitch;
    }

    // --- Getters & Setters ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public int getIdeation() { return ideation; }
    public void setIdeation(int ideation) { this.ideation = ideation; calculateTotal(); }

    public int getExecution() { return execution; }
    public void setExecution(int execution) { this.execution = execution; calculateTotal(); }

    public int getVivaPitch() { return vivaPitch; }
    public void setVivaPitch(int vivaPitch) { this.vivaPitch = vivaPitch; calculateTotal(); }

    public int getTotal() { return total; }

    public boolean isLocked() { return locked; }
    public void setLocked(boolean locked) { this.locked = locked; }

    public Student getStudent() { return student; }
    public void setStudent(Student student) { this.student = student; }

    private void calculateTotal() {
        this.total = this.ideation + this.execution + this.vivaPitch;
    }
}
