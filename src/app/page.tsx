import Profile from '../features/employee/components/Profile';
import Navbar from '../features/employee/components/Navbar';
import Projects from '../features/employee/components/Projects';
import Certifications from '../features/employee/components/Certifications';
import Education from '../features/employee/components/Education';
import Experience from '../features/employee/components/Experience';
import Contact from '../features/employee/components/Contact';
import BackToTop from '../features/employee/components/BackToTop';

export default function Page() {
  return (
    <main id="home">
      <Profile />
      <Navbar />
      <Projects />
      <Certifications />
      <Education />
      <Experience />
      <Contact />
      <BackToTop />
    </main>
  );
}