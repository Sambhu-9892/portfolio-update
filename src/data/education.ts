/**
 * Academic work — the cybersecurity project developed as part of the BCCS
 * course. Facts only: no claims of publication, review or measured results.
 */
export const academicProject = {
  title: 'Intrusion Detection System using Isolation Forest',
  approach: 'Agile',
  summary:
    'A machine-learning network anomaly detection project: capture traffic, extract features, log it, score it with an Isolation Forest, and report what looks unusual.',
  goals: [
    'Detect anomalous network activity from captured traffic.',
    'Store network logs in SQLite for later review.',
    'Calculate an anomaly score for each record.',
    'Classify traffic as normal or anomalous.',
    'Persist the trained model so scoring stays consistent between runs.',
    'Generate reports and plots from the collected data.',
  ],
  parameters: [
    { name: 'n_estimators', note: 'Number of trees in the forest' },
    { name: 'contamination', note: 'Expected proportion of anomalies' },
    { name: 'max_samples', note: 'Samples drawn per tree' },
  ],
  stack: ['Python', 'Scapy', 'Isolation Forest', 'SQLite', 'Pandas', 'NumPy', 'Flask', 'Next.js'],
  note: 'Academic coursework and a personal learning project. Not published or peer-reviewed research — the aim is to understand the detection pipeline end to end.',
}

/** Networking lab detail: the topology types built in GNS3. */
export const labTopology = {
  summary:
    'GNS3 topologies with Cisco routers and switches, connected across multiple network segments with end hosts.',
  devices: [
    { name: 'Cisco C7200', role: 'Router' },
    { name: 'Cisco C3725', role: 'Switch' },
    { name: 'PCs / end hosts', role: 'Endpoints' },
    { name: 'Router ↔ switch links', role: 'Interconnects' },
  ],
  topics: [
    'IP addressing',
    'Gateway configuration',
    'Static and dynamic routing',
    'TCP/IP',
    'IPv4 / IPv6 concepts',
    'DNS and Unbound DNS',
    'Firewalls',
    'FortiClient VPN',
    'Network monitoring',
    'Connectivity troubleshooting',
  ],
}
