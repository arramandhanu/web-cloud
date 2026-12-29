import styles from './Services.module.css'

const services = [
    {num:'01', title:'Cloud & Infrastructure Modernization', description:'Move applications beyond single servers or inherited infrastructure. Choose the right runtime for the workload and design isolated, reproducible environments.', features:['AWS / GCP / Alibaba / DigitalOcean','ECS / Kubernetes','Terraform / Ansible'], deliverable:'Architecture, migration plan and implemented infrastructure'},
    {num:'02', title:'Kubernetes Platform Engineering', description:'Build or improve managed and self-hosted clusters, from greenfield deployments to recovery and lifecycle maintenance.', features:['EKS / GKE / ACK','K3s / RKE2','Helm / Argo CD'],deliverable:'Operable cluster, workload delivery and documentation'},
    {num:'03', title:'Infrastructure as Code & CI/CD', description:'Turn manual infrastructure and releases into reviewable, repeatable workflows with reusable modules and environment separation.',features:['Terraform / Ansible','GitHub Actions / GitLab CI','Jenkins / CodeBuild'],deliverable:'IaC, deployment workflows and handover'},
    {num:'04', title:'Production Reliability & Observability', description:'Troubleshoot infrastructure and application incidents, establish useful telemetry and improve operational recovery.',features:['Prometheus / Grafana','CloudWatch / ELK','Incident response / DR'],deliverable:'Monitoring improvements, root cause findings and runbooks'},
    {num:'05', title:'Cloud Security & Cost Optimization',description:'Review access boundaries, secrets, workload exposure and cloud resource usage. Prioritize actionable remediation and practical cost improvements.',features:['IAM / VPN / Secrets','SAST / DAST / WAF','FinOps'],deliverable:'Prioritized findings and agreed remediation'},
    {num:'06', title:'Fractional DevOps & Consulting',description:'Hands-on senior infrastructure support for teams that need a dedicated DevOps capability without building the entire function in-house.',features:['One-time projects','Ongoing maintenance','Architecture reviews'],deliverable:'Agreed engineering scope and ongoing operational support'},
]

export function Services() {
    return (
        <section id="services" className={styles.services}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.label}>WHAT I DO</span>
                    <h2 className={styles.title}>DevOps &amp; Infrastructure Services</h2>
                    <p className={styles.intro}>Hands-on engineering for SaaS, fintech and enterprise teams. From a focused migration to ongoing infrastructure ownership.</p>
                </div>
                <div className={styles.grid}>
                    {services.map(service => (
                        <article key={service.title} className={styles.card}>
                            <span className={styles.number}>{service.num} / SERVICE</span>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <p className={styles.cardDescription}>{service.description}</p>
                            <div className={styles.features}>{service.features.map(feature=><span key={feature} className={styles.feature}>{feature}</span>)}</div>
                            <p className={styles.deliverable}><strong>Typical scope</strong>{service.deliverable}</p>
                        </article>
                    ))}
                </div>
                <div className={styles.cta}><p>Need a focused infrastructure review or help with an existing platform?</p><a href="#contact">Discuss a project <span aria-hidden="true">↗</span></a></div>
            </div>
        </section>
    )
}
