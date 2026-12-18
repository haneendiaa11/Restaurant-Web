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

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const toggleLogin = () => {
    setIsLoginOpen((previousState) => !previousState);
  };

  useEffect(() => {
    if (!isLoginOpen) return;

    const rootElement = document.documentElement;
    const pageBody = document.body;

    rootElement.style.overflow = "hidden";
    pageBody.style.overflow = "hidden";

    return () => {
      rootElement.style.overflow = "";
      pageBody.style.overflow = "";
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
      </Routes>

      <LoginPopup
        Toggle={isLoginOpen}
        popup={toggleLogin}
      />
    </>
  );
}

export default App;
