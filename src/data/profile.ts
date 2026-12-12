export const profile = {
  name: 'Arnau Colominas Illa',
  title: 'Senior Platform Engineer',
  tagline: 'I build cloud platforms that are boring to operate: reliable, observable and safe to change.',
  location: 'Barcelona, Spain',
  links: {
    github: 'https://github.com/acolominas',
    linkedin: 'https://www.linkedin.com/in/arnaucolominas/',
    devto: 'https://dev.to/acolominas',
    strava: 'https://www.strava.com/athletes/15630465',
  },
  about: [
    "I'm a Site Reliability Engineer at MAU (Leadtech Group), where Google Cloud is the primary cloud alongside AWS and GitHub. I design and review infrastructure with Terraform, enforce read-only plan validation in CI, run GitHub Actions pipelines with Workload Identity Federation, and own observability and IAM hygiene with Datadog EU, Cloud Logging and least-privilege access.",
    "Before MAU I spent three years on Revup Payments, Leadtech's cloud-native payment platform. I helped move to a multi-account AWS architecture aligned with PCI DSS, migrated IAM to AWS IAM Identity Center with Microsoft Entra ID, and automated infrastructure with Terraform, Kubernetes and Docker.",
    "I care about platforms the next engineer can understand in a week: documented, automated and predictable under pressure.",
  ],
  featured: {
    name: 'MauPilot',
    summary:
      "An AI-assisted SRE layer built on Kilo: project-scoped agents for GCP, AWS and GitHub, read-only by default and human-approved for every write. It cuts toil and shortens the path from alert to evidence.",
    tags: ['AI for DevOps', 'Google Cloud', 'AWS', 'GitHub', 'SRE'],
  },
};

export type Job = {
  company: string;
  role: string;
  period: string;
  start: number;
  location?: string;
  url?: string;
  groupUrl?: string;
  summary?: string;
  highlights?: string[];
  tech: string[];
};

export const experience: Job[] = [
  {
    company: 'MAU · Leadtech Group',
    role: 'Site Reliability Engineer',
    period: 'Dec 2026 to Present',
    start: 2026,
    url: 'https://mau.io/',
    groupUrl: 'https://leadtech.com/',
    location: 'Barcelona',
    summary:
      'MAU builds an AI Lab, web apps and utility products across several brands. I run a reliable, secure and cost-aware platform across Google Cloud (primary), AWS and GitHub.',
    highlights: [
      'Help shape the SRE operating model: guardrails, read-only-by-default tooling and human approval for every production change.',
      'Design and review GCP infrastructure with Terraform across projects and folders, following shared module standards.',
      'Enforce IaC quality in CI (fmt, TFLint, Checkov) with a read-only terraform plan before any human apply.',
      'Build CI/CD on GitHub Actions with Workload Identity Federation, removing long-lived cloud credentials.',
      'Improve observability and incident response with Datadog EU, Cloud Logging and Cloud Run evidence.',
      'Review IAM and access scope (least privilege, audit logging) and standardise internal access through Google IAP instead of a VPN.',
      'Set up read-only AWS access via IAM Identity Center SSO, with no static access keys.',
      'Track cloud spend with BigQuery billing export and review AI-generated infra PRs for ticket drift and safe diffs.',
      "Design and build MauPilot, the team's AI-assisted SRE copilot.",
      'Write onboarding material and runbooks so new SREs are productive in their first week.',
    ],
    tech: ['Google Cloud', 'AWS', 'Terraform', 'TFLint', 'Checkov', 'GitHub Actions', 'Workload Identity Federation', 'Datadog', 'Python', 'Bash', 'Kilo'],
  },
  {
    company: 'Revup Payments · Leadtech Group',
    role: 'Senior DevOps / Site Reliability Engineer',
    period: 'Dec 2023 to Dec 2026',
    start: 2023,
    url: 'https://www.revuppayments.com/',
    groupUrl: 'https://leadtech.com/',
    location: 'Barcelona',
    summary:
      "Designed and evolved a secure, scalable and highly available AWS platform powering a cloud-native payment solution used by engineering teams to deliver software reliably.",
    highlights: [
      'Led the migration to a multi-account AWS architecture following AWS best practices and PCI DSS requirements.',
      'Designed the AWS account structure, governance model and security architecture.',
      'Migrated IAM to AWS IAM Identity Center integrated with Microsoft Entra ID for centralised identity and access management.',
      'Designed and automated AWS infrastructure using Terraform and Infrastructure as Code.',
      'Built and optimised CI/CD pipelines and serverless architectures.',
      "Designed the architecture and data extraction processes for the company's Data Lake.",
      'Reduced operational overhead and optimised AWS costs through automation and architectural improvements.',
      'Improved reliability, observability and developer productivity through Platform Engineering practices.',
      'Integrated AI-powered tools and engineering agents to automate DevOps workflows.',
    ],
    tech: ['AWS', 'Terraform', 'Kubernetes', 'Docker', 'Jenkins', 'Python', 'Lambda', 'ECS', 'API Gateway', 'CloudFront', 'IAM Identity Center', 'Microsoft Entra ID', 'RDS', 'S3', 'CloudWatch', 'Datadog'],
  },
  {
    company: 'SIGNA Sports United',
    role: 'AWS DevOps Engineer',
    period: 'Mar 2022 to Dec 2023',
    start: 2022,
    summary:
      'DevOps department: helping developers day to day, adding tools and improving the application lifecycle in a modular way. Built small, reusable and secure Terraform modules and designed the AWS cloud strategy for a decentralised, multi-account ecosystem.',
    tech: ['AWS', 'EKS', 'ECS', 'VPC', 'Transit Gateway', 'WAF', 'CloudFront', 'Terraform', 'Ansible', 'Helm', 'Kubernetes', 'Docker', 'New Relic', 'Grafana', 'Prometheus', 'Loki', 'DroneCI', 'ArgoCD', 'GitLab CI', 'Vault', 'GitHub', 'GitLab'],
  },
  {
    company: 'Linke Information Technology',
    role: 'AWS Cloud Engineer',
    period: 'Sep 2019 to Mar 2022',
    start: 2019,
    location: 'Barcelona',
    summary: 'AWS MSP systems engineer: cloud infrastructure administration and incident resolution on AWS.',
    tech: ['AWS', 'EC2', 'S3', 'Route 53', 'Lambda', 'RDS', 'IAM', 'CloudWatch', 'Linux', 'Windows Server', 'Apache', 'Nginx', 'PostgreSQL', 'MySQL', 'Ansible', 'Terraform', 'AWX', 'Zabbix', 'Opsgenie', 'Grafana', 'GitHub', 'Bitbucket', 'GitLab'],
  },
  {
    company: 'Nexica',
    role: 'System Engineer, PMO',
    period: 'May 2018 to Sep 2019',
    start: 2018,
    location: 'Barcelona',
    summary: 'Systems engineer in the projects area: deployment and documentation of cloud infrastructure and services for clients, including cloud migrations.',
    tech: ['VMware vCloud Director', 'vSphere', 'Linux', 'Windows Server', 'Ansible', 'Active Directory', 'MySQL', 'SQL Server', 'Zerto', 'Icinga', 'Nagios'],
  },
  {
    company: 'CSUC',
    role: 'Intern, ICT Services',
    period: 'Dec 2015 to May 2018',
    start: 2015,
    location: 'Barcelona',
    summary: 'Consorci de Serveis Universitaris de Catalunya. Virtualisation, containers and private cloud.',
    tech: ['KVM', 'libvirt', 'VMware', 'Docker', 'Kubernetes', 'Swarm', 'Rancher', 'OpenNebula', 'Linux', 'Git'],
  },
  {
    company: 'Universitat Politècnica de Catalunya',
    role: 'Intern, ETSEIB IT Services',
    period: 'Oct 2014 to Dec 2015',
    start: 2014,
    location: 'Barcelona',
    tech: [],
  },
  {
    company: 'Indra · Oesia',
    role: 'Airport IT Support (Barcelona Airport)',
    period: 'Nov 2012 to Sep 2013',
    start: 2012,
    location: 'El Prat',
    tech: [],
  },
];

