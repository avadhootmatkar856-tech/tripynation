
import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('tripynation-theme')

    return savedTheme === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('tripynation-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }

  return (
    <main
      style={{
        minHeight: '100vh',
        padding: '32px 20px',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <section
        style={{
          width: '100%',
          maxWidth: '720px',
          padding: '32px',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontSize: 'var(--font-page)',
            margin: '0 0 12px',
          }}
        >
          TRIPYNation
        </h1>

        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: 'var(--font-body)',
          }}
        >
          Your Journey starts here.
        </p>

        <button
          type="button"
          onClick={toggleTheme}
          style={{
            marginTop: '24px',
            padding: '12px 20px',
            border: 'none',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--color-primary)',
            color: '#ffffff',
            cursor: 'pointer',
            fontWeight: 600,
          }}
        >
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
      </section>
    </main>
  )
}

export default App
