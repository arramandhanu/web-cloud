import styles from './TechBadge.module.css'

// Match specific services before their parent products. A text label is always
// visible, including for technologies with no available brand artwork.
const matchers: [RegExp, string][] = [
    [/secrets manager/i, 'secrets'], [/cloudwatch/i, 'cloudwatch'], [/codebuild/i, 'codebuild'],
    [/\bALB\b/i, 'alb'], [/\bNLB\b/i, 'nlb'], [/\bELB\b/i, 'elb'], [/\bECR\b/i, 'ecr'], [/GuardDuty/i, 'guardduty'], [/Security Hub/i, 'securityhub'], [/fargate/i, 'fargate'],
    [/\bEC2\b/i, 'ec2'], [/\bECS\b/i, 'ecs'], [/\bWAF\b/i, 'waf'], [/^IAM$|AWS IAM/i, 'iam'],
    [/lambda/i, 'lambda'], [/\bS3\b/i, 's3'], [/route\s?53/i, 'route53'],
    [/github actions/i, 'actions'], [/github/i, 'github'], [/gitlab/i, 'gitlab'], [/argo\s?cd/i, 'argo'],
    [/jenkins/i, 'jenkins'], [/bitbucket/i, 'bitbucket'], [/terraform/i, 'terraform'], [/ansible/i, 'ansible'], [/pulumi/i, 'pulumi'],
    [/\bK3s\b/i, 'k3s'], [/\bKubernetes\b|\bK8s\b/i, 'kubernetes'],
    [/docker/i, 'docker'], [/helm/i, 'helm'], [/podman/i, 'podman'], [/longhorn/i, 'longhorn'], [/etcd/i, 'etcd'],
    [/hetzner/i, 'hetzner'], [/vmware/i, 'vmware'], [/digitalocean/i, 'digitalocean'], [/alibaba/i, 'alibaba'],
    [/google cloud|\bGCP\b/i, 'gcp'], [/azure/i, 'azure'], [/oracle|\bOCI\b/i, 'oracle'], [/\bAWS\b/i, 'aws'],
    [/prometheus|alertmanager/i, 'prometheus'], [/grafana/i, 'grafana'], [/datadog/i, 'datadog'], [/sentry/i, 'sentry'],
    [/\bELK\b|elasticsearch/i, 'elastic'], [/logstash/i, 'logstash'], [/kibana/i, 'kibana'], [/\bk6\b/i, 'k6'],
    [/node\.js/i, 'nodejs'], [/python/i, 'python'], [/\bGo\b/i, 'go'], [/bash/i, 'bash'],
    [/rocky/i, 'rocky'], [/ubuntu/i, 'ubuntu'], [/linux/i, 'linux'], [/vault/i, 'vault'], [/cloudflare/i, 'cloudflare'],
    [/openvpn/i, 'openvpn'], [/sonarqube/i, 'sonarqube'], [/redis/i, 'redis'], [/kafka/i, 'kafka'],
    [/\bKong\b/i, 'kong'], [/\bORY\b/i, 'ory'], [/pulsar/i, 'pulsar'], [/clickhouse/i, 'clickhouse'],
]

export function TechMark({ label }: { label: string }) {
    const brand = matchers.find(([pattern]) => pattern.test(label))?.[1]
    if (!brand) return null
    return <span className={styles.mark} aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><use href={`/tech-icons.svg#${brand}`} width="24" height="24" /></svg></span>
}

export function TechBadge({ label }: { label: string }) {
    return <span className={styles.badge}><TechMark label={label}/><span>{label}</span></span>
}

export function TechMarks({ label }: {label: string}) {
    const parts = label.split(/\s(?:\/|\+)\s/).filter(part => matchers.some(([pattern]) => pattern.test(part)))
    if (!parts.length) return null
    return <span className={styles.marks}>{parts.map(part => <TechMark key={part} label={part}/>)}</span>
}

export type StackGroup = { name: string; items: string[] }
export function TechnologyStack({ groups }: {groups: StackGroup[]}) {
    return <div className={styles.stackGroups}>{groups.map(group => <div className={styles.group} key={group.name}>
        <h4>{group.name}</h4><div className={styles.badges}>{group.items.map(label => <TechBadge key={label} label={label}/>)}</div>
    </div>)}</div>
}
