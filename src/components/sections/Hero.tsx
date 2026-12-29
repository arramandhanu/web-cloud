'use client'

import { useState } from 'react'
import styles from './Hero.module.css'

const demos = [
    { name: 'Cloud', command: 'terraform plan', stack: ['AWS / GCP', 'Terraform', 'ECS / Kubernetes'], stages: ['Define', 'Review', 'Provision'], lines: ['Load infrastructure modules', 'Validate environment configuration', 'Review resource changes'], outcome: 'Reproducible infrastructure' },
    { name: 'Kubernetes', command: 'kubectl get deployments -A', stack: ['EKS / GKE', 'RKE2', 'Helm'], stages: ['Build', 'Deploy', 'Verify'], lines: ['Package workload configuration', 'Apply desired cluster state', 'Check rollout and readiness'], outcome: 'Consistent workload delivery' },
    { name: 'GitOps', command: 'argocd app sync demo', stack: ['Argo CD', 'GitHub Actions', 'GitLab CI'], stages: ['Commit', 'Validate', 'Sync'], lines: ['Review change in Git', 'Run build and security checks', 'Reconcile desired state'], outcome: 'Reviewable release workflow' },
    { name: 'Reliability', command: 'kubectl rollout status deployment/demo', stack: ['Grafana', 'Prometheus', 'CloudWatch'], stages: ['Detect', 'Diagnose', 'Recover'], lines: ['Inspect workload health', 'Correlate logs and metrics', 'Verify recovery and document findings'], outcome: 'Observable production systems' },
]

export function Hero() {
    const [selected, setSelected] = useState(0)
    const [executed, setExecuted] = useState(false)
    const demo = demos[selected]

    return (
        <section id="home" className={styles.hero}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.badge}><span className={styles.dot} />Available for projects</div>
                    <h1>Hi, I&apos;m <span>Arya Ramandhanu.</span></h1>
                    <p className={styles.role}>Senior DevOps &amp; Cloud Engineer</p>
                    <p className={styles.description}>I build, secure and operate infrastructure that teams can deploy with confidence — from cloud migrations to Kubernetes platforms and production reliability.</p>
                    <div className={styles.actions}>
                        <a href="#contact" className={styles.primary}>Let&apos;s talk <span aria-hidden="true">↗</span></a>
                        <a href="#projects" className={styles.secondary}>View work <span aria-hidden="true">→</span></a>
                    </div>
                    <div className={styles.stats}>
                        <div><strong>16+</strong><span>Years infrastructure</span></div>
                        <div><strong>8+</strong><span>Years DevOps</span></div>
                        <div><strong>10+</strong><span>Projects</span></div>
                    </div>
                    <div className={styles.credentials}><span>FinOps Certified Engineer</span><span>Remote · UTC+7</span></div>
                </div>
                <div className={styles.visual}>
                    <div className={styles.terminal}>
                        <div className={styles.terminalHeader}><div className={styles.lights} aria-hidden="true"><i/><i/><i/></div><span>infrastructure/workflows</span><span className={styles.preview}>DEMO</span></div>
                        <div className={styles.terminalBody}>
                            <div className={styles.controls} aria-label="Select workflow">
                                {demos.map((item, index) => <button type="button" aria-pressed={selected === index} key={item.name} onClick={() => { setSelected(index); setExecuted(false) }}>{item.name}</button>)}
                            </div>
                            <div className={styles.flow} aria-label="Workflow stages">{demo.stages.map((stage, index) => <div key={stage} className={executed ? styles.complete : ''}><span>{executed ? '✓' : String(index + 1).padStart(2, '0')}</span>{stage}</div>)}</div>
                            <div className={styles.console}>
                                <div className={styles.command}><span>$</span> {demo.command}</div>
                                <div className={styles.output} aria-live="polite">
                                    {executed ? <>{demo.lines.map(line => <div key={line}><span>✓</span> {line}</div>)}<p>{demo.outcome}</p></> : <p className={styles.waiting}>Select a workflow and run the illustrative preview.</p>}
                                </div>
                            </div>
                            <div className={styles.runRow}><button type="button" onClick={() => setExecuted(!executed)}>{executed ? 'Reset preview' : 'Run preview'} <span aria-hidden="true">{executed ? '↺' : '▶'}</span></button><small>Simulated · No live infrastructure</small></div>
                        </div>
                        <div className={styles.stack}>{demo.stack.map(item => <span key={item}>{item}</span>)}</div>
                    </div>
                    <a href="#services" className={styles.explore}>Explore my engineering services <span aria-hidden="true">→</span></a>
                </div>
            </div>
        </section>
    )
}
