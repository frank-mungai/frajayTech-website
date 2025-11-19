import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Services from "./Services/Services";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import Blogs from "./Components/blogs";
import About from "./Components/About Us";
import Portfolio from "./Components/Portfolio";
import BgImage from "./assets/app-bg.jpg";


const bgStyle = {
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundAttachment: "fixed",
};

function App() {
  return (
    <Router>
      <Navbar />

      <div className="overflow-x-hidden">
        <Routes>

          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <div style={bgStyle}>
                  <Hero />
                </div>
                <Services />
                <Portfolio/>
                <Blogs/>
                <Contact/>
              </>
            }
          />

          {/* Services Page (Own Full Page) */}
          <Route path="/services" element={<Services />} />

          {/* Contact Page */}
          <Route path="/contact" element={<Contact />} />
          <Route path="/blogs" element={<Blogs />} />
           <Route path="/about" element={<About />} />
           <Route path="/portfolio" element={<Portfolio />} />

        </Routes>
      </div>
       <Footer />
    </Router>
  );
}

export default App;
