import Navigation from './sections/Navigation'
import BambooHero from './sections/BambooHero'
import FloatingLogo from './sections/FloatingLogo'
import FeaturedDishes from './sections/FeaturedDishes'
import MenuCategories from './sections/MenuCategories'
import AboutExperience from './sections/AboutExperience'
import Testimonials from './sections/Testimonials'
import HoursContact from './sections/HoursContact'
import Footer from './sections/Footer'

export default function App() {
  return (
    <div className="relative">
      <Navigation />
      <BambooHero />
      <FloatingLogo />
      <FeaturedDishes />
      <MenuCategories />
      <AboutExperience />
      <Testimonials />
      <HoursContact />
      <Footer />
    </div>
  )
}
