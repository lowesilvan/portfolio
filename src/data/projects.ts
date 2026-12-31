export interface Project {
  title: string;
  context: string;
  description: string;
  highlights?: string[];
  outcome: string;
  technologies: string;
}

export const projects: Project[] = [
  {
    title: 'Releases that stopped causing outages',
    context: 'SaaS platform',
    description:
      'Moved service deployments to GitOps with ArgoCD and put the risky ones behind Argo Rollouts canaries, so a new version takes a slice of traffic first and is only promoted when it behaves.',
    outcome: 'No deployment-related outage for more than 20 months.',
    technologies: 'ArgoCD, Argo Rollouts, Helm, GitHub Actions, Kubernetes',
  },
  {
    title: 'Security monitoring platform from zero',
    context: 'SaaS platform',
    description:
      'Designed a SIEM on Microsoft Sentinel and onboarded virtual machines, batch job hosts and Kubernetes clusters into one place to investigate.',
    highlights: [
      'Trimmed noisy system and container logs at ingestion so the bill tracks signal, not volume.',
      'Replaced static error thresholds with spike-based detection that fires on real changes.',
    ],
    outcome: 'One place to investigate servers and pods, at a controlled ingestion cost.',
    technologies: 'Microsoft Sentinel, Azure Monitor, Azure Arc, KQL',
  },
  {
    title: 'Bringing a hand-built production cluster under code',
    context: 'Self-managed Kubernetes',
    description:
      "Pinned Ansible variables to the live production cluster and ran the playbooks from CI in check mode on every push until they reported zero drift, then added a manual apply path. Cloud resources come from Terraform, and Ansible no longer runs from anyone's laptop.",
    outcome: 'Zero drift on production without touching running workloads; production changes now go through CI.',
    technologies: 'Terraform, Ansible, K3s, GitHub Actions',
  },
  {
    title: 'Taking the disk out of a workflow platform',
    context: 'Workflow automation on Kubernetes',
    description:
      'A workflow automation platform depended on a single block volume. Made it stateless: binary data moved into managed Postgres, pods run on ephemeral storage, and the volume is gone.',
    highlights: [
      'Traced failing script tasks to an undersized CPU limit on a shared sidecar, then audited CPU throttling across the whole cluster to find other services sized the same way.',
    ],
    outcome: 'No single disk can take the platform down any more.',
    technologies: 'Kubernetes, PostgreSQL, Linux cgroups',
  },
  {
    title: 'Central bank payments platform on bare metal',
    context: 'Regional payments programme',
    description:
      'Deployed and operated the multi-cluster K3s platform behind national clearing systems, with hardware load balancing and TLS-secured GitOps through ArgoCD and Istio.',
    highlights: [
      'Tested message broker high availability across 3-master/3-slave and 1-master/1-slave topologies to choose the production setup.',
      'Implemented ISO 20022 message signing and owned the participant certificate lifecycle end to end.',
      'Wrote the 2,600-line deployment and operations manual.',
    ],
    outcome: 'Load and performance testing for systems processing 400M+ transactions a year.',
    technologies: 'K3s, Istio, ArgoCD, ActiveMQ Artemis, PKI, SigNoz',
  },
  {
    title: 'Secure file exchange for partners',
    context: 'Partner integrations',
    description:
      'Built a multi-tenant SFTP platform with chroot isolation, SFTP-only accounts, encryption in transit and at rest, automated ingestion and an onboarding runbook.',
    outcome: 'Partners exchange files without access to anything else.',
    technologies: 'OpenSSH, cloud object storage',
  },
];
