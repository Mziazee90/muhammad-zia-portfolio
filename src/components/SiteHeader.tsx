import { useState } from 'react'
import { ArrowIcon } from './ArrowIcon'

const navigation = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#approach' },
  { label: 'About', href: '#about' },
]

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <a className="brand" href="#top" onClick={closeMenu} aria-label="Muhammad Zia, home">
        <span className="brand__mark">MZ</span>
        <span className="brand__name">Muhammad Zia</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>

      <nav
        className={menuOpen ? 'site-nav site-nav--open' : 'site-nav'}
        id="primary-navigation"
        aria-label="Primary navigation"
      >
        {navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
        <a className="site-nav__contact" href="#contact" onClick={closeMenu}>
          Let’s talk <ArrowIcon />
        </a>
      </nav>
    </header>
  )
}
