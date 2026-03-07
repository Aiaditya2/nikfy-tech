import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServicesLanding from './pages/services/ServicesLanding';
import WebDevelopmentLanding from './pages/services/web-development/WebDevelopmentLanding';
import EcommerceLanding from './pages/services/ecommerce/EcommerceLanding';
import MobileAppsLanding from './pages/services/mobile-apps/MobileAppsLanding';
import DigitalMarketingLanding from './pages/services/digital-marketing/DigitalMarketingLanding';
import MaintenanceLanding from './pages/services/maintenance/MaintenanceLanding';
import UiUxDesignLanding from './pages/services/ui-ux-design/UiUxDesignLanding';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<ServicesLanding />} />
            <Route path="/services/web-development" element={<WebDevelopmentLanding />} />
            <Route path="/services/ecommerce" element={<EcommerceLanding />} />
            <Route path="/services/mobile-apps" element={<MobileAppsLanding />} />
            <Route path="/services/digital-marketing" element={<DigitalMarketingLanding />} />
            <Route path="/services/maintenance" element={<MaintenanceLanding />} />
            <Route path="/services/ui-ux-design" element={<UiUxDesignLanding />} />
            <Route path="/services-old" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
