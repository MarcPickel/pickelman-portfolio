import "./styles/App.css";

import { Routes, Route } from "react-router";

import Header from "./components/Header.jsx";
import Main from "./components/Main.jsx";

import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="app">
      <Header />

      <Routes>
        <Route path="/" element={<Main />} />
        {/* Main */}
        {/* Full-stack */}
        {/* SEO */}
        {/* Web Analytics */}
        {/* Social Media */}
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
