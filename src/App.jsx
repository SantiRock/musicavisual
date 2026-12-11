import { createSignal } from "solid-js"
import { langs } from "./assets/lang"
import { Head } from './components/Head'
import { Home } from './components/Home'
import { CreativeCoding } from './components/CreativeCoding'
import { Visuals } from './components/Visuals'
import { Footer } from './components/Footer'
import './App.css'

function App() {
  const langCode = navigator.language.slice(0,2)
  const initialLang = langs[langCode] ? langCode : "en"

  const [lang, setLang] = createSignal(initialLang)
  const [showHome, setShowHome] = createSignal(true);
  const [showCC, setShowCC] = createSignal(false);
  const [showVisuals, setShowVisuals] = createSignal(false);

  const open_Home = () => {
      setShowHome(true);
      setShowCC(false);
      setShowVisuals(false);
  }

  const open_CC = () => {
      setShowCC(true);
      setShowHome(false);
      setShowVisuals(false);
  }

  const open_Visuals = () => {
      setShowVisuals(true);
      setShowHome(false);
      setShowCC(false);
  }

  return (
    <div class="container">
      <div>
        <Head 
          openCC={open_CC}
          openVisuals={open_Visuals} 
          openHome={open_Home}
          slang={setLang}
          alang={lang}
        />
        <main>
          {showHome() && <Home />}
          {showCC() && <CreativeCoding lg={langs[lang()]}/>}
          {showVisuals() && <Visuals lg={langs[lang()]} />}
        </main>
      </div>
      <Footer lg={langs[lang()]}/>
    </div>
  )
}

export default App
