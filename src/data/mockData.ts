import { Artifact, FragmentNode, SystemNotification } from '../types';

export const CASE_METADATA = {
  caseId: 'CASE-0427',
  target: 'case_0427_disk.raw',
  targetSize: '512.4 GB',
  standard: 'DOJ-CIRT-STD-v4',
  leadAnalyst: 'Specialist D. Vance',
  role: 'Tier-3 Cyber Forensics',
  timestamp: '2025-02-23T14:32:08Z',
  hashSha256: '7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d0677284addd209126d9069',
  md5: '8f9b2a10c7490fe488bbd6d841e',
  partitions: '3 (GPT Ext4 / NTFS / Raw)',
  unallocated: '142.8 GB Carved',
  slackAnalysis: 'Clean Slack Dumped',
  notary: 'DFIR Automated Signer #884',
  custodyId: 'CASE0427-NOTARY-AZ',
  status: 'ANALYSIS COMPLETE',
  subStatus: 'Ready for Courtroom & Executive Review'
};

export const DASHBOARD_METRICS = {
  evidenceSources: { count: '04', suffix: '+1 WAL', note: '2 Raw Dumps, 1 Memory, 1 WAL' },
  fragmentsAnalyzed: { count: '12,486', suffix: 'Sector Grid', note: '+1,420 unallocated clusters' },
  recoverableFiles: { count: '1,284', suffix: '92.4%', note: '842 verified intact, 315 partial' },
  highValueArtifacts: { count: '146', suffix: 'PRIORITY-1', note: 'Financials, SAM Registry, DBs' },
  corruptedFragments: { count: '327', suffix: 'BAD_SEC', note: 'Unrecoverable or zeroed blocks' },
};

export const RECOVERY_STATS = {
  fragmentsProcessed: 12486,
  filesReconstructed: 1284,
  verifiedRecovery: 842,
  partialRecovery: 315,
  unrecoverable: 127,
  meanConfidence: '88.4%',
  medianByteParity: '0.962',
  shannonEntropy: '7.928 bits/byte',
};

export const INITIAL_ARTIFACTS: Artifact[] = [
  {
    id: 'EV-001',
    name: 'employee_records.db',
    size: '18.9 MB',
    type: 'Database',
    category: 'Database',
    offset: '0x0B810000',
    integrity: 89,
    priority: 'CRITICAL',
    confidence: 96,
    status: 'Recoverable',
    source: 'Disk-01',
    sha256: '9b2d88fa12c98421bfa6892e0394e9f7a93b0b02dc87e6fa12c98421bfa6f410',
    tables: ['users', 'credentials', 'roles', 'audit_log', 'sessions', 'api_tokens'],
    notes: 'B-Tree root intact. 4 dangling leaf pages successfully linked via contiguous cluster allocation. Customer PII and salt-hashed auth credentials.'
  },
  {
    id: 'EV-014',
    name: 'financial_report.pdf',
    size: '4.2 MB',
    type: 'Document',
    category: 'Document',
    offset: '0x07B4A000',
    integrity: 94,
    priority: 'HIGH',
    confidence: 91,
    status: 'Reconstructed',
    source: 'Disk-01',
    sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    notes: '%%EOF trailer reconstructed via cosine sequence matching. Infill text validated against offshore SWIFT settlement logs.'
  },
  {
    id: 'EV-031',
    name: 'system_log.txt',
    size: '1.8 MB',
    type: 'System Trace',
    category: 'System Trace',
    offset: '0x0C3A0000',
    integrity: 71,
    priority: 'HIGH',
    confidence: 82,
    status: 'Partial',
    source: 'Disk-02',
    sha256: '4a6b281f9a28c4125bfa8192305da9318b7625a09c27f6a5b128471928374a56',
    notes: 'Event logs and PowerShell terminal command history. Partial sector gaps filled with timestamp interpolation.'
  },
  {
    id: 'EV-045',
    name: 'image_1024.jpg',
    size: '2.4 MB',
    type: 'Image',
    category: 'Image',
    offset: '0x0F409200',
    integrity: 52,
    priority: 'MEDIUM',
    confidence: 64,
    status: 'Damaged',
    source: 'Disk-02',
    sha256: '882c91a0b3294817a5e8f491204859a182746194726481729472619482716492',
    notes: 'EXIF metadata salvaged. JPEG restart markers regenerated through neural carver heuristic pass.'
  },
  {
    id: 'EV-052',
    name: 'lsass_dump_snippet.dmp',
    size: '1.1 MB',
    type: 'Memory Artifact',
    category: 'Memory Artifact',
    offset: '0x04A11000',
    integrity: 98,
    priority: 'CRITICAL',
    confidence: 99,
    status: 'Recoverable',
    source: 'Disk-01',
    sha256: 'f274a18294726184918274619482746192847261849284719284726194827164',
    notes: 'Memory dump sector from pagefile.sys. Contains residual NTLM tokens and domain authentication secrets.'
  },
  {
    id: 'EV-068',
    name: 'shadow_copy_catalog.vss',
    size: '3.6 MB',
    type: 'System Trace',
    category: 'System Trace',
    offset: '0x05E19000',
    integrity: 38,
    priority: 'CRITICAL',
    confidence: 45,
    status: 'Corrupted',
    source: 'Disk-01',
    sha256: '0019284719284726194827164928471928472619482716492847192847261948',
    notes: 'VSS Volume Snapshot header corrupted. Multiple contiguous sectors were aggressively zeroed by multi-pass scrub.'
  },
  {
    id: 'EV-079',
    name: 'quarterly_payroll_2024.xlsx',
    size: '620 KB',
    type: 'Document',
    category: 'Document',
    offset: '0x091C2400',
    integrity: 86,
    priority: 'HIGH',
    confidence: 89,
    status: 'Reconstructed',
    source: 'Disk-01',
    sha256: '7392817492847192847261948271649284719284726194827164928471928472',
    notes: 'ZIP compression wrapper decompressed; XML sheet records extracted and re-indexed successfully.'
  },
  {
    id: 'EV-091',
    name: 'wifi_handshake_capture.pcap',
    size: '8.1 MB',
    type: 'Network Trace',
    category: 'Network Trace',
    offset: '0x06E41000',
    integrity: 79,
    priority: 'MEDIUM',
    confidence: 84,
    status: 'Partial',
    source: 'Disk-02',
    sha256: '4928471928472619482716492847192847261948271649284719284726194827',
    notes: '802.11 WPA2 4-way handshake captured in swap partition. Plausible key material extracted.'
  }
];

