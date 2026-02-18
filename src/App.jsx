import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import AddSubjects from './pages/AddSubjects';
import WeeklyPlanner from './pages/WeeklyPlanner';
import Achievements from './pages/Achievements';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add-subjects" element={<AddSubjects />} />
        <Route path="/weekly-planner" element={<WeeklyPlanner />} />
        <Route path="/achievements" element={<Achievements />} />
      </Routes>
    </Router>
  );
}

export default App;
