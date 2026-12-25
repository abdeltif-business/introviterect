import './App.css'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Program } from './components/Program'
import { Project } from './components/Project'
import { CTA } from './components/CTA'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <Program />
        <Project />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}