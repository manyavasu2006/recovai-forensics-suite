export type NavigationTab = 
  | 'local-evidence'
  | 'dashboard' 
  | 'evidence-ingestion' 
  | 'fragment-reconstruction' 
  | 'evidence-intelligence' 
  | 'recovery-report';

export interface Artifact {
  id: string;
  name: string;
  size: string;
  type: string;
  category: 'Document' | 'Database' | 'Image' | 'System Trace' | 'Memory Artifact' | 'Network Trace' | 'Binaries';
  offset: string;
  integrity: number;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  confidence: number;
  status: 'Recoverable' | 'Reconstructed' | 'Partial' | 'Corrupted' | 'Damaged';
  source: string;
  sha256?: string;
  tables?: string[];
  notes?: string;
}

export interface FragmentNode {
  id: string;
  nodeNumber: string;
  offset: string;
  size: string;
  cluster: string;
  matchType: string;
  confidence: number;
  confidenceTier: 'high' | 'medium' | 'uncertain';
  tag: string;
  icon: string;
  delta?: string;
  cosine?: string;
}

export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error' | 'success';
  read: boolean;
}

