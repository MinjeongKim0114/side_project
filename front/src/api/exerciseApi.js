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
