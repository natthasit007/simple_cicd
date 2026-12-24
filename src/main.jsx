import { createRoot } from 'react-dom/client'

function App() {
  return (
    <main>
      <h1>Hello CI/CD!</h1>
      <p>Deployed automatically with GitHub Actions.</p>
      <a
        href="https://npru-smart-tram.ai.studio/"
        target="_blank"
        rel="noopener noreferrer"
      >
        เปิด NPRU Smart Tram
      </a>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
