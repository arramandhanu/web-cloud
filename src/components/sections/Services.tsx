'use client'

import { useState } from 'react'
import { TechBadge } from '@/components/TechBadge'
import styles from './Services.module.css'

const services = [
    {num:'01', title:'Cloud & Infrastructure Migration', description:'Migrate applications from single servers or legacy setups to AWS, GCP or Kubernetes. Set up separate dev, staging and production environments.', features:['AWS','GCP','Alibaba Cloud','DigitalOcean','ECS','Kubernetes','Terraform','Ansible'], deliverable:'Migration plan, Terraform or Ansible code, deployed infrastructure'},
    {num:'02', title:'Kubernetes Platform Engineering', description:'Install, upgrade and troubleshoot managed or self-hosted Kubernetes clusters. Configure networking, storage, ingress and GitOps.', features:['EKS','GKE','ACK','K3s','RKE2','Helm','Argo CD'],deliverable:'Working cluster, deployment workflow and runbook'},
    {num:'03', title:'Infrastructure as Code & CI/CD', description:'Write reusable Terraform modules and Ansible playbooks. Build CI/CD pipelines for images, tests and deployments.',features:['Terraform','Ansible','GitHub Actions','GitLab CI','Jenkins','CodeBuild'],deliverable:'Infrastructure code, CI/CD pipelines and documentation'},
    {num:'04', title:'Monitoring & Production Support', description:'Investigate production incidents, configure metrics and logs, and set up alerting, backups and recovery procedures.',features:['Prometheus','Grafana','CloudWatch','ELK','Incident response','Disaster recovery'],deliverable:'Dashboards, alerts, incident findings and runbooks'},
    {num:'05', title:'Cloud Security & Cost Optimization',description:'Review IAM, network access, secrets, WAF and cloud spend. Fix security findings and identify unused or oversized resources.',features:['AWS IAM','VPN','Secrets management','SAST','DAST','AWS WAF','FinOps'],deliverable:'Security and cost findings, fixes and recommendations'},
    {num:'06', title:'DevOps Consulting & Support',description:'Work with your engineering team on infrastructure, releases, incident response and maintenance on a project or retainer basis.',features:['One-time projects','Ongoing maintenance','Architecture reviews'],deliverable:'Agreed scope, implementation and maintenance'},
]


const shortNames = ['Cloud migration', 'Kubernetes platforms', 'IaC & CI/CD', 'Reliability & observability', 'Security & FinOps', 'DevOps support']
const categories = ['Migration', 'Orchestration', 'Delivery', 'Operations', 'Governance', 'Consulting']

// Service categories use consistent line icons; product marks appear in the
// technology badges instead of implying that a service is vendor-specific.
function ServiceIcon({ index }: { index: number }) {
    const icons = [
        <><path d="M7 17H6a4 4 0 1 1 .8-7.9 5.8 5.8 0 0 1 11-.5A4.6 4.6 0 0 1 18 17h-1"/><path d="M12 12v8m-3-3 3 3 3-3"/></>,
        <><rect x="9" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M12 9v3M6 15v-3h12v3"/></>,
        <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m8 8-3 4 3 4m8-8 3 4-3 4m-3-9-2 10"/></>,
        <><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M5 12h3l2-4 3 8 2-4h4M8 21h8m-4-3v3"/></>,
        <><path d="M12 3 4 6v6c0 5 4 8 8 10 4-2 8-5 8-10V6l-8-3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></>,
        <><path d="M4 13v-2a8 8 0 0 1 16 0v2M4 12h2a2 2 0 0 1 2 2v3H6a2 2 0 0 1-2-2v-3Zm16 0h-2a2 2 0 0 0-2 2v3h2a2 2 0 0 0 2-2v-3ZM20 17v1a3 3 0 0 1-3 3h-5"/><path d="M10 21h2"/></>,
    ]
    return <span className={styles.serviceIcon} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" focusable="false">{icons[index]}</svg></span>
}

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
                                <ServiceIcon index={index}/>
                                <span className={styles.cardText}><span className={styles.index}>{categories[index]}</span>
                                <span className={styles.cardName}>{shortNames[index]}</span></span>
                                <span className={styles.arrow} aria-hidden="true"/>
                            </button>
                        ))}
                    </div>
                    <article className={styles.detail} aria-live="polite">
                        <div className={styles.detailHeading}><ServiceIcon index={selected}/><span className={styles.detailLabel}>Service overview</span></div>
                        <h3>{service.title}</h3>
                        <p className={styles.description}>{service.description}</p>
                        <div className={styles.features}><h4>Technology &amp; capabilities</h4><div>{service.features.map(feature => <TechBadge key={feature} label={feature}/>)}</div></div>
                        <div className={styles.deliverable}><h4>Typical scope</h4><p>{service.deliverable}</p></div>
                        <a className={styles.cta} href="#contact">Discuss a project <span aria-hidden="true">↗</span></a>
                    </article>
                </div>
                <div className={styles.bottom}><span>Project-based and ongoing support.</span><a href="#projects">View projects <span aria-hidden="true">→</span></a></div>
            </div>
        </section>
    )
}