export const FRAGMENT_NODES: FragmentNode[] = [
  {
    id: 'FRAG-001',
    nodeNumber: '#001',
    offset: '0x07B4A000',
    size: '4,096 B',
    cluster: 'Cluster #31,562',
    matchType: '%PDF-1.7 Header',
    confidence: 98,
    confidenceTier: 'high',
    tag: '%PDF-1.7',
    icon: 'lock_open',
    delta: 'Δ +0x14000',
    cosine: 'Cosine: 0.942'
  },
  {
    id: 'FRAG-007',
    nodeNumber: '#007',
    offset: '0x07B5E000',
    size: '4,096 B',
    cluster: 'Cluster #31,582',
    matchType: 'Stream Obj [Deflate]',
    confidence: 95,
    confidenceTier: 'high',
    tag: 'Catalog',
    icon: 'data_object',
    delta: 'Δ +0x13B4000',
    cosine: 'Cosine: 0.884'
  },
  {
    id: 'FRAG-013',
    nodeNumber: '#013',
    offset: '0x08F12000',
    size: '4,096 B',
    cluster: 'Cluster #36,626',
    matchType: 'FlateDecode Body',
    confidence: 88,
    confidenceTier: 'high',
    tag: 'Page Obj',
    icon: 'unarchive',
    delta: 'Δ +0xB32000',
    cosine: 'Cosine: 0.641'
  },
  {
    id: 'FRAG-021',
    nodeNumber: '#021',
    offset: '0x09A44000',
    size: '4,096 B',
    cluster: 'Cluster #39,492',
    matchType: 'FontDescriptor Subtable',
    confidence: 64,
    confidenceTier: 'uncertain',
    tag: 'Font-Dict?',
    icon: 'font_download',
    delta: 'Δ +0x6D7000',
    cosine: 'Cosine: 0.971'
  },
  {
    id: 'FRAG-034',
    nodeNumber: '#034',
    offset: '0x0A11B000',
    size: '4,096 B',
    cluster: 'Cluster #41,243',
    matchType: '%%EOF Trailer / xref',
    confidence: 97,
    confidenceTier: 'high',
    tag: 'Trailer/xref',
    icon: 'task_alt'
  }
];

export const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  {
    id: 'notif-1',
    title: 'SHA-256 Digest Confirmed',
    message: 'Chain-of-custody hash verified against local immutable evidentiary store.',
    timestamp: '2 mins ago',
    level: 'success',
    read: false
  },
  {
    id: 'notif-2',
    title: '23 High-Priority Artifacts Flagged',
    message: 'Courtroom-sensitive SQLite and PII blobs need manual sign-off.',
    timestamp: '8 mins ago',
    level: 'warning',
    read: false
  },
  {
    id: 'notif-3',
    title: 'Neural Carver Pass Finished',
    message: '1,284 files cataloged with 90.1% overall reconstruction confidence.',
    timestamp: '15 mins ago',
    level: 'info',
    read: false
  }
];

