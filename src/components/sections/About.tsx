import styles from './About.module.css'

const expertise = [
    { title: 'Cloud architecture', detail: 'AWS, GCP, Azure and hybrid infrastructure', icon: '☁' },
    { title: 'Infrastructure as code', detail: 'Terraform and Ansible automation', icon: '{ }' },
    { title: 'Container platforms', detail: 'Kubernetes, ECS, Docker and Helm', icon: '◇' },
    { title: 'CI/CD & GitOps', detail: 'Argo CD, GitHub Actions, GitLab CI and Jenkins', icon: '⇄' },
    { title: 'Security & FinOps', detail: 'IAM, secrets, private access and cost controls', icon: '⊙' },
    { title: 'Observability', detail: 'Prometheus, Grafana, CloudWatch and ELK', icon: '▥' },
]

export function About() {
    return (
        <section id="about" className={styles.about}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <span className={styles.label}>About me</span>
                    <h2>Engineering infrastructure that lasts.</h2>
                    <p>16+ years in infrastructure, with 8+ years focused on DevOps and cloud engineering. I take ownership from architecture and automation through production operations.</p>
                </header>
                <div className={styles.layout}>
                    <div className={styles.profile}>
                        <div className={styles.codeHeader}><span className={styles.lights} aria-hidden="true"><i/><i/><i/></span><span>about.yaml</span></div>
                        <dl className={styles.facts}>
                            <div><dt>name</dt><dd>Arya Ramandhanu</dd></div>
                            <div><dt>role</dt><dd>Senior DevOps &amp; Cloud Engineer</dd></div>
                            <div><dt>location</dt><dd>Indonesia · UTC+7</dd></div>
                            <div><dt>experience</dt><dd>16+ years infrastructure · 8+ years DevOps</dd></div>
                            <div><dt>platforms</dt><dd>AWS, GCP, Azure, Alibaba Cloud, OCI</dd></div>
                            <div><dt>industries</dt><dd>Fintech, telecom, e-commerce, government</dd></div>
                        </dl>
                        <a className={styles.cert} href="#skills"><span className={styles.certIcon} aria-hidden="true">✓</span><div><strong>FinOps Certified Engineer</strong><small>Cloud financial management</small></div><span aria-hidden="true">↗</span></a>
                    </div>
                    <div className={styles.expertise}>
                        <h3>Technical focus</h3>
                        <div className={styles.grid}>{expertise.map(item => <article className={styles.card} key={item.title}><span aria-hidden="true" className={styles.icon}>{item.icon}</span><div><h4>{item.title}</h4><p>{item.detail}</p></div></article>)}</div>
                        <div className={styles.links}><a href="#services">Explore services <span aria-hidden="true">→</span></a><a href="#projects">See project case studies <span aria-hidden="true">→</span></a></div>
                    </div>
                </div>
            </div>
        </section>
    )
}
