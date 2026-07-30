import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <svg
            width="200"
            height="200"
            viewBox="0 0 200 200"
            fill="none"
            stroke="#222"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-label="Cute cat illustration"
          >
            {/* Head */}
            <ellipse cx="100" cy="110" rx="55" ry="48" />
            {/* Left ear */}
            <path d="M58 72 L42 30 L72 58" />
            {/* Right ear */}
            <path d="M142 72 L158 30 L128 58" />
            {/* Left inner ear */}
            <path d="M55 65 L48 38 L68 58" />
            {/* Right inner ear */}
            <path d="M145 65 L152 38 L132 58" />
            {/* Left eye */}
            <ellipse cx="78" cy="105" rx="8" ry="9" />
            <ellipse cx="80" cy="103" rx="3" ry="3.5" fill="#222" stroke="none" />
            {/* Right eye */}
            <ellipse cx="122" cy="105" rx="8" ry="9" />
            <ellipse cx="124" cy="103" rx="3" ry="3.5" fill="#222" stroke="none" />
            {/* Nose */}
            <path d="M97 118 L100 122 L103 118 Z" fill="#222" stroke="none" />
            {/* Mouth */}
            <path d="M100 122 Q100 128 93 130" />
            <path d="M100 122 Q100 128 107 130" />
            {/* Left whiskers */}
            <line x1="72" y1="118" x2="30" y2="112" />
            <line x1="72" y1="122" x2="32" y2="124" />
            <line x1="72" y1="126" x2="34" y2="136" />
            {/* Right whiskers */}
            <line x1="128" y1="118" x2="170" y2="112" />
            <line x1="128" y1="122" x2="168" y2="124" />
            <line x1="128" y1="126" x2="166" y2="136" />
            {/* Body */}
            <path d="M62 152 Q60 185 80 192 Q100 198 120 192 Q140 185 138 152" />
            {/* Left paw */}
            <ellipse cx="82" cy="192" rx="10" ry="6" />
            {/* Right paw */}
            <ellipse cx="118" cy="192" rx="10" ry="6" />
            {/* Tail */}
            <path d="M138 170 Q160 165 168 148 Q174 134 165 128" />
          </svg>
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
