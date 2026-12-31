import "./styles/App.css";

import { Routes, Route } from "react-router";

import Header from "./components/Header.jsx";
import Main from "./components/Main.jsx";

import FullStack from "./projects/FullStack.jsx";

import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="app">
      <Header />

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/full-stack" element={<FullStack />} />
        {/*<Route path="/" element={<SEO />} />
        <Route path="/" element={<Analytics />} />
        <Route path="/" element={<Social />} />
        */}
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
