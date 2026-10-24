import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Doctors from '@/components/Doctors'
import Technology from '@/components/Technology'
import PatientExperience from '@/components/PatientExperience'
import Testimonials from '@/components/Testimonials'
import Appointment from '@/components/Appointment'
import Blog from '@/components/Blog'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Doctors />
      <Technology />
      <PatientExperience />
      <Testimonials />
      <Appointment />
      <Blog />
      <Contact />
      <Footer />
    </main>
  )
}
