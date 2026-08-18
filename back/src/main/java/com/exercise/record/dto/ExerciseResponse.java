package com.exercise.record.dto;

import com.exercise.record.domain.Exercise;

public record ExerciseResponse(
        Long id,
        String exerciseName,
        Double weight,
        Integer reps,
        Integer sets
) {
    public static ExerciseResponse from(Exercise exercise) {
        return new ExerciseResponse(
                exercise.getId(),
                exercise.getExerciseName(),
                exercise.getWeight(),
                exercise.getReps(),
                exercise.getSets()
        );
    }
}
