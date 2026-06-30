export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  iconName: string; // Lucide icon name string
  category: "Safety" | "Certification" | "Consulting" | "Training" | "Environmental" | "Testing";
  details: string[];
}

export interface Industry {
  id: string;
  name: string;
  description: string;
  iconName: string;
  stats: string;
  statsLabel: string;
  challenges: string[];
}

export interface TrainingProgram {
  id: string;
  title: string;
  code: string;
  category: string;
  duration: string;
  approvedBy: string[];
  audience: string;
  description: string;
}

export interface Insight {
  id: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  readTime: string;
  imageUrl: string;
}

export interface AuditReport {
  id: string;
  facilityName: string;
  auditDate: string;
  auditorName: string;
  status: "Passed" | "Conditional" | "Failed";
  scores: {
    hygienicPractices: number;
    cleaning: number;
    maintenance: number;
    overall: number;
  };
  deviations: string[];
  recommendations: string[];
}

export interface Certificate {
  id: string;
  companyName: string;
  standard: string;
  issuedDate: string;
  expiryDate: string;
  status: "Active" | "Suspended" | "Expired";
  scope: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
