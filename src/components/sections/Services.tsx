'use client'

import { useState } from 'react'
import styles from './Services.module.css'

const services = [
    {num:'01', title:'Cloud & Infrastructure Migration', description:'Migrate applications from single servers or legacy setups to AWS, GCP or Kubernetes. Set up separate dev, staging and production environments.', features:['AWS / GCP / Alibaba / DigitalOcean','ECS / Kubernetes','Terraform / Ansible'], deliverable:'Migration plan, Terraform or Ansible code, deployed infrastructure'},
    {num:'02', title:'Kubernetes Platform Engineering', description:'Install, upgrade and troubleshoot managed or self-hosted Kubernetes clusters. Configure networking, storage, ingress and GitOps.', features:['EKS / GKE / ACK','K3s / RKE2','Helm / Argo CD'],deliverable:'Working cluster, deployment workflow and runbook'},
    {num:'03', title:'Infrastructure as Code & CI/CD', description:'Write reusable Terraform modules and Ansible playbooks. Build CI/CD pipelines for images, tests and deployments.',features:['Terraform / Ansible','GitHub Actions / GitLab CI','Jenkins / CodeBuild'],deliverable:'Infrastructure code, CI/CD pipelines and documentation'},
    {num:'04', title:'Monitoring & Production Support', description:'Investigate production incidents, configure metrics and logs, and set up alerting, backups and recovery procedures.',features:['Prometheus / Grafana','CloudWatch / ELK','Incident response / DR'],deliverable:'Dashboards, alerts, incident findings and runbooks'},
    {num:'05', title:'Cloud Security & Cost Optimization',description:'Review IAM, network access, secrets, WAF and cloud spend. Fix security findings and identify unused or oversized resources.',features:['IAM / VPN / Secrets','SAST / DAST / WAF','FinOps'],deliverable:'Security and cost findings, fixes and recommendations'},
    {num:'06', title:'DevOps Consulting & Support',description:'Work with your engineering team on infrastructure, releases, incident response and maintenance on a project or retainer basis.',features:['One-time projects','Ongoing maintenance','Architecture reviews'],deliverable:'Agreed scope, implementation and maintenance'},
]


const shortNames = ['Cloud migration', 'Kubernetes platforms', 'IaC & CI/CD', 'Reliability & observability', 'Security & FinOps', 'DevOps support']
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
                    <p>DevOps, cloud infrastructure and operations for SaaS, fintech and enterprise teams.</p>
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
                <div className={styles.bottom}><span>Project-based and ongoing support.</span><a href="#projects">View projects <span aria-hidden="true">→</span></a></div>
            </div>
        </section>
    )
}
