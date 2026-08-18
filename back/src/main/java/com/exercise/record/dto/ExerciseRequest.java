package com.exercise.record.dto;

public record ExerciseRequest(
        String exerciseName,
        Double weight,
        Integer reps,
        Integer sets
) {
}
