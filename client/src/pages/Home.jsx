import HeroSection from '../components/HeroSection'
import Contact from '../components/Contact'
import AboutSection from '../components/AboutSection'
import ServicesSection from '../components/ServicesSection'
import PricingSection from '../components/PricingSection'
import FAQSection from '../components/FAQSection'

const Home = () => {
  return (
    <div className='container mx-auto '>
        <HeroSection/>
        <ServicesSection/>
        <FAQSection/>
        <PricingSection/>
        <AboutSection/>
        <Contact/>
    </div>
  )
}

export default Home