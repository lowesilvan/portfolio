export const summary =
  'Senior DevOps engineer with 5+ years running production Kubernetes platforms across SaaS and regulated payments. Track record of ending deployment-related outages for 20+ months, cutting cloud infrastructure spend by about 35%, and speeding up incident response through GitOps, automation and centralised observability.';

export interface Job {
  dates: string;
  role: string;
  company: string;
  location: string;
  points: string[];
}

export const jobs: Job[] = [
  {
    dates: 'Sep 2023 - Present',
    role: 'DevOps Engineer',
    company: 'Repareo GmbH',
    location: 'Munich, remote',
    points: [
      'Automated Kubernetes cluster provisioning with infrastructure as code for reproducible, drift-free environments.',
      'Introduced GitOps and canary releases, ending deployment-related outages for 20+ months.',
      'Standardised OpenTelemetry-based observability for faster incident diagnosis.',
      'Designed a security monitoring (SIEM) platform and optimised its log ingestion and retention costs.',
      'Built a secure multi-tenant SFTP platform for partner file exchange.',
      'Optimised cloud costs, reducing infrastructure spend by about 35% through rightsizing, leaner images, billing alerts and cleanup.',
    ],
  },
  {
    dates: 'Aug 2023 - May 2026',
    role: 'Implementation Engineer',
    company: 'ProgressSoft, regulated payments programme',
    location: 'Cameroon',
    points: [
      'Deployed and operated a bare-metal, multi-cluster Kubernetes platform with hardware load balancing, a service mesh and GitOps.',
      'Wrote the 2,600-line production deployment and operations manual.',
      'Configured ActiveMQ Artemis high availability across several topologies to choose the production setup.',
      'Ran load and performance testing for systems processing 400M+ transactions a year.',
      'Implemented TLS multi-tenant messaging and ISO 20022 message signing; owned the participant certificate lifecycle.',
      'Investigated clearing incidents, built diagnostic tooling and fixed production defects.',
    ],
  },
  {
    dates: 'Jul 2021 - Aug 2023',
    role: 'DevOps & Cloud Engineer',
    company: 'Camsol Technologies UG',
    location: 'Baden-Württemberg, remote',
    points: [
      'Containerised a monolith into microservices and ran them on Docker Swarm.',
      'Automated delivery pipelines, significantly speeding up deployments.',
      'Wrote data migrations with pre-flight health checks and rollback.',
      'Introduced CDN and caching, and standardised the Git branching workflow.',
    ],
  },
];

export const skills: { group: string; items: string }[] = [
  { group: 'Kubernetes & containers', items: 'GKE, K3s, Docker, Helm, Istio, Cilium, Harbor' },
  { group: 'Delivery', items: 'ArgoCD, Argo Rollouts, GitHub Actions, GitLab CI, Bitbucket Pipelines' },
  { group: 'Infrastructure as code', items: 'Terraform (HCP), Ansible' },
  { group: 'Clouds', items: 'GCP, Hetzner Cloud, Azure, bare metal' },
  { group: 'Observability', items: 'OpenTelemetry, SigNoz, Prometheus, Grafana' },
  { group: 'Security', items: 'Microsoft Sentinel, PKI / X.509, TLS, RBAC, secrets management' },
  { group: 'Data & messaging', items: 'PostgreSQL, Oracle RAC / Data Guard, ActiveMQ Artemis' },
  { group: 'Languages', items: 'Bash, Python, SQL, Java' },
];

export const education = {
  dates: 'Oct 2017 - Jun 2021',
  degree: 'BSc in Computer Engineering',
  school: 'University of Buea, Cameroon',
};

export const community = {
  name: 'CloudOps Learning',
  role: 'Co-founder',
  points: [
    'Co-founded and run a learning community that helps aspiring DevOps engineers in Cameroon close the gap to their first role.',
    'Design and deliver workshops and webinars on Kubernetes cluster and secrets management.',
  ],
};
