
import './App.css';

import NavBar from './components/NavBar';
import HeroSection from './components/Home';
import AboutMe from './components/About';
import Portfolio from './components/portfolio';
import Footer from './components/Footer';
import ContactForm from './components/contactform';


function App() {
  return (
    <div>
      <NavBar/>
      <HeroSection/>
     <div className="mt-20">
      <AboutMe/>
      </div>
       <div className="mt-20">
      <Portfolio/>
      </div>
      <div className="mt-20">
        <ContactForm/>
      </div>
      <div className="mt-0">
      <Footer/>
      </div>
    </div>
  );
}

export default App;
