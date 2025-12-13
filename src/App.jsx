import React, { useState } from "react";
import Navbar from "./components/Navbar";
import AuthModal from "./components/AuthModal";
import JoinUsModal from "./components/JoinUsModal";
import ContactModal from "./components/ContactModal";

import Hero from "./sections/Home";
import Guides from "./sections/Guides";
import BookNow from "./sections/Book";
import PopularPlaces from "./sections/PopularPlaces";
import Contact from "./sections/Contact";
import About from "./sections/About";

import Footer from "./components/Footer";

const App = () => {
  // Auth modal
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");

  // Join Us modal
  const [isJoinUsOpen, setIsJoinUsOpen] = useState(false);

  // Contact Us modal
  const [isContactOpen, setIsContactOpen] = useState(false);

  const openAuth = (mode) => {
    setAuthMode(mode || "login");
    setIsAuthOpen(true);
  };
  const closeAuth = () => setIsAuthOpen(false);

  const openJoinUs = () => setIsJoinUsOpen(true);
  const closeJoinUs = () => setIsJoinUsOpen(false);

  const openContact = () => setIsContactOpen(true);
  const closeContact = () => setIsContactOpen(false);

  const blurActive = isAuthOpen || isJoinUsOpen || isContactOpen;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar with Login / Sign Up / Contact */}
      <Navbar onOpenAuth={openAuth} onOpenContact={openContact} />

      {/* Main content (blurred when any modal is open) */}
      <div className={blurActive ? "blur-sm pointer-events-none" : ""}>
        <main className="pt-20">
          <section id="home">
            <Hero />
          </section>

          <section id="assistants">
            <Guides />
          </section>

          <section id="book">
            <BookNow />
          </section>

          <section id="places">
            <PopularPlaces />
          </section>

          <section id="contact">
            <Contact />
          </section>

          <section id="about">
            <About />
          </section>
        </main>

        {/* Footer with Join Us + Contact triggers */}
        <Footer onJoinUs={openJoinUs} onContact={openContact} />
      </div>

      {/* Modals on top */}
      <AuthModal isOpen={isAuthOpen} mode={authMode} onClose={closeAuth} />
      <JoinUsModal isOpen={isJoinUsOpen} onClose={closeJoinUs} />
      <ContactModal isOpen={isContactOpen} onClose={closeContact} />
    </div>
  );
};

export default App;
