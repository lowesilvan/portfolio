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
    context: 'Repareo, SaaS for car repair booking',
    description:
      'Moved service deployments to GitOps with ArgoCD and put the risky ones behind Argo Rollouts canaries, so a new version takes a slice of traffic first and is only promoted when it behaves.',
    outcome: 'No deployment-related outage for more than 20 months.',
    technologies: 'ArgoCD, Argo Rollouts, Helm, GitHub Actions, GKE, K3s',
  },
  {
    title: 'Security monitoring platform from zero',
    context: 'Repareo',
    description:
      'Designed a Microsoft Sentinel SIEM and onboarded the cloud VMs, the batch job hosts and the Kubernetes cluster through Azure Arc and Container Insights.',
    highlights: [
      'Trimmed noisy syslog and container logs at ingestion so the bill tracks signal, not volume.',
      'Replaced static error thresholds with spike-based detection that fires on real changes.',
    ],
    outcome: 'One place to investigate servers and pods, at a controlled ingestion cost.',
    technologies: 'Microsoft Sentinel, Azure Monitor Agent, Azure Arc, Container Insights, KQL',
  },
  {
    title: 'Bringing a hand-built production cluster under code',
    context: 'Repareo, self-managed K3s on Hetzner Cloud',
    description:
      "Pinned Ansible variables to the live production cluster and ran the playbooks from CI in check mode on every push until they reported zero drift, then added a manual apply path. Cloud resources come from Terraform, and Ansible no longer runs from anyone's laptop.",
    outcome: 'Zero drift on production without touching running workloads; production changes now go through CI.',
    technologies: 'Terraform HCP, Ansible, K3s, Cilium, Traefik, GitHub Actions',
  },
  {
    title: 'Taking the disk out of a workflow platform',
    context: 'Repareo, n8n automation platform',
    description:
      'A stalled block volume took n8n down because the pod depended on it. Made n8n stateless: binary data moved into managed Postgres, pods run on ephemeral storage, and the volume is gone.',
    highlights: [
      'Traced failing JavaScript tasks to a 200m CPU limit shared by two task runners, then audited CPU throttling across all 125 containers in the cluster.',
    ],
    outcome: 'No single disk can take the platform down any more.',
    technologies: 'Kubernetes, n8n, PostgreSQL (Neon), Linux cgroups',
  },
  {
    title: 'Central bank payments platform on bare metal',
    context: 'ProgressSoft, BEAC SYSTAC2 programme, Cameroon',
    description:
      'Deployed and operated the multi-cluster K3s platform behind the CEMAC regional clearing systems, with F5 load balancing and TLS-secured GitOps through ArgoCD and Istio.',
    highlights: [
      'Tested ActiveMQ Artemis high availability across 3-master/3-slave and 1-master/1-slave topologies to choose the production setup.',
      'Implemented ISO 20022 message signing and owned the participant certificate lifecycle end to end.',
      'Wrote the 2,600-line deployment and operations manual.',
    ],
    outcome: 'Load and performance testing for systems processing 400M+ transactions a year.',
    technologies: 'K3s, Istio, ArgoCD, F5, ActiveMQ Artemis, Oracle RAC, PKI, SigNoz',
  },
  {
    title: 'Secure file exchange for partners',
    context: 'Repareo, GCP',
    description:
      'Built a multi-tenant SFTP platform with chroot isolation, SFTP-only accounts, encryption in transit and at rest, automated ingestion and an onboarding runbook.',
    outcome: 'Partners exchange files without access to anything else.',
    technologies: 'GCP, OpenSSH, Cloud Storage',
  },
];
