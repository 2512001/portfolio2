import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { WorldPage } from './pages/WorldPage';
import { RecruiterPage } from './pages/RecruiterPage';
import { ProjectPage } from './pages/ProjectPage';
import { LabPage } from './pages/LabPage';
import { ResumePage } from './pages/ResumePage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WorldPage />} />
        <Route path="/recruiter" element={<RecruiterPage />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="/lab" element={<LabPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
