import { Navbar } from '@/components/navbar'
import { Projects } from '@/components/projects'
import { About } from '@/components/about'
import { Services } from '@/components/services'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <div className="portfolio-site">
      <Navbar />
      <main>
        <About />
        <Services />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
