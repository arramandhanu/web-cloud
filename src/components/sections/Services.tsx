'use client'

import { useState } from 'react'
import styles from './Services.module.css'

const services = [
    {num:'01', title:'Cloud & Infrastructure Modernization', description:'Move applications beyond single servers or inherited infrastructure. Choose the right runtime for the workload and design isolated, reproducible environments.', features:['AWS / GCP / Alibaba / DigitalOcean','ECS / Kubernetes','Terraform / Ansible'], deliverable:'Architecture, migration plan and implemented infrastructure'},
    {num:'02', title:'Kubernetes Platform Engineering', description:'Build or improve managed and self-hosted clusters, from greenfield deployments to recovery and lifecycle maintenance.', features:['EKS / GKE / ACK','K3s / RKE2','Helm / Argo CD'],deliverable:'Operable cluster, workload delivery and documentation'},
    {num:'03', title:'Infrastructure as Code & CI/CD', description:'Turn manual infrastructure and releases into reviewable, repeatable workflows with reusable modules and environment separation.',features:['Terraform / Ansible','GitHub Actions / GitLab CI','Jenkins / CodeBuild'],deliverable:'IaC, deployment workflows and handover'},
    {num:'04', title:'Production Reliability & Observability', description:'Troubleshoot infrastructure and application incidents, establish useful telemetry and improve operational recovery.',features:['Prometheus / Grafana','CloudWatch / ELK','Incident response / DR'],deliverable:'Monitoring improvements, root cause findings and runbooks'},
    {num:'05', title:'Cloud Security & Cost Optimization',description:'Review access boundaries, secrets, workload exposure and cloud resource usage. Prioritize actionable remediation and practical cost improvements.',features:['IAM / VPN / Secrets','SAST / DAST / WAF','FinOps'],deliverable:'Prioritized findings and agreed remediation'},
    {num:'06', title:'Fractional DevOps & Consulting',description:'Hands-on senior infrastructure support for teams that need a dedicated DevOps capability without building the entire function in-house.',features:['One-time projects','Ongoing maintenance','Architecture reviews'],deliverable:'Agreed engineering scope and ongoing operational support'},
]


const shortNames = ['Cloud modernization', 'Kubernetes platforms', 'IaC & CI/CD', 'Reliability & observability', 'Security & FinOps', 'Fractional DevOps']
const categories = ['Migration', 'Orchestration', 'Delivery', 'Operations', 'Governance', 'Consulting']

export function Services() {
    const [selected, setSelected] = useState(0)
    const service = services[selected]

    return (
        <section id="services" className={styles.services}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <span className={styles.label}>Services</span>
                    <h2>DevOps &amp; infrastructure services</h2>
                    <p>Hands-on engineering for SaaS, fintech and enterprise teams — from targeted migrations to ongoing platform ownership.</p>
                </header>
                <div className={styles.layout}>
                    <div className={styles.catalog} aria-label="Select a service">
                        {services.map((item, index) => (
                            <button type="button" key={item.num} aria-pressed={selected === index}
                                onClick={() => setSelected(index)} className={styles.card}>
                                <span className={styles.index}>{categories[index]}</span>
                                <span className={styles.cardName}>{shortNames[index]}</span>
                                <span className={styles.arrow} aria-hidden="true">↗</span>
                            </button>
                        ))}
                    </div>
                    <article className={styles.detail} aria-live="polite">
                        <span className={styles.detailLabel}>Service overview</span>
                        <h3>{service.title}</h3>
                        <p className={styles.description}>{service.description}</p>
                        <div className={styles.features}><h4>Technology &amp; capabilities</h4><div>{service.features.map(feature => <span key={feature}>{feature}</span>)}</div></div>
                        <div className={styles.deliverable}><h4>Typical scope</h4><p>{service.deliverable}</p></div>
                        <a className={styles.cta} href="#contact">Discuss a project <span aria-hidden="true">↗</span></a>
                    </article>
                </div>
                <div className={styles.bottom}><span>Available for one-time projects and ongoing engagements.</span><a href="#projects">View relevant project work <span aria-hidden="true">→</span></a></div>
            </div>
        </section>
    )
}
