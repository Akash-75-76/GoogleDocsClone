import Editor from './components/Editor'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { v4 as uuidV4 } from 'uuid'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to={`/docs/${uuidV4()}`} replace />} />
        <Route path="/docs/:id" element={<Editor />} />
      </Routes>
    </Router>
  )
}

export default App
