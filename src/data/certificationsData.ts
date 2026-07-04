export interface CertificationItem {
  id: string;
  category: string;
  title: string;
  provider: string;
  cost: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  renewal: string;
  skills: string[];
  officialLink: string;
  roi: number; // 1-10
  companies: string[];
  type: 'Free' | 'Paid' | 'Industry-Recognized';
}

export const certificationsData: CertificationItem[] = [
  // Programming Languages
  {
    id: 'cert-py-1',
    category: 'Programming Languages',
    title: 'Scientific Computing with Python',
    provider: 'freeCodeCamp',
    cost: 'Free',
    difficulty: 'Beginner',
    renewal: 'Lifetime',
    skills: ['Python', 'Data Structures', 'Algorithms', 'Scientific Computing'],
    officialLink: 'freecodecamp.org',
    roi: 7,
    companies: ['Infosys', 'TCS', 'Accenture'],
    type: 'Free'
  },
  {
    id: 'cert-py-2',
    category: 'Programming Languages',
    title: 'PCAP – Certified Associate in Python Programming',
    provider: 'Python Institute',
    cost: '$295',
    difficulty: 'Intermediate',
    renewal: 'Lifetime',
    skills: ['Python', 'OOP', 'Exceptions', 'Modules', 'File I/O'],
    officialLink: 'pythoninstitute.org',
    roi: 8,
    companies: ['Capgemini', 'Cognizant', 'Accenture'],
    type: 'Paid'
  },
  // Frontend
  {
    id: 'cert-fe-1',
    category: 'Frontend Development',
    title: 'Meta Front-End Developer Certificate',
    provider: 'Meta',
    cost: 'Free (Coursera audit) / $49 per month',
    difficulty: 'Beginner',
    renewal: 'Lifetime',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'UX Basics', 'Git'],
    officialLink: 'coursera.org',
    roi: 8,
    companies: ['Meta', 'TCS', 'Wipro', 'HCL'],
    type: 'Industry-Recognized'
  },
  // Backend
  {
    id: 'cert-be-1',
    category: 'Backend Development',
    title: 'Oracle Certified Professional: Java SE Developer',
    provider: 'Oracle',
    cost: '$245',
    difficulty: 'Advanced',
    renewal: 'Lifetime',
    skills: ['Java', 'Concurrency', 'Streams API', 'OOP', 'JDBC'],
    officialLink: 'oracle.com',
    roi: 9,
    companies: ['Amazon', 'Oracle', 'J.P. Morgan', 'TCS'],
    type: 'Industry-Recognized'
  },
  // Databases
  {
    id: 'cert-db-1',
    category: 'Databases',
    title: 'Oracle Database SQL Certified Associate',
    provider: 'Oracle',
    cost: '$245',
    difficulty: 'Intermediate',
    renewal: 'Lifetime',
    skills: ['SQL', 'Database Schema', 'Aggregation', 'Subqueries', 'Views'],
    officialLink: 'oracle.com',
    roi: 8,
    companies: ['Oracle', 'IBM', 'Infosys', 'Wipro'],
    type: 'Paid'
  },
  // Cloud
  {
    id: 'cert-cl-1',
    category: 'Cloud Computing',
    title: 'AWS Certified Solutions Architect – Associate',
    provider: 'Amazon Web Services (AWS)',
    cost: '$150',
    difficulty: 'Intermediate',
    renewal: '3 Years',
    skills: ['AWS S3', 'EC2', 'IAM', 'VPC', 'Serverless', 'Cloud Security'],
    officialLink: 'aws.amazon.com',
    roi: 10,
    companies: ['Amazon', 'Deloitte', 'Accenture', 'Capgemini', 'IBM'],
    type: 'Industry-Recognized'
  },
  {
    id: 'cert-cl-2',
    category: 'Cloud Computing',
    title: 'Google Cloud Associate Cloud Engineer',
    provider: 'Google Cloud (GCP)',
    cost: '$125',
    difficulty: 'Intermediate',
    renewal: '2 Years',
    skills: ['Google Compute Engine', 'GKE', 'IAM', 'Cloud Storage', 'Stackdriver'],
    officialLink: 'cloud.google.com',
    roi: 9,
    companies: ['Google', 'PwC', 'Cognizant', 'Accenture'],
    type: 'Industry-Recognized'
  },
  {
    id: 'cert-cl-3',
    category: 'Cloud Computing',
    title: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
    provider: 'Microsoft',
    cost: '$99',
    difficulty: 'Beginner',
    renewal: 'Lifetime',
    skills: ['Azure Cloud Services', 'SLA', 'Azure Security', 'Azure Subscriptions'],
    officialLink: 'learn.microsoft.com',
    roi: 8,
    companies: ['Microsoft', 'EY', 'TCS', 'Wipro'],
    type: 'Paid'
  },
  // DevOps
  {
    id: 'cert-do-1',
    category: 'DevOps',
    title: 'Certified Kubernetes Administrator (CKA)',
    provider: 'Cloud Native Computing Foundation (CNCF)',
    cost: '$399',
    difficulty: 'Advanced',
    renewal: '3 Years',
    skills: ['Kubernetes Cluster', 'Pods', 'Services', 'Helm', 'Troubleshooting'],
    officialLink: 'cncf.io',
    roi: 10,
    companies: ['Google', 'Red Hat', 'IBM', 'VMware', 'Cisco'],
    type: 'Industry-Recognized'
  },
  {
    id: 'cert-do-2',
    category: 'DevOps',
    title: 'HashiCorp Certified: Terraform Associate',
    provider: 'HashiCorp',
    cost: '$70',
    difficulty: 'Intermediate',
    renewal: '2 Years',
    skills: ['Terraform IaC', 'Terraform Modules', 'State Management', 'Providers'],
    officialLink: 'hashicorp.com',
    roi: 9,
    companies: ['HashiCorp', 'AWS', 'Deloitte', 'Accenture'],
    type: 'Paid'
  },
  // AI/ML
  {
    id: 'cert-ai-1',
    category: 'Artificial Intelligence',
    title: 'AWS Certified Machine Learning – Specialty',
    provider: 'Amazon Web Services (AWS)',
    cost: '$300',
    difficulty: 'Advanced',
    renewal: '3 Years',
    skills: ['SageMaker', 'Data Preprocessing', 'Model Training', 'Hyperparameters'],
    officialLink: 'aws.amazon.com',
    roi: 9,
    companies: ['Amazon', 'Deloitte', 'PwC'],
    type: 'Industry-Recognized'
  },
  // Cybersecurity
  {
    id: 'cert-sec-1',
    category: 'Cybersecurity',
    title: 'CompTIA Security+',
    provider: 'CompTIA',
    cost: '$392',
    difficulty: 'Beginner',
    renewal: '3 Years',
    skills: ['Network Security', 'Threat Analysis', 'Cryptography', 'Risk Management'],
    officialLink: 'comptia.org',
    roi: 9,
    companies: ['Deloitte', 'EY', 'Cisco', 'Northrop Grumman'],
    type: 'Industry-Recognized'
  },
  {
    id: 'cert-sec-2',
    category: 'Cybersecurity',
    title: 'Certified Ethical Hacker (CEH)',
    provider: 'EC-Council',
    cost: '$1199',
    difficulty: 'Advanced',
    renewal: '3 Years',
    skills: ['Penetration Testing', 'Vulnerability Scan', 'Footprinting', 'System Hacking'],
    officialLink: 'eccouncil.org',
    roi: 9,
    companies: ['IBM', 'Accenture', 'PwC', 'Capgemini'],
    type: 'Paid'
  },
  // Software Testing
  {
    id: 'cert-st-1',
    category: 'Software Testing',
    title: 'ISTQB Certified Tester Foundation Level (CTFL)',
    provider: 'ISTQB',
    cost: '$250',
    difficulty: 'Beginner',
    renewal: 'Lifetime',
    skills: ['Software Testing Fundamentals', 'Test Cases Design', 'Static Testing', 'Test Management'],
    officialLink: 'istqb.org',
    roi: 8,
    companies: ['TCS', 'Infosys', 'Capgemini', 'Wipro'],
    type: 'Industry-Recognized'
  }
];
