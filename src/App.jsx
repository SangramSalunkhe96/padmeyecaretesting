import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServicesSlider from "./components/Services";
import HospitalInfo from "./components/HospitalInfo";
import Timing from "./components/Timing";
import Insurance from "./components/Insurance";
import MapSection from "./components/MapSection";
import Footer from "./components/Footer";

import "./styles/global.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ServicesSlider />
      <HospitalInfo />
      <Timing />
      <Insurance />
      <MapSection />
      <Footer />
    </>
  );
}

export default App;