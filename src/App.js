import React from "react";
import Home from "./pages/Home";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import ContactSection from "./components/ContactSection";
import AboutSection from "./components/AboutSection";
import Navbar from "./components/Navbar";
import FloatingButtons from "./components/FloatingButtons";
import Footer from "./components/Footer";
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<ContactSection />} />
        <Route path="/about" element={<AboutSection />} />
      </Routes>
      <FloatingButtons />
      <Footer />
    </BrowserRouter>
  );
}

export default App;