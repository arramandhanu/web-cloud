import { Hero, About, Services, Skills, Projects, Contact } from '@/components/sections'
import styles from './page.module.css'

export default function HomePage() {
    return (
        <div className={styles.portfolioPanels}>
            <Hero />
            <About />
            <Services />
            <Skills />
            <Projects />
            <Contact />
        </div>
    )
}
