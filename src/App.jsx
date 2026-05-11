import { useState } from 'react'
import weonculiao from './assets/rappicuck.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

    <h1>Pagina que te dice cuantos dias</h1>
      <section id="center">
        <div className="hero">
          <img src={weonculiao} className="weonculiao" alt="Weonculiao" style={{ width: '600px', height: 'auto' }} />
        </div>
        <div>
          <p>
            Hemos estado sin cuckear a rappi
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          {count} Dias
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <button>
            <a href="https://www.facebook.com/profile.php?id=61586032812530&locale=es_LA" target="_blank" rel="noopener noreferrer">
              Pagina de Facebook
            </a>
          </button>
          <p>Your questions, answered</p>
        </div>     
      </section>
      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
