import Navbar from "./Navbar.js";
import About from "./About.js";
import Skills from "./Skills.js";
import Projects from "./Projects.js";
import Contact from "./Contact.js";
import Home from "./Home.js";

export default function App() {
    return (
        <>
            <Navbar />
            <Home />
            <About />
            <Skills />
            <Projects />
            <Contact />
        </>
    );
}