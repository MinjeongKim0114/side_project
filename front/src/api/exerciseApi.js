const BASE_URL = "/api/exercises";

export async function registerExercise({ exerciseName, weight, reps, sets }) {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ exerciseName, weight, reps, sets }),
  });

  if (!response.ok) {
    throw new Error(`운동 기록 등록 실패: ${response.status}`);
  }

  return response.json();
}

export async function fetchExercises() {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error(`운동 기록 목록 조회 실패: ${response.status}`);
  }

  return response.json();
}
