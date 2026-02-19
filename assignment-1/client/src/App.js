import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./home";
import Work from "./work";
import "./App.css";

function App() {
  return (
    <Router>
      <header className="header">
        <img
          src="https://upload.wikimedia.org/wikipedia/en/9/9c/ABES_Engineering_College_Logo.png"
          alt="logo"
          height="50"
        />
        <nav>
          <Link to="/">Home</Link>
          <Link to="/work">Work</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
      </Routes>
    </Router>
  );
}

export default App;
