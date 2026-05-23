import { Routes, Route } from 'react-router-dom';
import MainPage from './pages/MainPage';
import CourseListPage from './pages/CourseListPage';
import CoursePage from './pages/CoursePage';
import KnowledgePage from './pages/KnowledgePage';
import TestListPage from './pages/TestListPage';
import TestPage from './pages/TestPage';
import AboutPage from './pages/AboutPage';
import FreeRunPage from './pages/FreeRunPage';
import DevPanelPage from './pages/DevPanelPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/courses" element={<CourseListPage />} />
      <Route path="/course/:courseId" element={<CoursePage />} />
      <Route path="/knowledge" element={<KnowledgePage />} />
      <Route path="/tests" element={<TestListPage />} />
      <Route path="/test/:testId" element={<TestPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/freerun" element={<FreeRunPage />} />
      <Route path="/devpanel" element={<DevPanelPage />} />
    </Routes>
  );
}
