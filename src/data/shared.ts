export type Lang = 'en' | 'es' | 'ca';
export const langs: Lang[] = ['en', 'es', 'ca'];
export const langNames: Record<Lang, string> = { en: 'English', es: 'Español', ca: 'Català' };

export const siteUrl = 'https://acolominas.github.io';
export const name = 'Arnau Colominas Illa';
export const shortName = 'Arnau Colominas';
export const initials = 'AC';

export const links = {
  github: 'https://github.com/acolominas',
  linkedin: 'https://www.linkedin.com/in/arnaucolominas/',
  devto: 'https://dev.to/acolominas',
  strava: 'https://www.strava.com/athletes/15630465',
};

export const jobs = [
  {
    id: 'mau',
    company: 'MAU · Leadtech Group',
    location: 'Barcelona',
    url: 'https://mau.io/',
    groupUrl: 'https://leadtech.com/',
    tech: ['Google Cloud', 'AWS', 'Terraform', 'TFLint', 'Checkov', 'GitHub Actions', 'Workload Identity Federation', 'Datadog', 'Python', 'Bash', 'Kilo'],
  },
  {
    id: 'revup',
    company: 'Revup Payments · Leadtech Group',
    location: 'Barcelona',
    url: 'https://www.revuppayments.com/',
    groupUrl: 'https://leadtech.com/',
    tech: ['AWS', 'Terraform', 'Kubernetes', 'Docker', 'Jenkins', 'Python', 'Lambda', 'ECS', 'API Gateway', 'CloudFront', 'IAM Identity Center', 'Microsoft Entra ID', 'RDS', 'S3', 'CloudWatch', 'Datadog'],
  },
  {
    id: 'signa',
    company: 'SIGNA Sports United',
    tech: ['AWS', 'EKS', 'ECS', 'VPC', 'Transit Gateway', 'WAF', 'CloudFront', 'Terraform', 'Ansible', 'Helm', 'Kubernetes', 'Docker', 'New Relic', 'Grafana', 'Prometheus', 'Loki', 'DroneCI', 'ArgoCD', 'GitLab CI', 'Vault', 'GitHub', 'GitLab'],
  },
  {
    id: 'linke',
    company: 'Linke Information Technology',
    location: 'Barcelona',
    tech: ['AWS', 'EC2', 'S3', 'Route 53', 'Lambda', 'RDS', 'IAM', 'CloudWatch', 'Linux', 'Windows Server', 'Apache', 'Nginx', 'PostgreSQL', 'MySQL', 'Ansible', 'Terraform', 'AWX', 'Zabbix', 'Opsgenie', 'Grafana', 'GitHub', 'Bitbucket', 'GitLab'],
  },
  {
    id: 'nexica',
    company: 'Nexica',
    location: 'Barcelona',
    tech: ['VMware vCloud Director', 'vSphere', 'Linux', 'Windows Server', 'Ansible', 'Active Directory', 'MySQL', 'SQL Server', 'Zerto', 'Icinga', 'Nagios'],
  },
  {
    id: 'csuc',
    company: 'CSUC',
    location: 'Barcelona',
    tech: ['KVM', 'libvirt', 'VMware', 'Docker', 'Kubernetes', 'Swarm', 'Rancher', 'OpenNebula', 'Linux', 'Git'],
  },
  { id: 'upc', company: 'Universitat Politècnica de Catalunya', location: 'Barcelona', tech: [] as string[] },
  { id: 'indra', company: 'Indra · Oesia', location: 'El Prat', tech: [] as string[] },
];

export const skills: Record<string, string[]> = {
  cloud: ['Google Cloud', 'AWS', 'Cloud Run', 'EKS', 'ECS', 'Lambda', 'CloudFront'],
  iac: ['Terraform', 'TFLint', 'Checkov', 'Ansible', 'Helm'],
  containers: ['Kubernetes', 'Docker'],
  cicd: ['GitHub Actions', 'Jenkins', 'ArgoCD', 'GitLab CI', 'DroneCI'],
  observability: ['Datadog', 'Grafana', 'Prometheus', 'Loki', 'New Relic', 'CloudWatch'],
  security: ['IAM Identity Center', 'Microsoft Entra ID', 'Workload Identity Federation', 'Vault', 'PCI DSS'],
  languages: ['Python', 'Bash', 'AI for DevOps', 'Kilo'],
};

export const diagrams = [
  {
    id: 'infra',
    title: 'infra-change.mmd',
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
    id: 'maupilot',
    title: 'maupilot.mmd',
    code: `flowchart LR
  AL[Alert] --> AG[MauPilot agent<br/>project-scoped]
  AG -->|read-only| S[GCP · AWS · GitHub]
  S --> E[Evidence]
  E --> H[Engineer]
  AG -->|proposes change| H
  H -->|approves| W[Change applied]`,
  },
];

export const certifications = ['GitOps Fundamentals', 'GitOps at Scale', 'Commvault Certified Professional'];

export type JobText = { role: string; period: string; summary?: string; highlights?: string[] };

export type Content = {
  htmlLang: string;
  locale: string;
  title: string;
  description: string;
  tagline: string;
  intro: string;
  location: string;
  about: string[];
  projects: { id: string; name: string; summary: string; tags: string[]; href?: string }[];
  jobs: Record<string, JobText>;
  skillGroups: Record<string, string>;
  education: { title: string; place: string; period: string }[];
  languages: [string, string][];
  diagramCaptions: Record<string, string>;
  ui: {
    greeting: string;
    nav: { experience: string; projects: string; architecture: string; skills: string; writing: string; education: string; contact: string };
    toggleTheme: string;
    language: string;
    downloadCv: string;
    contactMe: string;
    about: string;
    experience: string;
    filterHint: string;
    filterOne: string;
    filterMany: string;
    clearFilter: string;
    highlights: string;
    projects: string;
    architecture: string;
    architectureHint: string;
    viewSource: string;
    loadingDiagram: string;
    diagramError: string;
    skills: string;
    writing: string;
    moreOnDev: string;
    education: string;
    certifications: string;
    languages: string;
    contact: string;
    contactIntro: string;
    formName: string;
    formEmail: string;
    formMessage: string;
    send: string;
    formInvalid: string;
    formNotConfigured: string;
    sending: string;
    sent: string;
    formError: string;
    formNetwork: string;
    mailSubject: string;
  };
};
