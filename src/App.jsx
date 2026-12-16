import Header from './components/Header'
import Toc from './components/Toc'
import Hero from './components/Hero'
import Specs from './components/Specs'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Leadership from './components/Leadership'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <div className="sheet">
        <Hero />
        <div className="sheet-body">
          <Toc />
          <main className="sheet-main" id="main">
            <Specs />
            <Experience />
            <Projects />
            <Skills />
            <Leadership />
          </main>
        </div>
        <Contact />
        <Footer />
      </div>
    </>
  )
}
