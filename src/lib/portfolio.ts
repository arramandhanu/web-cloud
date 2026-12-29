export type Stage = { label: string; items: string[]; note?: string }
export type CaseStudy = {
  slug: string; title: string; category: string; status: string; summary: string;
  scope: string; role: string; context: string; decisions: string[]; result: string;
  stack: { name: string; items: string[] }[]; stages: Stage[];
}
export const cases: CaseStudy[] = [
  {
    slug: 'aws-ecs-migration', title: 'From a single EC2 instance to ECS Fargate', category: 'AWS / SaaS', status: 'Platform built',
    summary: 'Separate dev, staging and production ECS environments, managed with Terraform. Dev and staging are accessible over VPN only.',
    scope: '3 environments', role: 'Sole DevOps engineer', context: 'The SaaS application was running on one development EC2 instance. Dev, staging and production infrastructure had to be set up before launch.',
    decisions: ['Chose ECS Fargate instead of operating a Kubernetes cluster for this workload.', 'Provisioned infrastructure in Terraform; GitHub Actions builds images in ECR and deploys them through ECS.', 'Separated load balancers by environment, restricted development and staging through NetBird, and injected runtime secrets from AWS Secrets Manager.', 'Configured CloudWatch and Sentry for monitoring and supported DNS and security in Cloudflare.'],
    result: 'Built three ECS Fargate environments with separate load balancers and Terraform-managed provisioning.',
    stack: [{"name": "Cloud & compute", "items": ["AWS EC2 (source)", "AWS ECS Fargate", "Amazon ECR", "ALB"]}, {"name": "Infrastructure & delivery", "items": ["Terraform", "GitHub Actions", "Docker"]}, {"name": "Application support", "items": ["Node.js (backend support)"]}, {"name": "Security & network", "items": ["NetBird", "AWS Secrets Manager", "Cloudflare"]}, {"name": "Monitoring", "items": ["CloudWatch", "Sentry"]}], stages: [
      {label:'Build & release',items:['GitHub Actions','Amazon ECR'],note:'Container image pipeline'},
      {label:'Environment routing',items:['Dev ALB · VPN','Stage ALB · VPN','Prod ALB · public'],note:'Separate load balancers'},
      {label:'Compute',items:['Dev ECS','Stage ECS','Prod ECS'],note:'Fargate tasks'},
      {label:'Operations',items:['Secrets Manager','CloudWatch','Sentry'],note:'Secrets and monitoring'}
    ]
  },
  {
    slug:'payment-platform-migration',title:'Production payments: Swarm to Kubernetes',category:'Fintech / Kubernetes',status:'Production migration',
    summary:'Migrated the production payment platform from Docker Swarm to Kubernetes using Helm, GitLab CI and AWS Terraform modules.',
    scope:'Production payments',role:'Senior DevOps engineer',context:'The payment platform ran its microservices on Docker Swarm. The team needed to migrate them to Kubernetes without losing the existing production deployment workflows.',
    decisions:['Led the production migration from Docker Swarm to Kubernetes.', 'Standardized Helm charts and GitLab CI/CD release workflows across microservices.', 'Maintained reusable AWS Terraform modules and integrated Vault and AWS Secrets Manager.', 'Configured centralized logs with ELK and monitoring with Prometheus, Grafana and Alertmanager.'],
    result:'Production services moved to Kubernetes with shared Helm charts and GitLab pipelines.',
    stack: [{"name": "Platform", "items": ["Docker Swarm (source)", "Kubernetes", "AWS", "Helm"]}, {"name": "Infrastructure & CI/CD", "items": ["Terraform", "GitLab CI"]}, {"name": "Secrets & security", "items": ["Vault", "AWS Secrets Manager"]}, {"name": "Monitoring & logging", "items": ["Prometheus", "Grafana", "Alertmanager", "Elasticsearch", "Logstash", "Kibana"]}], stages: [
      {label:'Starting point',items:['Docker Swarm'],note:'Existing microservices'},
      {label:'Delivery',items:['GitLab CI','Helm charts'],note:'Helm and GitLab releases'},
      {label:'Target platform',items:['Kubernetes','AWS infrastructure'],note:'AWS Terraform modules'},
      {label:'Operate',items:['Vault / Secrets Manager','ELK','Prometheus / Grafana'],note:'Secrets and monitoring'}
    ]
  },
  {
    slug:'hetzner-ha-k3s',title:'Three-node HA K3s platform from scratch',category:'Private cloud / GitOps',status:'Pre-launch production',
    summary:'Built a three-node K3s cluster on Hetzner while keeping the existing Docker Compose UAT environment.',
    scope:'3 control-plane nodes',role:'Sole DevOps engineer',context:'The marketplace was preparing for launch. UAT ran on Docker Compose; production needed its own Kubernetes cluster.',
    decisions:['Provisioned three Hetzner servers with Ansible and configured a K3s control-plane/etcd cluster.', 'Implemented Argo CD GitOps, GitHub Actions deployment workflows and container image storage in GitLab.', 'Installed Longhorn, ingress, certificate management, Redis, monitoring and secrets tooling.', 'Prepared a k6 performance framework and installed the KORIO management tool for cluster operations.'],
    result:'The three-node production cluster was built before launch. The two-server Compose UAT environment remained in place; moving UAT to Kubernetes was planned separately.',
    stack: [{"name": "Compute & orchestration", "items": ["Hetzner", "K3s", "etcd", "Docker Compose (UAT)"]}, {"name": "Infrastructure & CI/CD", "items": ["Ansible", "GitHub Actions", "GitLab Container Registry", "Argo CD"]}, {"name": "Data & storage", "items": ["Redis", "Longhorn"]}, {"name": "Operations & testing", "items": ["Grafana", "k6", "NetBird", "KORIO"]}], stages: [
      {label:'Automation',items:['Ansible','GitHub Actions','GitLab registry'],note:'Provisioning and image builds'},
      {label:'GitOps',items:['Argo CD','Declarative manifests']},
      {label:'HA cluster',items:['K3s node 1','K3s node 2','K3s node 3'],note:'Control plane + etcd'},
      {label:'Platform services',items:['Longhorn','Redis / ingress','Grafana / K6'],note:'Storage, metrics and testing'}
    ]
  },
  {
    slug:'rke2-cluster-recovery',title:'On-premises Kubernetes recovery with RKE2',category:'VMware / Government platform',status:'Development environment',
    summary:'Rebuilt a failed MicroK8s development cluster on VMware with Ansible, RKE2 and GitOps.',
    scope:'On-prem rebuild',role:'DevOps lead',context:'Kafka was initially deployed on MicroK8s for a government integration platform. Cluster failures led to rebuilding the development environment on RKE2.',
    decisions:['Redesigned the control-plane and worker topology on VMware, provisioned operating systems and automated RKE2 installation with Ansible.', 'Restored application delivery with Argo CD, manifests and GitLab CI.', 'Managed Strimzi Kafka, WSO2 API image upgrades, NetBird networking, and security validation for application integration.', 'Maintained SonarQube and SAST/DAST scanning; participated in technical discussions and tender preparation.'],
    result:'Rebuilt the development cluster and restored GitOps deployment through Argo CD.',
    stack: [{"name": "Compute & platform", "items": ["VMware", "MicroK8s (source)", "RKE2", "Linux"]}, {"name": "Infrastructure & delivery", "items": ["Ansible", "GitLab CI", "Argo CD"]}, {"name": "Integration & middleware", "items": ["Apache Kafka", "Strimzi", "WSO2 API Manager"]}, {"name": "Security & quality", "items": ["NetBird", "SonarQube", "SAST", "DAST"]}], stages: [
      {label:'Recover',items:['Failed MicroK8s'],note:'Development cluster'},
      {label:'Provision',items:['VMware VMs','Linux + Ansible']},
      {label:'RKE2 platform',items:['Control plane','Worker nodes'],note:'Rebuilt topology'},
      {label:'Workloads & delivery',items:['Argo CD','Strimzi Kafka','WSO2 / SonarQube']}
    ]
  },
  {
    slug:'big-data-kubernetes',title:'From a single K3s node to a six-VM platform',category:'On-prem / Data infrastructure',status:'Platform rebuild',
    summary:'Designed a six-VM Kubernetes cluster, GitOps delivery and a dedicated NFS backup target for Longhorn.',
    scope:'6 VMs + 1 backup server',role:'DevOps lead',context:'The big data environment ran on one K3s node. The replacement used six Kubernetes VMs and a separate backup server.',
    decisions:['Designed and set up the new six-VM cluster from scratch.', 'Managed application manifests and GitOps deployment through Argo CD.', 'Configured Longhorn storage and a dedicated NFS server for Longhorn backups, not primary application storage.', 'Handled infrastructure maintenance and VAPT remediation as part of the project.'],
    result:'Built the six-VM Kubernetes cluster and configured Longhorn backups to a dedicated NFS server.',
    stack: [{"name": "Compute & cluster", "items": ["VMware", "K3s (source)", "Kubernetes"]}, {"name": "Storage & delivery", "items": ["Longhorn", "NFS", "Argo CD"]}, {"name": "Related data platform (separate scope)", "items": ["ClickHouse"]}, {"name": "Security", "items": ["VAPT"]}], stages: [
      {label:'Starting point',items:['Single K3s node']},
      {label:'Deployment',items:['Argo CD','GitOps manifests']},
      {label:'Target cluster',items:['6 Kubernetes VMs','Longhorn volumes'],note:'Primary storage in cluster'},
      {label:'Backup',items:['Dedicated NFS server'],note:'Longhorn backup target only'}
    ]
  },
  {
    slug:'digitalocean-crm-platform',title:'Kubernetes platform for a new CRM',category:'DigitalOcean / Identity',status:'Development platform',
    summary:'Built a three-node DigitalOcean Kubernetes development cluster with Kong, ORY and Apache Pulsar.',
    scope:'3 managed nodes',role:'Project-based DevOps consultant',context:'The existing production cluster was maintained separately. A new CRM needed its own development cluster.',
    decisions:['Set up the three-node DigitalOcean Kubernetes development cluster and deployed the applications.', 'Integrated Kong Gateway with the ORY identity and authorization stack and managed Pulsar integration.', 'Configured Bitbucket pipelines, Docker Hub image delivery and Argo CD manifests.', 'Maintained the existing production cluster separately; did not roll the new identity stack into production.'],
    result:'The CRM development environment was deployed and accessible, with Argo CD, Kong and ORY in place.',
    stack: [{"name": "Cloud & platform", "items": ["DigitalOcean", "Kubernetes"]}, {"name": "Delivery & artifacts", "items": ["Bitbucket", "Docker Hub", "Argo CD", "Alibaba Cloud OSS"]}, {"name": "Gateway & identity", "items": ["Kong Gateway", "ORY", "ORY Keto"]}, {"name": "Messaging", "items": ["Apache Pulsar"]}], stages: [
      {label:'Source & images',items:['Bitbucket','Docker Hub']},
      {label:'Delivery',items:['Argo CD','GitOps manifests']},
      {label:'Dev cluster',items:['DigitalOcean K8s · 3 nodes','Kong Gateway'],note:'Separate from production'},
      {label:'Platform services',items:['ORY stack','Apache Pulsar'],note:'CRM identity & messaging'}
    ]
  },
  {
    slug:'aws-payment-operations',title:'AWS payment gateway operations and security',category:'AWS / Fintech',status:'Existing production platform',
    summary:'Maintained an existing ECS Fargate payment platform across stage, sandbox and production.',
    scope:'3 environments',role:'Senior DevOps engineer',context:'The payment platform already ran on ECS Fargate in stage, sandbox and production. Newer repositories used CodeBuild; legacy repositories used Jenkins.',
    decisions:['Maintain CodeBuild delivery for GitHub repositories and Jenkins delivery for legacy Bitbucket repositories.', 'Manage operational access, ECR, ALB/NLB, IAM, Secrets Manager, OpenVPN and CloudWatch.', 'Support AWS WAF, GuardDuty, Security Hub and PCI-DSS-related security controls and remediation.', 'Use Python automation for operational improvements.'],
    result:'Maintained the deployment pipelines, access controls and AWS security services across stage, sandbox and production.',
    stack: [{"name": "Cloud & compute", "items": ["AWS ECS Fargate", "AWS Lambda", "Amazon ECR", "Amazon S3"]}, {"name": "Delivery & automation", "items": ["GitHub", "AWS CodeBuild", "Bitbucket", "Jenkins", "Python"]}, {"name": "Network & security", "items": ["ALB", "NLB", "Route 53", "AWS IAM", "AWS Secrets Manager", "OpenVPN", "AWS WAF", "GuardDuty", "Security Hub"]}, {"name": "Monitoring", "items": ["CloudWatch"]}], stages: [
      {label:'Delivery',items:['GitHub / CodeBuild','Bitbucket / Jenkins']},
      {label:'Images',items:['Amazon ECR']},
      {label:'Runtime',items:['Stage ECS','Sandbox ECS','Production ECS'],note:'Established Fargate platform'},
      {label:'Security & operate',items:['IAM / Secrets Manager','WAF / GuardDuty','CloudWatch'],note:'Security controls and monitoring'}
    ]
  },
  {
    slug:'gke-platform-operations',title:'Operating two Google Kubernetes Engine clusters',category:'GCP / Kubernetes',status:'Cluster operations',
    summary:'Installed and maintained workloads on two GKE clusters, including network, IAM and scaling configuration.',
    scope:'2 GKE clusters',role:'DevOps & infrastructure consultant',context:'A government infrastructure project ran Kubernetes workloads on two Google Kubernetes Engine clusters.',
    decisions:['Managed installation and maintenance of infrastructure workloads across two GKE clusters.', 'Maintained networking and IAM configurations for the platform.', 'Handled cluster scaling and routine operational troubleshooting.'],
    result:'Maintained both GKE clusters and handled scaling and infrastructure troubleshooting.',
    stack: [{"name": "Cloud & compute", "items": ["Google Cloud", "GKE", "Kubernetes"]}, {"name": "Access & networking", "items": ["Google Cloud IAM", "Networking"]}, {"name": "Operations", "items": ["Cluster scaling", "Workload maintenance"]}], stages: [
      {label:'Cloud platform',items:['Google Cloud','Google Cloud IAM / networking']},
      {label:'Kubernetes',items:['GKE cluster 1','GKE cluster 2']},
      {label:'Operations',items:['Workload maintenance','Scaling configuration'],note:'Infrastructure scope'}
    ]
  }
]
