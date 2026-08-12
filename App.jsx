import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./Navbar";

import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Portfolio from "./Portfolio";

import "./App.css";

function App() {
  return (
    <Router>

      {/* Navigation Bar */}
      <Navbar />

      {/* Pages */}
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/portfolio"
          element={<Portfolio />}
        />

      </Routes>

    </Router>
  );
}

export default App;