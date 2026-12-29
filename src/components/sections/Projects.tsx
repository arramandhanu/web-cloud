'use client'

import { useState } from 'react'
import Link from 'next/link'
import { cases } from '@/lib/portfolio'
import { Architecture } from '@/components/Architecture'
import { TechnologyStack } from '@/components/TechBadge'
import styles from './Projects.module.css'

export function Projects() {
    const [selected, setSelected] = useState(0)
    const c = cases[selected]

    return <section id="projects" className={styles.projects}>
        <div className={styles.container}>
            <header className={styles.header}>
                <span className={styles.label}>Portfolio</span><h2>Selected Projects</h2>
                <p>Infrastructure, DevOps and platform projects. Client names are omitted; each case states its environment and delivery status.</p>
            </header>
            <div className={styles.layout}>
                <nav className={styles.list} aria-label="Project list">
                    {cases.map((item, index) => <button type="button" key={item.slug} aria-pressed={selected === index}
                        onClick={() => setSelected(index)} className={styles.item}>
                        <span className={styles.category}>{item.category}</span>
                        <strong>{item.title}</strong>
                    </button>)}
                </nav>
                <label className={styles.mobileSelect}>Choose a project
                    <select value={selected} onChange={event => setSelected(Number(event.target.value))}>
                        {cases.map((item, index) => <option key={item.slug} value={index}>{item.title}</option>)}
                    </select>
                </label>
                <article className={styles.detail} key={c.slug} tabIndex={0} aria-label={c.title}>
                    <div className={styles.detailHeader}>
                        <span className={styles.category}>{c.category}</span>
                        <Link className={styles.openCase} href={`/work/${c.slug}`}>Open full case study ↗</Link>
                    </div>
                    <h3 className={styles.projectTitle}>{c.title}</h3>
                    <p className={styles.summary}>{c.summary}</p>
                    <dl className={styles.meta}><div><dt>Scope</dt><dd>{c.scope}</dd></div><div><dt>My role</dt><dd>{c.role}</dd></div><div><dt>Delivery status</dt><dd>{c.status}</dd></div></dl>
                    <section className={styles.stackSection}><h4>Tech stack used</h4><TechnologyStack groups={c.stack}/></section>
                    <Architecture stages={c.stages}/>
                    <div className={styles.caseContent}>
                        <section><h4>The starting point</h4><p>{c.context}</p></section>
                        <section><h4>What I implemented</h4><ol>{c.decisions.map(d => <li key={d}>{d}</li>)}</ol></section>
                        <section><h4>What was delivered</h4><p>{c.result}</p></section>
                        
                    </div>
                    <div className={styles.links}><Link href={`/work/${c.slug}`}>Open full case study ↗</Link><a href="#contact">Discuss a project ↗</a></div>
                </article>
            </div>
        </div>
    </section>
}
