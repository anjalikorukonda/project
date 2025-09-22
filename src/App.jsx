// import react from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import TalentPool from './components/TalentPool';
// import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import ContactForm1 from "./components/ContactForm1";
function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Services />
      <HowItWorks />
      <Testimonials />
      <TalentPool />
      <ContactForm1 />
      <Footer />
      {/* <ContactForm1/> */}
    </div>
  );
}

export default App;