import Header from './components/Header';
import Hero from './components/Hero';
import DigitalMastery from './components/DigitalMastery';
import Services from './components/Services';
import NavigatingLandscape from './components/NavigatingLandscape';
import PropertyConversions from './components/PropertyConversions';
import FeatureGridSection from './components/FeatureGridSection';
import PeaceOfMind from './components/PeaceOfMind';
import Testimonials from './components/Testimonials';
import Faq from './components/Faq';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { conversionFeatures, expertiseFeatures } from './data/landingData';

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <DigitalMastery />
        <Services />
        <NavigatingLandscape />
        <PropertyConversions />
        <FeatureGridSection
          id="conversions"
          heading="Driving Property Inquiries to Conversions"
          items={conversionFeatures}
        />
        <FeatureGridSection
          id="expertise"
          heading="Our Expertise in Action"
          items={expertiseFeatures}
        />
        <PeaceOfMind />
        <Testimonials />
        <Faq />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

export default App;