export const diagrams = [
  {
    title: 'infra-change.mmd',
    caption: 'Every infrastructure change is validated read-only in CI before a human applies it.',
    code: `flowchart LR
  PR[Pull request] --> CI
  subgraph CI[GitHub Actions]
    direction TB
    L[fmt · TFLint · Checkov] --> P[terraform plan<br/>read-only]
  end
  CI -. Workload Identity Federation .-> C[(GCP · AWS)]
  P --> R{Human review}
  R -->|approved| A[terraform apply]
  A --> C`,
  },
  {
    title: 'maupilot.mmd',
    caption: 'MauPilot: AI-assisted SRE, read-only by default and human-approved for every write.',
    code: `flowchart LR
  AL[Alert] --> AG[MauPilot agent<br/>project-scoped]
  AG -->|read-only| S[GCP · AWS · GitHub]
  S --> E[Evidence]
  E --> H[Engineer]
  AG -->|proposes change| H
  H -->|approves| W[Change applied]`,
  },
];

export const skills: Record<string, string[]> = {
  Cloud: ['Google Cloud', 'AWS', 'Cloud Run', 'EKS', 'ECS', 'Lambda', 'CloudFront'],
  'Infrastructure as Code': ['Terraform', 'TFLint', 'Checkov', 'Ansible', 'Helm'],
  Containers: ['Kubernetes', 'Docker'],
  'CI/CD & GitOps': ['GitHub Actions', 'Jenkins', 'ArgoCD', 'GitLab CI', 'DroneCI'],
  Observability: ['Datadog', 'Grafana', 'Prometheus', 'Loki', 'New Relic', 'CloudWatch'],
  'Security & Identity': ['IAM Identity Center', 'Microsoft Entra ID', 'Workload Identity Federation', 'Vault', 'PCI DSS'],
  'Languages & AI': ['Python', 'Bash', 'AI for DevOps', 'Kilo'],
};

export const education = [
  { title: "Bachelor's degree in Informatics Engineering (IT)", place: 'Universitat Politècnica de Catalunya', period: '2012 to 2018' },
  { title: 'CFGS Network Computer Systems Administration (ASIX)', place: 'IES-SEP Esteve Terradas', period: '2010 to 2012' },
];

export const certifications = ['GitOps Fundamentals', 'GitOps at Scale', 'Commvault Certified Professional'];
export const languages = [
  ['English', 'Full professional'],
  ['Spanish', 'Native'],
  ['Catalan', 'Native'],
];
