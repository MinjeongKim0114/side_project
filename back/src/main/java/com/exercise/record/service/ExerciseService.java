package com.exercise.record.service;

import com.exercise.record.domain.Exercise;
import com.exercise.record.dto.ExerciseRequest;
import com.exercise.record.dto.ExerciseResponse;
import com.exercise.record.repository.ExerciseRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExerciseService {

    private final ExerciseRepository exerciseRepository;

    public ExerciseService(ExerciseRepository exerciseRepository) {
        this.exerciseRepository = exerciseRepository;
    }

    public ExerciseResponse register(ExerciseRequest request) {
        Exercise exercise = new Exercise(
                request.exerciseName(),
                request.weight(),
                request.reps(),
                request.sets()
        );
        Exercise saved = exerciseRepository.save(exercise);
        return ExerciseResponse.from(saved);
    }

    public List<ExerciseResponse> getAll() {
        return exerciseRepository.findAll().stream()
                .map(ExerciseResponse::from)
                .toList();
    }
}
