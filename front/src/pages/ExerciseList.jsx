import { useEffect, useState } from "react";
import { fetchExercises } from "../api/exerciseApi";

export default function ExerciseList({ refreshKey }) {
  const [exercises, setExercises] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchExercises()
      .then(setExercises)
      .catch((err) => setError(err.message));
  }, [refreshKey]);

  return (
    <div>
      <h2>운동 기록 목록</h2>
      {error && <p>{error}</p>}
      <table>
        <thead>
          <tr>
            <th>운동명</th>
            <th>중량</th>
            <th>횟수</th>
            <th>세트</th>
          </tr>
        </thead>
        <tbody>
          {exercises.map((ex) => (
            <tr key={ex.id}>
              <td>{ex.exerciseName}</td>
              <td>{ex.weight}</td>
              <td>{ex.reps}</td>
              <td>{ex.sets}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
