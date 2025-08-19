import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Home from "./containers/home";
import About from "./containers/about";
import Resume from "./containers/resume";
import Skills from "./containers/skills";
import Portfolio from "./containers/portfolio";
import Contact from "./containers/contact";
import Navbar from "./components/navBar";
import "./App.scss";

function App() {
  const location = useLocation();

  // Scroll to section when route changes
  useEffect(() => {
    const sectionId = location.pathname.substring(1) || "home";
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  return (
    <div className="App">
      <div className="wrapper">
        <Navbar />
        <br/><br/><br/><br/><br/><br/><br/><br/>
        <Home />
        <br/><br/><br/><br/>
        <div className="App__main-page-content">
          <br/><br/><br/><br/>
          
          <About />
          <Skills />
          <Resume />
          
          <Portfolio />
          <Contact />
        </div>
      </div>
    </div>
  );
}

export default App;
