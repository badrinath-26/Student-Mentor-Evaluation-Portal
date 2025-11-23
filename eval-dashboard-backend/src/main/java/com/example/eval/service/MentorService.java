package com.example.eval.service;

import com.example.eval.model.Mentor;
import com.example.eval.repository.MentorRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MentorService {

    private final MentorRepository mentorRepository;

    public MentorService(MentorRepository mentorRepository) {
        this.mentorRepository = mentorRepository;
    }

    public List<Mentor> getAllMentors() {
        return mentorRepository.findAll();
    }

    public Optional<Mentor> getMentorById(Long id) {
        return mentorRepository.findById(id);
    }

    public Mentor createMentor(Mentor mentor) {
        return mentorRepository.save(mentor);
    }

    public Mentor updateMentor(Long id, Mentor mentorDetails) {
        return mentorRepository.findById(id)
                .map(mentor -> {
                    mentor.setName(mentorDetails.getName());
                    mentor.setExpertise(mentorDetails.getExpertise());
                    return mentorRepository.save(mentor);
                })
                .orElseThrow(() -> new RuntimeException("Mentor not found with id " + id));
    }

    public void deleteMentor(Long id) {
        mentorRepository.deleteById(id);
    }
}
