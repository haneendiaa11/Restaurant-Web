
import "./App.css";
import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";

import AboutSection from "./Components/AboutSection/AboutSection";
import HealthySection from "./Components/HealthyIntro/HealthyIntro";
import HeroSection from "./Components/HeroSection/HeroSection";
import SiteNavbar from "./Components/MainNavbar/MainNavbar";
import BenefitsSection from "./Components/BenefitsSection/BenefitsSection";
import SecondHealthySection from "./Components/HealthyOutro/HealthyOutro";
import SiteFooter from "./Components/ContactFooter/ContactFooter";
import LoginPopup from "./Components/LoginModal/LoginModal";

import Blog from "./Components/Blog/Blog";
import Bloginfo from "./Components/Bloginfo/Bloginfo";
import Login from "./Components/Login/Login";

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const toggleLogin = () => {
    setIsLoginOpen((previousState) => !previousState);
  };

  useEffect(() => {
    if (!isLoginOpen) return;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [isLoginOpen]);

  return (
    <>
      <SiteNavbar popup={toggleLogin} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <HealthySection />
              <BenefitsSection />
              <AboutSection popup={toggleLogin} />
              <SecondHealthySection />
              <SiteFooter />
            </>
          }
        />

        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:word" element={<Bloginfo />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <LoginPopup Toggle={isLoginOpen} popup={toggleLogin} />
    </>
  );
}

export default App;
