import Link from 'next/link'
import { cases } from '@/lib/portfolio'
import { Architecture } from '@/components/Architecture'
import styles from './Projects.module.css'

export function Projects() {
    return <section id="projects" className={styles.projects}>
        <div className={styles.container}>
            <div className={styles.header}>
                <span className={styles.label}>PORTFOLIO</span><h2 className={styles.title}>Selected Infrastructure Projects</h2>
                <p className={styles.intro}>Real implementations across AWS, Kubernetes, GCP and on-premises environments. Client details are anonymized; production, development and pre-launch work are clearly marked.</p>
            </div>
            <div className={styles.grid}>
                {cases.map((c,i)=><article className={styles.card} key={c.slug}>
                    <div className={styles.cardHeader}><span>{String(i+1).padStart(2,'0')} / {c.category}</span><span className={styles.status}>{c.status}</span></div>
                    <Architecture stages={c.stages} compact/>
                    <div className={styles.cardBody}>
                        <p className={styles.scope}>{c.scope}</p>
                        <h3><Link href={`/work/${c.slug}`}>{c.title}</Link></h3>
                        <p className={styles.summary}>{c.summary}</p>
                        <div className={styles.tags}>{c.stack.slice(0,4).map(t=><span key={t}>{t}</span>)}</div>
                        <Link className={styles.caseLink} href={`/work/${c.slug}`}>View architecture &amp; case study <span aria-hidden="true">↗</span></Link>
                    </div>
                </article>)}
            </div>
        </div>
    </section>
}
