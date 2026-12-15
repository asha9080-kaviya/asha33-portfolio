import Navbar from './components/Navbar';
import PortfolioTabs from './components/PortfolioTabs';
import Footer from './components/Footer';
import Home from './sections/Home';
import About from './sections/About';
import Profile from './sections/Profile';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Education from './sections/Education';
import Internship from './sections/Internship';
import Certifications from './sections/Certifications';
import Achievements from './sections/Achievements';
import Languages from './sections/Languages';
import Contact from './sections/Contact';
import './App.css';
import './styles/Responsive.css';

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main>
        <Home />
        <About />
        <Profile />
        <PortfolioTabs />
        <Projects />
        <Skills />
        <Education />
        <Internship />
        <Certifications />
        <Achievements />
        <Languages />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
