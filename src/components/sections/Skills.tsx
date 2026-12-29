import Image from 'next/image'
import { TechMark } from '@/components/TechBadge'
import styles from './Skills.module.css'

const skillCategories = [
    {
        name: 'Cloud Platforms',
        skills: [
            { name: 'AWS' },
            { name: 'GCP' },
            { name: 'Azure' },
            { name: 'Alibaba' },
            { name: 'OCI' },
        ],
    },
    {
        name: 'Containers',
        skills: [
            { name: 'Docker' },
            { name: 'Kubernetes' },
            { name: 'Helm' },
            { name: 'Podman' },
        ],
    },
    {
        name: 'CI/CD & GitOps',
        skills: [
            { name: 'GitLab CI' },
            { name: 'GitHub Actions' },
            { name: 'ArgoCD' },
            { name: 'Jenkins' },
        ],
    },
    {
        name: 'IaC',
        skills: [
            { name: 'Terraform' },
            { name: 'Ansible' },
            { name: 'Pulumi' },
        ],
    },
    {
        name: 'Monitoring',
        skills: [
            { name: 'Prometheus' },
            { name: 'Grafana' },
            { name: 'Datadog' },
        ],
    },
    {
        name: 'Programming',
        skills: [
            { name: 'Python' },
            { name: 'Go' },
            { name: 'Bash' },
        ],
    },
    {
        name: 'Security',
        skills: [
            { name: 'Vault' },
            { name: 'Cloudflare' },
        ],
    },
    {
        name: 'OS',
        skills: [
            { name: 'Linux' },
            { name: 'Ubuntu' },
            { name: 'Rocky' },
        ],
    },
]

export function Skills() {
    return (
        <section id="skills" className={styles.skills}>
            <div className={styles.container}>
                <div className={styles.layout}>
                    <div className={styles.main}>
                        <span className={styles.label}>EXPERTISE</span>
                        <h2 className={styles.title}>Technical Skills</h2>

                        <div className={styles.categories}>
                            {skillCategories.map((category) => (
                                <div key={category.name} className={styles.category}>
                                    <h3 className={styles.categoryName}>{category.name}</h3>
                                    <div className={styles.skillGrid}>
                                        {category.skills.map((skill) => (
                                            <div key={skill.name} className={styles.skill}>
                                                <TechMark label={skill.name}/>
                                                <span className={styles.skillName}>{skill.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={styles.sidebar}>
                        <div className={styles.certCard}>
                            <h3 className={styles.certTitle}>Certification</h3>
                            <a
                                href="https://www.credly.com/badges/134420c2-c7a1-4ee1-aa1d-763f47066441"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.certBadge}
                            >
                                <Image
                                    src="/finops-badge.png"
                                    alt="FinOps Certified Engineer"
                                    width={140}
                                    height={140}
                                    className={styles.certImage}
                                />
                                <span className={styles.certName}>FinOps Certified</span>
                                <span className={styles.certOrg}>FinOps Foundation</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
