'use client'
/* eslint-disable @next/next/no-html-link-for-pages -- Native fragment navigation updates CSS :target on the static export. */

import { useState, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import styles from './Header.module.css'

const navItems = [
    { href: '/#home', label: 'Home' },
    { href: '/#about', label: 'About' },
    { href: '/#services', label: 'Services' },
    { href: '/#skills', label: 'Skills' },
    { href: '/#projects', label: 'Projects' },
    { href: '/#contact', label: 'Contact' },
]

function subscribe(callback: () => void) {
    window.addEventListener('hashchange', callback)
    window.addEventListener('popstate', callback)
    return () => {
        window.removeEventListener('hashchange', callback)
        window.removeEventListener('popstate', callback)
    }
}
function currentView() {
    return window.location.pathname === '/' ? (window.location.hash || '#home') : ''
}

export function Header() {
    const [menuOpen, setMenuOpen] = useState(false)
    const pathname = usePathname()
    const fragment = useSyncExternalStore(subscribe, currentView, () => '')
    const active = pathname === '/' ? fragment : ''

    return (
        <header className={styles.header} onKeyDown={event => { if (event.key === 'Escape') setMenuOpen(false) }}>
            <div className={styles.container}>
                <a href="/#home" onClick={() => setMenuOpen(false)} className={styles.logo}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#e45454" strokeWidth="2.5" aria-hidden="true">
                        <polyline points="16 18 22 12 16 6" />
                        <polyline points="8 6 2 12 8 18" />
                    </svg>
                    <span className={styles.logoText}>ramandhanu[dot]cloud</span>
                </a>
                <nav id="portfolio-navigation" aria-label="Main navigation" className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
                    {navItems.map(item => {
                        const selected = item.href.slice(1) === active
                        return <a key={item.href} href={item.href}
                            className={`${styles.navLink} ${selected ? styles.active : ''}`}
                            aria-current={selected ? 'page' : undefined}
                            onClick={() => setMenuOpen(false)}>{item.label}</a>
                    })}
                </nav>
                <button className={styles.menuToggle} onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="portfolio-navigation">
                    <span className={`${styles.menuBar} ${menuOpen ? styles.open : ''}`} />
                </button>
            </div>
        </header>
    )
}
