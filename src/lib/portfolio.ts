export type Stage = { label: string; items: string[]; note?: string }
export type CaseStudy = {
  slug: string; title: string; category: string; status: string; summary: string;
  scope: string; role: string; context: string; decisions: string[]; result: string;
  stack: string[]; stages: Stage[];
}
export const cases: CaseStudy[] = [
  {
    slug: 'aws-ecs-migration', title: 'From a single EC2 instance to ECS Fargate', category: 'AWS / SaaS', status: 'Platform built',
    summary: 'Three isolated environments, Terraform-managed infrastructure and VPN-only access to non-production.',
    scope: '3 environments', role: 'Sole DevOps engineer', context: 'A SaaS team started with a single development EC2 instance. The infrastructure needed separate development, staging and production environments before the product rollout.',
    decisions: ['Chose ECS Fargate instead of operating a Kubernetes cluster for this workload.', 'Provisioned infrastructure in Terraform; GitHub Actions builds images in ECR and deploys them through ECS.', 'Separated load balancers by environment, restricted development and staging through NetBird, and injected runtime secrets from AWS Secrets Manager.', 'Set up CloudWatch and Sentry for operational visibility and supported Cloudflare DNS and security.'],
    result: 'Delivered an ECS-based platform across development, staging and production, with reproducible provisioning and isolated access.',
    stack: ['AWS ECS Fargate', 'Terraform', 'GitHub Actions', 'ECR', 'Secrets Manager', 'NetBird'], stages: [
      {label:'Build & release',items:['GitHub Actions','Amazon ECR'],note:'Container image pipeline'},
      {label:'Environment routing',items:['Dev ALB · VPN','Stage ALB · VPN','Prod ALB · public'],note:'Separate access paths'},
      {label:'Compute',items:['Dev ECS','Stage ECS','Prod ECS'],note:'Fargate tasks'},
      {label:'Operations',items:['Secrets Manager','CloudWatch','Sentry'],note:'Runtime configuration & visibility'}
    ]
  },
  {
    slug:'payment-platform-migration',title:'Production payments: Swarm to Kubernetes',category:'Fintech / Kubernetes',status:'Production migration',
    summary:'Led the move to Kubernetes with standardized Helm releases, AWS Terraform and repeatable deployment practices.',
    scope:'Production payments',role:'Senior DevOps engineer',context:'A payment platform relied on Docker Swarm for hosting its microservices. The team needed a consistent Kubernetes deployment model while keeping production operations maintainable.',
    decisions:['Led the production migration from Docker Swarm to Kubernetes.', 'Standardized Helm charts and GitLab CI/CD release workflows across microservices.', 'Maintained reusable AWS Terraform modules and integrated Vault and AWS Secrets Manager.', 'Established centralized logging and monitoring through ELK, Prometheus, Grafana and Alertmanager.'],
    result:'Moved the production payment platform to Kubernetes and established shared deployment and infrastructure practices.',
    stack:['Kubernetes','Helm','AWS','Terraform','GitLab CI','Prometheus'],stages:[
      {label:'Starting point',items:['Docker Swarm'],note:'Existing microservices'},
      {label:'Delivery',items:['GitLab CI','Helm charts'],note:'Standardized release flow'},
      {label:'Target platform',items:['Kubernetes','AWS infrastructure'],note:'Terraform-managed resources'},
      {label:'Operate',items:['Vault / Secrets Manager','ELK','Prometheus / Grafana'],note:'Secrets and telemetry'}
    ]
  },
  {
    slug:'hetzner-ha-k3s',title:'Three-node HA K3s platform from scratch',category:'Private cloud / GitOps',status:'Pre-launch production',
    summary:'A self-managed Kubernetes platform on Hetzner, built alongside an existing Docker Compose UAT environment.',
    scope:'3 control-plane nodes',role:'Sole DevOps engineer',context:'A marketplace team needed a dedicated production platform while development and UAT continued to run on Docker Compose. The production cluster was designed and built before commercial launch.',
    decisions:['Provisioned three Hetzner servers with Ansible and configured a K3s control-plane/etcd cluster.', 'Implemented Argo CD GitOps, GitHub Actions deployment workflows and container image storage in GitLab.', 'Installed Longhorn, ingress, certificate management, Redis, monitoring and secrets tooling.', 'Prepared a k6 performance framework and installed the KORIO management tool for cluster operations.'],
    result:'Built the pre-launch production platform and its deployment model from scratch while retaining the two-server Compose UAT setup. Migration of UAT to Kubernetes remains a separate planned step.',
    stack:['K3s','Hetzner','Ansible','Argo CD','Longhorn','K6'],stages:[
      {label:'Automation',items:['Ansible','GitHub Actions','GitLab registry'],note:'Provision and publish'},
      {label:'GitOps',items:['Argo CD','Declarative manifests']},
      {label:'HA cluster',items:['K3s node 1','K3s node 2','K3s node 3'],note:'Control plane + etcd'},
      {label:'Platform services',items:['Longhorn','Redis / ingress','Grafana / K6'],note:'Storage and operations'}
    ]
  },
  {
    slug:'rke2-cluster-recovery',title:'On-premises Kubernetes recovery with RKE2',category:'VMware / Government platform',status:'Development environment',
    summary:'Rebuilt a failed MicroK8s development cluster on VMware with Ansible, RKE2 and GitOps.',
    scope:'On-prem rebuild',role:'DevOps lead',context:'A government integration platform initially needed Kafka on MicroK8s. Cluster failures required a reinstall and a revised Kubernetes architecture for development.',
    decisions:['Redesigned the control-plane and worker topology on VMware, provisioned operating systems and automated RKE2 installation with Ansible.', 'Restored application delivery with Argo CD, manifests and GitLab CI.', 'Managed Strimzi Kafka, WSO2 API image upgrades, NetBird networking, and security validation for application integration.', 'Maintained SonarQube and SAST/DAST scanning; participated in technical discussions and tender preparation.'],
    result:'Re-established the development platform with a consistent cluster configuration and GitOps deployment model.',
    stack:['RKE2','VMware','Ansible','Argo CD','Strimzi','SonarQube'],stages:[
      {label:'Recover',items:['Failed MicroK8s'],note:'Development cluster'},
      {label:'Provision',items:['VMware VMs','Linux + Ansible']},
      {label:'RKE2 platform',items:['Control plane','Worker nodes'],note:'Rebuilt topology'},
      {label:'Workloads & delivery',items:['Argo CD','Strimzi Kafka','WSO2 / SonarQube']}
    ]
  },
  {
    slug:'big-data-kubernetes',title:'From a single K3s node to a six-VM platform',category:'On-prem / Data infrastructure',status:'Platform rebuild',
    summary:'Designed a six-VM Kubernetes cluster, GitOps delivery and a dedicated NFS backup target for Longhorn.',
    scope:'6 VMs + 1 backup server',role:'DevOps lead',context:'A big data environment had grown beyond a single-node K3s installation. The replacement needed a scalable cluster topology and a separated storage backup path.',
    decisions:['Designed and set up the new six-VM cluster from scratch.', 'Managed application manifests and GitOps deployment through Argo CD.', 'Configured Longhorn storage and a dedicated NFS server for Longhorn backups, not primary application storage.', 'Handled infrastructure maintenance and VAPT remediation as part of the project.'],
    result:'Established a multi-VM Kubernetes platform, declarative operations and a separate backup destination.',
    stack:['Kubernetes','VMware','Longhorn','NFS','Argo CD','VAPT'],stages:[
      {label:'Starting point',items:['Single K3s node']},
      {label:'Deployment',items:['Argo CD','GitOps manifests']},
      {label:'Target cluster',items:['6 Kubernetes VMs','Longhorn volumes'],note:'Primary storage in cluster'},
      {label:'Backup',items:['Dedicated NFS server'],note:'Longhorn backup target only'}
    ]
  },
  {
    slug:'digitalocean-crm-platform',title:'Kubernetes platform for a new CRM',category:'DigitalOcean / Identity',status:'Development platform',
    summary:'Bootstrapped a three-node managed Kubernetes development cluster with Kong, ORY and Pulsar.',
    scope:'3 managed nodes',role:'Project-based DevOps consultant',context:'An existing production Kubernetes platform required ongoing maintenance, while a new CRM needed a separate development cluster.',
    decisions:['Bootstrapped the three-node DigitalOcean managed Kubernetes development cluster until applications were accessible.', 'Integrated Kong Gateway with the ORY identity and authorization stack and managed Pulsar integration.', 'Established Bitbucket workflows, Docker Hub image delivery and Argo CD GitOps manifests.', 'Maintained the existing production cluster separately; did not roll the new identity stack into production.'],
    result:'Delivered an accessible development environment for the CRM with a GitOps operating model and integrated gateway and identity services.',
    stack:['DigitalOcean','Kubernetes','Kong','ORY','Pulsar','Argo CD'],stages:[
      {label:'Source & images',items:['Bitbucket','Docker Hub']},
      {label:'Delivery',items:['Argo CD','GitOps manifests']},
      {label:'Dev cluster',items:['DigitalOcean K8s · 3 nodes','Kong Gateway'],note:'Separate from production'},
      {label:'Platform services',items:['ORY stack','Apache Pulsar'],note:'CRM identity & messaging'}
    ]
  },
  {
    slug:'aws-payment-operations',title:'AWS payment gateway operations and security',category:'AWS / Fintech',status:'Existing production platform',
    summary:'Operating an established ECS Fargate payment platform with separate stage, sandbox and production environments.',
    scope:'3 environments',role:'Senior DevOps engineer',context:'An established payments infrastructure uses ECS Fargate across multiple environments, with different CI systems for newer and legacy repositories.',
    decisions:['Maintain CodeBuild delivery for GitHub repositories and Jenkins delivery for legacy Bitbucket repositories.', 'Manage operational access, ECR, ALB/NLB, IAM, Secrets Manager, OpenVPN and CloudWatch.', 'Support AWS WAF, GuardDuty, Security Hub and PCI-DSS-related security controls and remediation.', 'Use Python automation for operational improvements.'],
    result:'Maintained delivery, operational access and security tooling for an established payment platform across three environments.',
    stack:['ECS Fargate','CodeBuild','Jenkins','AWS WAF','GuardDuty','CloudWatch'],stages:[
      {label:'Delivery',items:['GitHub / CodeBuild','Bitbucket / Jenkins']},
      {label:'Images',items:['Amazon ECR']},
      {label:'Runtime',items:['Stage ECS','Sandbox ECS','Production ECS'],note:'Established Fargate platform'},
      {label:'Security & operate',items:['IAM / Secrets Manager','WAF / GuardDuty','CloudWatch'],note:'Security controls and monitoring'}
    ]
  },
  {
    slug:'gke-platform-operations',title:'Operating two Google Kubernetes Engine clusters',category:'GCP / Kubernetes',status:'Cluster operations',
    summary:'Installed and maintained infrastructure workloads on two GKE clusters, including networking, access and scaling configurations.',
    scope:'2 GKE clusters',role:'DevOps & infrastructure consultant',context:'A government-facing infrastructure project used GKE to host Kubernetes workloads on Google Cloud.',
    decisions:['Managed installation and maintenance of infrastructure workloads across two GKE clusters.', 'Maintained networking and IAM configurations for the platform.', 'Handled cluster scaling and routine operational troubleshooting.'],
    result:'Operated two GKE clusters and supported their infrastructure lifecycle.',
    stack:['Google Cloud','GKE','Kubernetes','IAM','Networking'],stages:[
      {label:'Cloud platform',items:['Google Cloud','IAM / networking']},
      {label:'Kubernetes',items:['GKE cluster 1','GKE cluster 2']},
      {label:'Operations',items:['Workload maintenance','Scaling configuration'],note:'Infrastructure scope'}
    ]
  }
]
