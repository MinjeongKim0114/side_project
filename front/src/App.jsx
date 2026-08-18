import { useState } from 'react'
import ExerciseForm from './pages/ExerciseForm'
import ExerciseList from './pages/ExerciseList'
import './App.css'

function App() {
  const [refreshKey, setRefreshKey] = useState(0)

  return (
    <section id="center">
      <ExerciseForm onRegistered={() => setRefreshKey((key) => key + 1)} />
      <ExerciseList refreshKey={refreshKey} />
    </section>
  )
}

export default App
