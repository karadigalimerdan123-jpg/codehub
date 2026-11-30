import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MembershipProvider } from './context/MembershipContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingPlusButton from './components/FloatingPlusButton';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Lessons from './pages/Lessons';
import LessonDetail from './pages/LessonDetail';
import Membership from './pages/Membership';
import Admin from './pages/Admin';

export default function App() {
  return (
    <MembershipProvider>
      <Router>
        <div className="min-h-screen bg-gray-950 text-white">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/lessons" element={<Lessons />} />
              <Route path="/lessons/:id" element={<LessonDetail />} />
              <Route path="/membership" element={<Membership />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </main>
          <Footer />
          <FloatingPlusButton />
        </div>
      </Router>
    </MembershipProvider>
  );
}
