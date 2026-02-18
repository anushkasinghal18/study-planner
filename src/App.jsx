import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import AddSubjects from './pages/AddSubjects';
import WeeklyPlanner from './pages/WeeklyPlanner';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-textDark font-sans">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add-subjects" element={<AddSubjects />} />
          <Route path="/weekly-planner" element={<WeeklyPlanner />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
