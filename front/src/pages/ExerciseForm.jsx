import { useState } from "react";
import { registerExercise } from "../api/exerciseApi";

export default function ExerciseForm({ onRegistered }) {
  const [exerciseName, setExerciseName] = useState("");
  const [weight, setWeight] = useState("");
  const [reps, setReps] = useState("");
  const [sets, setSets] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    try {
      await registerExercise({
        exerciseName,
        weight: Number(weight),
        reps: Number(reps),
        sets: Number(sets),
      });
      setMessage("등록되었습니다.");
      setExerciseName("");
      setWeight("");
      setReps("");
      setSets("");
      onRegistered?.();
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>운동 기록 등록</h2>
      <div>
        <label>
          운동명
          <input
            type="text"
            value={exerciseName}
            onChange={(e) => setExerciseName(e.target.value)}
            required
          />
        </label>
      </div>
      <div>
        <label>
          중량
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            required
          />
        </label>
      </div>
      <div>
        <label>
          횟수
          <input
            type="number"
            value={reps}
            onChange={(e) => setReps(e.target.value)}
            required
          />
        </label>
      </div>
      <div>
        <label>
          세트
          <input
            type="number"
            value={sets}
            onChange={(e) => setSets(e.target.value)}
            required
          />
        </label>
      </div>
      <button type="submit">등록</button>
      {message && <p>{message}</p>}
    </form>
  );
}
