
import './App.css'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import About from './components/sections/About'
import Achievements from './components/sections/Achievements'
import Contact from './components/sections/Contact'
import Hero from './components/sections/Hero'
import MarqueeSection from './components/sections/Marquee'
import Services from './components/sections/Services'
import Testimonials from './components/sections/Testimonials'
import WhyChooseUs from './components/sections/WhyChooseUs'

function App() {

  return (
    <>
      <Navbar />
      <main className="pt-20 bg-gradient-to-r from-pink-50 via-purple-50 to-pink-50">
        {/* তোমার হোম পেজ সেকশনগুলো এখানে যাবে */}
        <Hero/>
        <Services/>
         <MarqueeSection/>
        <About/>
        <WhyChooseUs/>
        <Achievements/>
        <Testimonials/>
        <Contact/>
        <Footer/>
      </main>
    </>
  )
}

export default App
