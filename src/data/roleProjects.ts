export interface RoleProject {
  id: string;
  role: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  techStack: string[];
  features: string[];
  outcomes: string[];
  estimatedHours: number;
  resumeValue: number;
}

export const roleProjects: RoleProject[] = [
  {
    "id": "AI_Agent_Developer-beginner",
    "role": "AI Agent Developer",
    "title": "AI Research Assistant Agent",
    "difficulty": "Beginner",
    "description": "Build an AI assistant capable of answering user queries by searching the internet, summarizing results, and citing sources. This introduces the fundamentals of AI agents, tool calling, prompt engineering, and external API integration.",
    "techStack": [],
    "features": [
      "Internet search using tools",
      "Multi-step reasoning",
      "Source citation",
      "Conversation history",
      "Simple Streamlit interface"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "AI_Agent_Developer-intermediate",
    "role": "AI Agent Developer",
    "title": "AI Customer Support Agent with RAG & Memory",
    "difficulty": "Intermediate",
    "description": "Build a production-style customer support agent capable of answering questions from company documentation using Retrieval-Augmented Generation (RAG), remembering previous conversations, and escalating difficult queries.",
    "techStack": [],
    "features": [
      "RAG pipeline",
      "Vector database",
      "Chat memory",
      "PDF knowledge base",
      "Tool calling"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "AI_Agent_Developer-advanced",
    "role": "AI Agent Developer",
    "title": "Multi-Agent Software Development Team",
    "difficulty": "Advanced",
    "description": "Develop a collaborative AI software team where multiple specialized agents (Project Manager, Researcher, Software Engineer, Code Reviewer, QA Engineer, and DevOps Engineer) coordinate to plan, generate, review, test, and deploy software autonomously.",
    "techStack": [],
    "features": [
      "Multiple collaborating AI agents",
      "Task planning",
      "Code generation",
      "Code review",
      "Automated testing"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "AI_Engineer-beginner",
    "role": "AI Engineer",
    "title": "Image Classification using CNN (CIFAR-10)",
    "difficulty": "Beginner",
    "description": "Build a Convolutional Neural Network (CNN) to classify images from the CIFAR-10 dataset into 10 categories. This project introduces the fundamentals of deep learning, computer vision, and model evaluation.",
    "techStack": [],
    "features": [
      "Data preprocessing and augmentation",
      "CNN model architecture",
      "Model training & validation",
      "Performance visualization",
      "Prediction on custom images"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "AI_Engineer-intermediate",
    "role": "AI Engineer",
    "title": "Customer Support Chatbot using RAG",
    "difficulty": "Intermediate",
    "description": "Develop an intelligent chatbot that answers user questions using company documents through Retrieval-Augmented Generation (RAG). This project demonstrates how modern enterprise AI assistants are built.",
    "techStack": [],
    "features": [
      "PDF document ingestion",
      "Vector database",
      "Semantic search",
      "RAG pipeline",
      "Conversational memory"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "AI_Engineer-advanced",
    "role": "AI Engineer",
    "title": "End-to-End Medical Image Diagnosis Platform",
    "difficulty": "Advanced",
    "description": "Build a production-grade AI platform that detects diseases from medical images, tracks experiments, serves predictions through APIs, and deploys the solution using cloud-native technologies.",
    "techStack": [],
    "features": [
      "Medical image preprocessing",
      "Deep learning model training",
      "Model explainability (Grad-CAM)",
      "REST API deployment",
      "Experiment tracking"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "AI_Solutions_Architect-beginner",
    "role": "AI Solutions Architect",
    "title": "Enterprise AI Knowledge Assistant",
    "difficulty": "Beginner",
    "description": "Build an AI assistant that answers questions from company documents using Retrieval-Augmented Generation (RAG). The focus is on designing an end-to-end AI solution with document ingestion, vector search, APIs, and a user-friendly interface.",
    "techStack": [],
    "features": [
      "PDF & document ingestion",
      "Vector database indexing",
      "Semantic search",
      "Conversational AI interface",
      "REST API backend"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "AI_Solutions_Architect-intermediate",
    "role": "AI Solutions Architect",
    "title": "Multi-Channel AI Customer Support Platform",
    "difficulty": "Intermediate",
    "description": "Design a scalable AI platform that serves customer queries across web, email, and messaging channels. The system includes workflow orchestration, session management, caching, monitoring, and cloud deployment.",
    "techStack": [],
    "features": [
      "Multi-channel chatbot",
      "Workflow orchestration",
      "Session memory",
      "Human handoff",
      "Analytics dashboard"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "AI_Solutions_Architect-advanced",
    "role": "AI Solutions Architect",
    "title": "Enterprise AI Copilot Platform",
    "difficulty": "Advanced",
    "description": "Architect and implement a production-grade Enterprise AI Copilot that integrates with business systems (CRM, ERP, HRMS, ticketing tools) using multiple AI agents. The platform includes secure authentication, observability, scalable infrastructure, and CI/CD for enterprise deployment.",
    "techStack": [],
    "features": [
      "Multi-agent orchestration",
      "Integration with enterprise systems",
      "Role-based access control (RBAC)",
      "API Gateway",
      "Event-driven architecture with Kafka"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Backend_Developer-beginner",
    "role": "Backend Developer",
    "title": "E-Commerce REST API",
    "difficulty": "Beginner",
    "description": "Build a complete RESTful backend for an e-commerce application with authentication, product management, shopping cart, and order processing. This project introduces API development, database design, and secure authentication.",
    "techStack": [],
    "features": [
      "User Authentication (JWT)",
      "Product CRUD APIs",
      "Shopping Cart Management",
      "Order Processing",
      "Role-Based Authorization (Admin/User)"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Backend_Developer-intermediate",
    "role": "Backend Developer",
    "title": "Food Delivery Backend (Swiggy/Zomato Clone)",
    "difficulty": "Intermediate",
    "description": "Develop a production-style backend for a food delivery platform supporting restaurants, customers, delivery partners, real-time order status, and payment integration.",
    "techStack": [],
    "features": [
      "Authentication & Authorization",
      "Restaurant Management",
      "Menu Management",
      "Cart & Checkout",
      "Payment Gateway Integration (Stripe/Razorpay)"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Backend_Developer-advanced",
    "role": "Backend Developer",
    "title": "Scalable Microservices-Based E-Commerce Platform",
    "difficulty": "Advanced",
    "description": "Build an enterprise-grade microservices architecture for an e-commerce platform. Separate services handle users, products, orders, payments, inventory, and notifications while communicating through event-driven messaging and deployed on Kubernetes.",
    "techStack": [],
    "features": [
      "Microservices Architecture",
      "API Gateway",
      "Event-Driven Communication (Kafka/RabbitMQ)",
      "GraphQL Gateway",
      "gRPC Service Communication"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "BI_Developer-beginner",
    "role": "BI Developer",
    "title": "Sales Performance Dashboard",
    "difficulty": "Beginner",
    "description": "Build an interactive dashboard that analyzes sales data across regions, products, and customer segments. This project introduces data cleaning, transformation, visualization, and KPI reporting using Power BI.",
    "techStack": [],
    "features": [
      "Sales KPI dashboard",
      "Regional and product analysis",
      "Interactive filters & slicers",
      "Time-series sales trends",
      "Profitability analysis"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "BI_Developer-intermediate",
    "role": "BI Developer",
    "title": "Retail Business Intelligence Data Warehouse",
    "difficulty": "Intermediate",
    "description": "Design and implement a retail data warehouse using a star schema. Build ETL pipelines to load transactional data and create executive dashboards for sales, inventory, and customer analytics.",
    "techStack": [],
    "features": [
      "Star schema data model",
      "ETL pipeline using SSIS",
      "Fact and dimension tables",
      "Executive Power BI dashboard",
      "Sales forecasting visuals"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "BI_Developer-advanced",
    "role": "BI Developer",
    "title": "Enterprise Business Intelligence & Analytics Platform",
    "difficulty": "Advanced",
    "description": "Build an enterprise-scale BI platform that ingests data from multiple sources, performs automated ETL, creates a centralized data warehouse, and delivers executive dashboards with real-time analytics and governance.",
    "techStack": [],
    "features": [
      "Multi-source data ingestion",
      "Automated ETL pipelines",
      "Enterprise data warehouse",
      "Real-time Power BI dashboards",
      "Data governance & security"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Blockchain_Developer-beginner",
    "role": "Blockchain Developer",
    "title": "Decentralized Voting DApp",
    "difficulty": "Beginner",
    "description": "Build a decentralized voting application where users connect their wallets, cast votes, and view election results stored on the Ethereum blockchain. This project introduces smart contracts, wallet integration, and blockchain transactions.",
    "techStack": [],
    "features": [
      "MetaMask wallet connection",
      "Smart contract for voting",
      "One vote per wallet",
      "Live election results",
      "Deploy on Sepolia Testnet"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Blockchain_Developer-intermediate",
    "role": "Blockchain Developer",
    "title": "NFT Marketplace DApp",
    "difficulty": "Intermediate",
    "description": "Develop a decentralized NFT marketplace where users can mint, list, buy, and sell NFTs. The application stores metadata on IPFS and uses secure OpenZeppelin smart contracts deployed on the Polygon network.",
    "techStack": [],
    "features": [
      "NFT minting",
      "IPFS metadata storage",
      "NFT marketplace",
      "Buy & sell NFTs",
      "Wallet authentication"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Blockchain_Developer-advanced",
    "role": "Blockchain Developer",
    "title": "DeFi Lending & Borrowing Protocol",
    "difficulty": "Advanced",
    "description": "Build a decentralized finance (DeFi) protocol where users can deposit crypto assets, earn interest, borrow against collateral, and manage loans. Integrate decentralized price oracles, indexing, and secure smart contract patterns for a production-grade Web3 application.",
    "techStack": [],
    "features": [
      "Lending & borrowing pools",
      "Collateral management",
      "Interest rate calculation",
      "Liquidation mechanism",
      "Chainlink price oracle integration"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Business_Analyst-beginner",
    "role": "Business Analyst",
    "title": "Retail Sales Analysis Dashboard",
    "difficulty": "Beginner",
    "description": "Analyze a retail company's sales data to identify trends, customer behavior, and product performance. Build an interactive dashboard that helps business stakeholders make informed decisions.",
    "techStack": [],
    "features": [
      "Sales KPI Dashboard",
      "Customer Segmentation",
      "Product Performance Analysis",
      "Monthly Sales Trends",
      "Interactive Filters & Slicers"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Business_Analyst-intermediate",
    "role": "Business Analyst",
    "title": "Banking Loan Approval Business Analysis",
    "difficulty": "Intermediate",
    "description": "Analyze a bank's loan approval process to identify bottlenecks and recommend improvements. Create business process diagrams, requirement documents, dashboards, and data-driven recommendations.",
    "techStack": [],
    "features": [
      "Business Process Mapping (AS-IS & TO-BE)",
      "Loan Approval Dashboard",
      "BRD (Business Requirements Document)",
      "User Stories & Acceptance Criteria",
      "SQL Data Analysis"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Business_Analyst-advanced",
    "role": "Business Analyst",
    "title": "Enterprise Digital Transformation Business Analysis",
    "difficulty": "Advanced",
    "description": "Lead the business analysis for a large-scale digital transformation initiative. Analyze enterprise workflows, gather requirements, model business processes, define KPIs, create executive dashboards, and produce comprehensive project documentation for Agile delivery.",
    "techStack": [],
    "features": [
      "Enterprise Process Analysis",
      "Stakeholder Requirement Gathering",
      "BRD, FRD & SRS Documentation",
      "BPMN Workflow Modeling",
      "KPI Dashboard (Power BI/Tableau)"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Cloud_Architect-beginner",
    "role": "Cloud Architect",
    "title": "Cloud-Native Web Application Deployment",
    "difficulty": "Beginner",
    "description": "Deploy a full-stack web application on AWS using industry-standard cloud services. Configure networking, storage, databases, security groups, and CI/CD while following cloud best practices.",
    "techStack": [],
    "features": [
      "Deploy application on EC2",
      "Configure VPC & Security Groups",
      "Store static assets in S3",
      "Connect to RDS database",
      "Dockerize the application"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Cloud_Architect-intermediate",
    "role": "Cloud Architect",
    "title": "Kubernetes-Based Microservices Platform",
    "difficulty": "Intermediate",
    "description": "Deploy a containerized microservices application on a managed Kubernetes cluster. Use Infrastructure as Code (Terraform), Helm charts, ingress controllers, and observability tools to manage a production-like environment.",
    "techStack": [],
    "features": [
      "Kubernetes cluster deployment",
      "Dockerized microservices",
      "Helm package management",
      "Terraform infrastructure",
      "Ingress controller setup"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Cloud_Architect-advanced",
    "role": "Cloud Architect",
    "title": "Enterprise Multi-Cloud Infrastructure Platform",
    "difficulty": "Advanced",
    "description": "Design and deploy a highly available, secure, and resilient multi-cloud architecture spanning AWS, Azure, and GCP. Automate infrastructure provisioning, implement disaster recovery, secure secrets management, and deploy workloads across multiple cloud providers.",
    "techStack": [],
    "features": [
      "Multi-cloud infrastructure",
      "Infrastructure as Code (Terraform)",
      "Kubernetes across clouds",
      "Disaster recovery strategy",
      "CI/CD pipeline"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Cloud_Engineer-beginner",
    "role": "Cloud Engineer",
    "title": "Cloud-Based Three-Tier Web Application Deployment",
    "difficulty": "Beginner",
    "description": "Deploy a three-tier web application (frontend, backend, database) on AWS using core cloud services. Learn networking, storage, security, and deployment automation while following cloud best practices.",
    "techStack": [],
    "features": [
      "Deploy frontend & backend on EC2",
      "Configure Virtual Private Cloud (VPC)",
      "Store static assets in S3",
      "Connect application with RDS",
      "Configure IAM roles & security groups"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Cloud_Engineer-intermediate",
    "role": "Cloud Engineer",
    "title": "Kubernetes CI/CD Deployment Platform",
    "difficulty": "Intermediate",
    "description": "Containerize a microservices application and deploy it on a managed Kubernetes cluster with automated CI/CD, monitoring, and Infrastructure as Code.",
    "techStack": [],
    "features": [
      "Dockerize microservices",
      "Deploy on Kubernetes",
      "Infrastructure provisioning with Terraform",
      "Helm chart deployment",
      "GitHub Actions CI/CD"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Cloud_Engineer-advanced",
    "role": "Cloud Engineer",
    "title": "Production-Grade DevOps & Cloud Automation Platform",
    "difficulty": "Advanced",
    "description": "Build an enterprise-grade cloud automation platform that provisions infrastructure, deploys applications using GitOps, monitors workloads, manages secrets securely, and automates operations across cloud environments.",
    "techStack": [],
    "features": [
      "Infrastructure provisioning with Terraform",
      "Kubernetes cluster management",
      "GitOps deployment with ArgoCD",
      "CI/CD using Jenkins & GitHub Actions",
      "Secret management using Vault"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Cloud_Security_Engineer-beginner",
    "role": "Cloud Security Engineer",
    "title": "Secure AWS Web Application Infrastructure",
    "difficulty": "Beginner",
    "description": "Deploy and secure a web application on AWS by implementing IAM policies, network security, logging, and threat detection. Learn how to protect cloud workloads using AWS-native security services and security best practices.",
    "techStack": [],
    "features": [
      "Secure VPC architecture",
      "IAM users, roles & policies",
      "AWS WAF configuration",
      "Security Groups & NACLs",
      "CloudTrail logging"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Cloud_Security_Engineer-intermediate",
    "role": "Cloud Security Engineer",
    "title": "Cloud Security Monitoring & SIEM Platform",
    "difficulty": "Intermediate",
    "description": "Build a cloud security monitoring platform that collects security events, detects threats, automates incident response, and visualizes alerts through a SIEM dashboard. Automate security controls using Infrastructure as Code and serverless functions.",
    "techStack": [],
    "features": [
      "Centralized security logging",
      "SIEM dashboard",
      "Automated threat detection",
      "Security Hub integration",
      "Serverless incident response"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Cloud_Security_Engineer-advanced",
    "role": "Cloud Security Engineer",
    "title": "Enterprise Zero Trust Multi-Cloud Security Platform",
    "difficulty": "Advanced",
    "description": "Design and implement a production-grade Zero Trust security architecture spanning AWS, Azure, and GCP. Secure Kubernetes workloads, automate compliance scanning, manage secrets, integrate SIEM/SOAR, and continuously monitor threats across a multi-cloud environment.",
    "techStack": [],
    "features": [
      "Zero Trust architecture",
      "Multi-cloud IAM strategy",
      "Kubernetes runtime security",
      "Secrets management with Vault",
      "Container image vulnerability scanning (Trivy)"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Computer_Vision_Engineer-beginner",
    "role": "Computer Vision Engineer",
    "title": "Real-Time Object Detection System",
    "difficulty": "Beginner",
    "description": "Build a real-time object detection application that identifies and classifies objects from webcam or video input using the YOLOv8 deep learning model. This project introduces computer vision fundamentals, object detection, and model inference.",
    "techStack": [],
    "features": [
      "Real-time webcam detection",
      "Image & video inference",
      "Bounding box visualization",
      "Confidence score display",
      "Custom object detection"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Computer_Vision_Engineer-intermediate",
    "role": "Computer Vision Engineer",
    "title": "Intelligent Traffic Monitoring & Vehicle Analytics",
    "difficulty": "Intermediate",
    "description": "Develop an AI-powered traffic monitoring system that detects, tracks, and counts vehicles in real time. Generate traffic analytics, estimate congestion, and provide insights for smart city applications.",
    "techStack": [],
    "features": [
      "Vehicle detection",
      "Multi-object tracking (DeepSORT)",
      "Vehicle counting",
      "Speed estimation",
      "Traffic density analysis"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Computer_Vision_Engineer-advanced",
    "role": "Computer Vision Engineer",
    "title": "AI-Powered Medical Image Diagnosis Platform",
    "difficulty": "Advanced",
    "description": "Build a production-grade medical imaging platform that detects diseases from X-rays, CT scans, or MRI images. Include explainable AI (Grad-CAM), experiment tracking, API deployment, and cloud hosting for an end-to-end healthcare AI solution.",
    "techStack": [],
    "features": [
      "Medical image preprocessing",
      "Disease classification",
      "Image segmentation",
      "Explainable AI (Grad-CAM)",
      "REST API deployment"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Cybersecurity_Analyst-beginner",
    "role": "Cybersecurity Analyst",
    "title": "Security Information & Event Management (SIEM) Home Lab",
    "difficulty": "Beginner",
    "description": "Build a personal SOC by collecting logs from Windows and Linux virtual machines into Microsoft Sentinel. Create detection rules, investigate incidents, and visualize security events through dashboards.",
    "techStack": [],
    "features": [
      "Windows & Linux log collection",
      "Microsoft Sentinel workspace",
      "Sysmon event monitoring",
      "KQL threat hunting queries",
      "Incident creation & investigation"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Cybersecurity_Analyst-intermediate",
    "role": "Cybersecurity Analyst",
    "title": "Enterprise Vulnerability Assessment & Threat Detection Platform",
    "difficulty": "Intermediate",
    "description": "Build an enterprise security monitoring platform that collects logs, detects intrusions, performs vulnerability scans, and provides centralized dashboards for threat analysis.",
    "techStack": [],
    "features": [
      "Wazuh SIEM deployment",
      "Intrusion Detection with Suricata",
      "Network monitoring using Zeek",
      "Vulnerability scanning",
      "Security dashboards"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Cybersecurity_Analyst-advanced",
    "role": "Cybersecurity Analyst",
    "title": "Enterprise SOC Automation & Incident Response Platform",
    "difficulty": "Advanced",
    "description": "Build a production-style Security Operations Center (SOC) that automates threat detection, enriches alerts with threat intelligence, orchestrates incident response, and maps detections to the MITRE ATT&CK framework.",
    "techStack": [],
    "features": [
      "Automated incident response (SOAR)",
      "Threat intelligence integration (MISP)",
      "Sigma rule-based detections",
      "MITRE ATT&CK mapping",
      "Alert enrichment"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Cybersecurity_Engineer-beginner",
    "role": "Cybersecurity Engineer",
    "title": "Secure AWS Infrastructure & Compliance Lab",
    "difficulty": "Beginner",
    "description": "Build and secure a complete AWS environment by implementing Identity & Access Management (IAM), network security, audit logging, compliance monitoring, and threat detection. This project introduces the AWS security services used by security teams in production.",
    "techStack": [],
    "features": [
      "Secure VPC Architecture",
      "IAM Users, Groups & Roles",
      "Multi-Factor Authentication (MFA)",
      "CloudTrail Logging",
      "AWS Config Compliance Rules"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Cybersecurity_Engineer-intermediate",
    "role": "Cybersecurity Engineer",
    "title": "DevSecOps Pipeline with Container Security",
    "difficulty": "Intermediate",
    "description": "Build a complete DevSecOps pipeline that automatically scans source code, container images, and Kubernetes workloads for vulnerabilities before deployment. Secure secrets, monitor runtime threats, and automate security throughout the software delivery lifecycle.",
    "techStack": [],
    "features": [
      "Secure CI/CD Pipeline",
      "Container Vulnerability Scanning",
      "Kubernetes Runtime Protection",
      "Secrets Management",
      "Infrastructure as Code"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Cybersecurity_Engineer-advanced",
    "role": "Cybersecurity Engineer",
    "title": "Enterprise Zero Trust Multi-Cloud Security Platform",
    "difficulty": "Advanced",
    "description": "Architect and deploy a production-grade Zero Trust security platform across AWS, Azure, and GCP. Implement centralized identity management, cloud security posture management (CSPM), Kubernetes security, SIEM integration, compliance automation, and continuous threat detection.",
    "techStack": [],
    "features": [
      "Zero Trust Architecture",
      "Multi-Cloud IAM Strategy",
      "Cloud Security Posture Management (CSPM)",
      "Kubernetes Security",
      "DevSecOps Automation"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Database_Administrator-beginner",
    "role": "Database Administrator",
    "title": "Database Administration & Performance Lab",
    "difficulty": "Beginner",
    "description": "Set up a relational database server from scratch, create schemas, users, roles, indexes, and optimize query performance. Learn essential DBA responsibilities including backups, monitoring, and security.",
    "techStack": [],
    "features": [
      "Database installation & configuration",
      "User & role management",
      "Schema and table design",
      "Index optimization",
      "Query performance analysis"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Database_Administrator-intermediate",
    "role": "Database Administrator",
    "title": "High Availability Database Cluster",
    "difficulty": "Intermediate",
    "description": "Build a highly available PostgreSQL cluster with replication, automatic failover, connection pooling, monitoring, and disaster recovery capabilities. This project simulates a production database environment.",
    "techStack": [],
    "features": [
      "Primary-Replica replication",
      "Automatic failover",
      "Connection pooling",
      "Backup automation",
      "Performance monitoring"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Database_Administrator-advanced",
    "role": "Database Administrator",
    "title": "Enterprise Multi-Database Administration Platform",
    "difficulty": "Advanced",
    "description": "Build an enterprise-grade database administration platform that manages multiple database technologies across on-premises and cloud environments. Automate provisioning, monitoring, backups, security audits, and performance optimization using Infrastructure as Code.",
    "techStack": [],
    "features": [
      "Multi-database administration",
      "Automated provisioning",
      "Backup & disaster recovery",
      "Performance tuning",
      "Database security auditing"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Data_Analyst-beginner",
    "role": "Data Analyst",
    "title": "Retail Sales Performance Dashboard",
    "difficulty": "Beginner",
    "description": "Analyze retail sales data to identify trends in revenue, profit, customer behavior, and product performance. Build an interactive Power BI dashboard that enables business stakeholders to monitor KPIs and make informed decisions.",
    "techStack": [],
    "features": [
      "Sales KPI Dashboard",
      "Monthly & Yearly Sales Trends",
      "Customer Segmentation",
      "Product Performance Analysis",
      "Regional Sales Analysis"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Data_Analyst-intermediate",
    "role": "Data Analyst",
    "title": "HR Analytics & Employee Attrition Analysis",
    "difficulty": "Intermediate",
    "description": "Analyze employee data to identify factors contributing to employee attrition. Perform exploratory data analysis (EDA), build interactive dashboards, and provide actionable recommendations for HR teams.",
    "techStack": [],
    "features": [
      "Data Cleaning & Transformation",
      "Exploratory Data Analysis (EDA)",
      "Attrition Trend Analysis",
      "Employee Performance Dashboard",
      "Department-wise Insights"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Data_Analyst-advanced",
    "role": "Data Analyst",
    "title": "Enterprise Business Intelligence & Customer Analytics Platform",
    "difficulty": "Advanced",
    "description": "Build an enterprise-scale analytics platform that ingests data from multiple sources, performs automated ETL, creates a centralized data warehouse, and delivers executive dashboards for customer behavior, sales forecasting, and business performance.",
    "techStack": [],
    "features": [
      "Automated ETL Pipelines",
      "Customer Segmentation",
      "Sales Forecasting Dashboard",
      "Executive KPI Dashboard",
      "Data Warehouse Integration"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Data_Engineer-beginner",
    "role": "Data Engineer",
    "title": "End-to-End ETL Pipeline for Sales Analytics",
    "difficulty": "Beginner",
    "description": "Build an automated ETL (Extract, Transform, Load) pipeline that extracts sales data from CSV files, transforms it using Python, and loads it into a PostgreSQL database. Schedule and monitor the pipeline with Apache Airflow.",
    "techStack": [],
    "features": [
      "Data extraction from CSV/API",
      "Data cleaning & transformation",
      "PostgreSQL data loading",
      "Airflow DAG scheduling",
      "Data validation"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Data_Engineer-intermediate",
    "role": "Data Engineer",
    "title": "Real-Time Data Streaming Pipeline",
    "difficulty": "Intermediate",
    "description": "Develop a real-time data pipeline that streams events through Kafka, processes them using Spark Structured Streaming, transforms data with dbt, and stores analytics-ready data in PostgreSQL.",
    "techStack": [],
    "features": [
      "Kafka event streaming",
      "Real-time Spark processing",
      "ETL orchestration with Airflow",
      "Data transformation using dbt",
      "Data quality validation"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Data_Engineer-advanced",
    "role": "Data Engineer",
    "title": "Enterprise Lakehouse Data Platform",
    "difficulty": "Advanced",
    "description": "Build a modern enterprise Lakehouse platform that ingests batch and streaming data, automates ETL workflows, manages scalable storage, and provides analytics-ready datasets for BI and machine learning teams.",
    "techStack": [],
    "features": [
      "Batch & streaming ingestion",
      "Lakehouse architecture (Delta Lake/Iceberg)",
      "Automated ETL orchestration",
      "Data quality testing",
      "Incremental processing"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Data_Scientist-beginner",
    "role": "Data Scientist",
    "title": "House Price Prediction & Exploratory Data Analysis",
    "difficulty": "Beginner",
    "description": "Analyze a real-world housing dataset to identify factors affecting property prices. Perform exploratory data analysis (EDA), engineer features, train regression models, and evaluate their performance.",
    "techStack": [],
    "features": [
      "Data cleaning & preprocessing",
      "Exploratory Data Analysis (EDA)",
      "Feature engineering",
      "Regression model training",
      "Model evaluation"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Data_Scientist-intermediate",
    "role": "Data Scientist",
    "title": "Customer Churn Prediction System",
    "difficulty": "Intermediate",
    "description": "Build a machine learning system that predicts customer churn using historical customer data. Explain model predictions using SHAP and deploy the model as a REST API with an interactive dashboard.",
    "techStack": [],
    "features": [
      "Data preprocessing",
      "Feature selection",
      "Churn prediction model",
      "Hyperparameter tuning",
      "Explainable AI using SHAP"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Data_Scientist-advanced",
    "role": "Data Scientist",
    "title": "End-to-End MLOps Platform for Predictive Analytics",
    "difficulty": "Advanced",
    "description": "Develop a production-ready machine learning platform that automates data ingestion, model training, experiment tracking, deployment, monitoring, and retraining. This project demonstrates the complete machine learning lifecycle using MLOps best practices.",
    "techStack": [],
    "features": [
      "Automated data pipeline",
      "Experiment tracking with MLflow",
      "Model versioning with DVC",
      "REST API deployment",
      "CI/CD pipeline"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "DevOps_Engineer-beginner",
    "role": "DevOps Engineer",
    "title": "Automated CI/CD Pipeline for a Web Application",
    "difficulty": "Beginner",
    "description": "Build a complete CI/CD pipeline that automatically builds, tests, Dockerizes, and deploys a web application to a cloud virtual machine whenever code is pushed to GitHub. This project introduces the fundamentals of DevOps automation.",
    "techStack": [],
    "features": [
      "Git-based version control",
      "Automated build pipeline",
      "Unit test automation",
      "Docker image creation",
      "Automatic deployment to EC2"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "DevSecOps_Engineer-beginner",
    "role": "DevSecOps Engineer",
    "title": "Secure CI/CD Pipeline with Automated Security Scanning",
    "difficulty": "Beginner",
    "description": "Build a secure CI/CD pipeline that automatically scans source code, dependencies, and Docker images for vulnerabilities before deployment. This project introduces DevSecOps principles by embedding security into the development workflow.",
    "techStack": [],
    "features": [
      "GitHub Actions CI/CD pipeline",
      "Static Application Security Testing (SAST)",
      "Dependency vulnerability scanning",
      "Docker image scanning with Trivy",
      "Automated security reports"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "DevSecOps_Engineer-intermediate",
    "role": "DevSecOps Engineer",
    "title": "Kubernetes DevSecOps Pipeline with Runtime Security",
    "difficulty": "Intermediate",
    "description": "Build a secure Kubernetes deployment pipeline using GitOps principles. Implement container scanning, runtime threat detection, secrets management, and Infrastructure as Code to secure cloud-native applications.",
    "techStack": [],
    "features": [
      "Infrastructure as Code with Terraform",
      "Kubernetes deployment",
      "GitOps with Argo CD",
      "Secrets management using Vault",
      "Runtime threat detection using Falco"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "DevSecOps_Engineer-advanced",
    "role": "DevSecOps Engineer",
    "title": "Enterprise Zero Trust DevSecOps Platform",
    "difficulty": "Advanced",
    "description": "Design and implement an enterprise-grade DevSecOps platform that integrates Zero Trust principles, policy-as-code, Infrastructure as Code security, container security, cloud security posture management (CSPM), and continuous compliance across multi-cloud environments.",
    "techStack": [],
    "features": [
      "Zero Trust CI/CD pipeline",
      "Policy-as-Code (OPA Gatekeeper)",
      "Infrastructure as Code scanning (Checkov)",
      "Cloud Security Posture Management (CSPM)",
      "Kubernetes admission control"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "DotNet_Developer-beginner",
    "role": "DotNet Developer",
    "title": "Employee Management System Web API",
    "difficulty": "Beginner",
    "description": "Build a RESTful Employee Management System that supports employee CRUD operations, authentication, and role-based authorization. This project introduces modern ASP.NET Core development, Entity Framework Core, and API documentation.",
    "techStack": [],
    "features": [
      "Employee CRUD APIs",
      "JWT Authentication",
      "Role-Based Authorization",
      "Entity Framework Core",
      "SQL Server Integration"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "DotNet_Developer-intermediate",
    "role": "DotNet Developer",
    "title": "E-Commerce Management System (ASP.NET Core MVC)",
    "difficulty": "Intermediate",
    "description": "Develop a full-stack e-commerce management system with product catalog, shopping cart, order processing, authentication, and an admin dashboard. Deploy the application to Azure for a production-like experience.",
    "techStack": [],
    "features": [
      "User Registration & Login",
      "Product Management",
      "Shopping Cart",
      "Order Management",
      "Payment Integration (Stripe)"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "DotNet_Developer-advanced",
    "role": "DotNet Developer",
    "title": "Enterprise Microservices ERP Platform",
    "difficulty": "Advanced",
    "description": "Build a production-grade ERP platform using a microservices architecture. Separate services manage users, inventory, orders, billing, and notifications while communicating through asynchronous messaging. Deploy the platform on Azure Kubernetes Service with CI/CD and centralized monitoring.",
    "techStack": [],
    "features": [
      "Microservices Architecture",
      "API Gateway",
      "JWT Authentication & Identity",
      "Event-Driven Communication",
      "Redis Caching"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Ethical_Hacker-beginner",
    "role": "Ethical Hacker",
    "title": "Web Application Penetration Testing Lab (OWASP Juice Shop)",
    "difficulty": "Beginner",
    "description": "Set up a vulnerable web application and perform a structured penetration test by discovering, exploiting, and documenting common web vulnerabilities based on the OWASP Top 10.",
    "techStack": [],
    "features": [
      "Network reconnaissance with Nmap",
      "Web application enumeration",
      "SQL Injection testing",
      "Cross-Site Scripting (XSS) testing",
      "Authentication bypass testing"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Ethical_Hacker-intermediate",
    "role": "Ethical Hacker",
    "title": "Active Directory Penetration Testing Lab",
    "difficulty": "Intermediate",
    "description": "Build an enterprise-style Active Directory lab and perform an authorized internal penetration test. Enumerate users, identify privilege escalation paths, demonstrate common attack techniques, and document mitigation strategies.",
    "techStack": [],
    "features": [
      "Active Directory enumeration",
      "Network reconnaissance",
      "Privilege escalation analysis",
      "Lateral movement simulation",
      "Kerberos attack demonstrations"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Ethical_Hacker-advanced",
    "role": "Ethical Hacker",
    "title": "Enterprise Red Team & Purple Team Assessment Lab",
    "difficulty": "Advanced",
    "description": "Design a complete enterprise lab to emulate realistic attack scenarios in an authorized environment while validating defensive controls. Map activities to the MITRE ATT&CK framework, evaluate detections, and produce executive and technical security reports.",
    "techStack": [],
    "features": [
      "Threat emulation in a lab environment",
      "Detection validation",
      "MITRE ATT&CK mapping",
      "SIEM log analysis",
      "Incident timeline creation"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Frontend_Developer-beginner",
    "role": "Frontend Developer",
    "title": "Responsive E-Commerce Storefront",
    "difficulty": "Beginner",
    "description": "Build a modern, responsive e-commerce storefront that consumes a public product API. The project introduces responsive design, API integration, component-based UI, and frontend best practices.",
    "techStack": [],
    "features": [
      "Responsive homepage",
      "Product listing page",
      "Product details page",
      "Search & category filtering",
      "Shopping cart (Local Storage)"
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Frontend_Developer-intermediate",
    "role": "Frontend Developer",
    "title": "Full-Stack Project Management Dashboard",
    "difficulty": "Intermediate",
    "description": "Develop a modern project management dashboard similar to Trello or Jira. Implement authentication, task management, analytics, drag-and-drop functionality, and responsive layouts using React and TypeScript.",
    "techStack": [],
    "features": [
      "User authentication",
      "Kanban board",
      "Drag-and-drop tasks",
      "Team collaboration",
      "Dashboard analytics"
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Frontend_Developer-advanced",
    "role": "Frontend Developer",
    "title": "Enterprise SaaS Analytics Platform",
    "difficulty": "Advanced",
    "description": "Build a production-grade SaaS analytics platform featuring authentication, role-based dashboards, real-time analytics, advanced charts, responsive layouts, and modern UI/UX. Focus on scalability, accessibility, and performance optimization.",
    "techStack": [],
    "features": [
      "Secure authentication",
      "Role-Based Access Control (RBAC)",
      "Real-time analytics dashboard",
      "Interactive charts & reports",
      "Data tables with filtering"
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Full_Stack_Developer-beginner",
    "role": "Full Stack Developer",
    "title": "Collaborative Task Management Kanban Board",
    "difficulty": "Beginner",
    "description": "A fully functional, responsive Kanban board that allows users to create tasks, organize them across columns, and manage simple workflows. It exposes the core mechanics of full-stack engineering, including multi-tier database relationships, input type safety, and direct state synchronization between server components and client states.",
    "techStack": [],
    "features": [
      "Relational database design mapping `User` to `Board`, `Column`, and `Task` items via Prisma.",
      "Server-side form handling and request payload sanitation using Zod validation.",
      "Live status transitions leveraging optimistic client updates before database confirmations clear."
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Full_Stack_Developer-intermediate",
    "role": "Full Stack Developer",
    "title": "Modular SaaS B2B E-Commerce & Inventory Panel",
    "difficulty": "Intermediate",
    "description": "A robust, multi-tenant commercial store platform coupling a public client catalog with an isolated business administration dashboard. This layout addresses crucial intermediate concepts including session security management, distributed cache acceleration, transaction management, and external payment webhooks.",
    "techStack": [],
    "features": [
      "Stateful cookie-based authentication layers separating user credentials from business profiles.",
      "Stripe transaction webhooks to dynamically update customer database records upon receipt.",
      "Read optimization pipelines utilizing Redis to cache catalog metadata for high-frequency queries."
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Full_Stack_Developer-advanced",
    "role": "Full Stack Developer",
    "title": "Real-Time Collaborative Document Workspace & Analytics Hub",
    "difficulty": "Advanced",
    "description": "An enterprise-grade high-frequency platform supporting concurrent live editing (similar to Google Docs) across many active sessions. It targets advanced system concerns by using distributed messaging brokers to route typing modifications, real-time web sockets for client sync, and columnar analytics engines to parse high-velocity operation logs.",
    "techStack": [],
    "features": [
      "Bidirectional operational synchronizations driven by raw WebSocket connection layers.",
      "High-volume messaging pipelines passing change records through partitioned Kafka brokers.",
      "Real-time metrics streaming parsing millions of system interactions inside a ClickHouse analytics database."
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Generative_AI_Engineer-beginner",
    "role": "Generative AI Engineer",
    "title": "Concurrent Web Scraper and Log Parser",
    "difficulty": "Beginner",
    "description": "A command-line utility that concurrently scrapes multiple web pages or processes large log files, extracts specific patterns (like emails or status codes), and outputs data into structured formats. This project introduces Go’s primary differentiator: idiomatic concurrency model using goroutines and channels.",
    "techStack": [],
    "features": [
      "Dynamic worker pool implementation using `sync.WaitGroup` to bound concurrent requests.",
      "Thread-safe data communication using channels to pipe extracted metrics to a single writer.",
      "Structural rate-limiting to gracefully scrape target domains without triggering IP blocks."
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Generative_AI_Engineer-intermediate",
    "role": "Generative AI Engineer",
    "title": "Distributed Key-Value Store with Custom TCP Protocol",
    "difficulty": "Intermediate",
    "description": "A lightweight, high-performance in-memory caching system (similar to a mini-Redis) that accepts connection streams over custom raw TCP. It challenges developers to step away from traditional HTTP REST frameworks to manage raw byte streams, text protocol parsing, and read/write mutexes.",
    "techStack": [],
    "features": [
      "Custom network serialization/deserialization interface using standard Go binary encoding (`encoding/gob`).",
      "Thread-safe data mutations using read/write mutex locks (`sync.RWMutex`) to handle thousands of operations per second.",
      "Connection lifecycle monitoring and timeouts managed explicitly via Go’s native `context` package."
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Generative_AI_Engineer-advanced",
    "role": "Generative AI Engineer",
    "title": "Cloud-Native Event Streaming Engine & gRPC Proxy",
    "difficulty": "Advanced",
    "description": "A highly scalable microservice infrastructure that acts as a low-latency gateway, translating incoming gRPC requests from client systems into real-time transactional event payloads. The service handles high-throughput message publishing, traces transactions distributedly, and exports performance telemetry metrics.",
    "techStack": [],
    "features": [
      "Strictly defined gRPC service interfaces using Protocol Buffers for fast data transport.",
      "Asynchronous message orchestration with Kafka using pool-managed, non-blocking producer clients.",
      "Comprehensive system monitoring setups using Prometheus metrics and OpenTelemetry trace contexts across nodes."
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Golang_Developer-beginner",
    "role": "Golang Developer",
    "title": "Concurrent Web Scraper and Log Parser",
    "difficulty": "Beginner",
    "description": "A command-line utility that concurrently scrapes multiple web pages or processes large log files, extracts specific patterns (like emails or status codes), and outputs data into structured formats. This project introduces Go’s primary differentiator: idiomatic concurrency model using goroutines and channels.",
    "techStack": [],
    "features": [
      "Dynamic worker pool implementation using `sync.WaitGroup` to bound concurrent requests.",
      "Thread-safe data communication using channels to pipe extracted metrics to a single writer.",
      "Structural rate-limiting to gracefully scrape target domains without triggering IP blocks."
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Golang_Developer-intermediate",
    "role": "Golang Developer",
    "title": "Distributed Key-Value Store with Custom TCP Protocol",
    "difficulty": "Intermediate",
    "description": "A lightweight, high-performance in-memory caching system (similar to a mini-Redis) that accepts connection streams over custom raw TCP. It challenges developers to step away from traditional HTTP REST frameworks to manage raw byte streams, text protocol parsing, and read/write mutexes.",
    "techStack": [],
    "features": [
      "Custom network serialization/deserialization interface using standard Go binary encoding (`encoding/gob`).",
      "Thread-safe data mutations using read/write mutex locks (`sync.RWMutex`) to handle thousands of operations per second.",
      "Connection lifecycle monitoring and timeouts managed explicitly via Go’s native `context` package."
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Golang_Developer-advanced",
    "role": "Golang Developer",
    "title": "Cloud-Native Event Streaming Engine & gRPC Proxy",
    "difficulty": "Advanced",
    "description": "A highly scalable microservice infrastructure that acts as a low-latency gateway, translating incoming gRPC requests from client systems into real-time transactional event payloads. The service handles high-throughput message publishing, traces transactions distributedly, and exports performance telemetry metrics.",
    "techStack": [],
    "features": [
      "Strictly defined gRPC service interfaces using Protocol Buffers for fast data transport.",
      "Asynchronous message orchestration with Kafka using pool-managed, non-blocking producer clients.",
      "Comprehensive system monitoring setups using Prometheus metrics and OpenTelemetry trace contexts across nodes."
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "IoT_Embedded_Systems_Engineer-beginner",
    "role": "IoT Embedded Systems Engineer",
    "title": "Smart Environmental Monitor & Telemetry Node",
    "difficulty": "Beginner",
    "description": "A foundational edge-computing node that reads sensor data, structures it into JSON payloads, and handles asynchronous network transmissions over MQTT. This project simulates real-world telemetry setups used in modern industrial automation and smart-grid tracking.",
    "techStack": [],
    "features": [
      "Non-blocking sensor sampling loops using FreeRTOS software timers.",
      "MQTT keep-alive handshakes and automated network reconnection layers.",
      "Low-power deep sleep cycles that safely preserve hardware states between data transmissions."
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "IoT_Embedded_Systems_Engineer-intermediate",
    "role": "IoT Embedded Systems Engineer",
    "title": "RTOS-Driven Over-the-Air (OTA) Fleet Logger",
    "difficulty": "Intermediate",
    "description": "A high-reliability firmware appliance that manages concurrent tasks—such as logging diagnostic data to physical SPI flash storage—while listening for remote OTA binary payloads. It implements a dual-partition safety scheme to swap running code banks securely.",
    "techStack": [],
    "features": [
      "Mutex-guarded tasks for thread-safe access to shared SPI/I2C sensor buses.",
      "Dual-bank flash partitioning to support background firmware payload downloads without execution breaks.",
      "Integrity-checking algorithms (such as CRC32 validation) to analyze update blocks before reboots."
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "IoT_Embedded_Systems_Engineer-advanced",
    "role": "IoT Embedded Systems Engineer",
    "title": "Memory-Safe Edge-AI Industrial Gateway",
    "difficulty": "Advanced",
    "description": "An advanced, bare-metal industrial control gateway built using embedded Rust to guarantee memory safety and eliminate null-pointer panics. It samples analog sensors at high frequencies, runs a localized anomaly-detection model at the edge, and broadcasts predictive maintenance flags over industrial communication protocols.",
    "techStack": [],
    "features": [
      "Bare-metal initialization (`no_std` context) using memory-safe hardware abstraction layers (HAL).",
      "On-chip deployment of quantized deep learning models using TensorFlow Lite Micro.",
      "Multi-drop serial networking interfaces utilizing industrial CAN Bus or Modbus protocol stacks."
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Java_Developer-beginner",
    "role": "Java Developer",
    "title": "Library Management System REST API",
    "difficulty": "Beginner",
    "description": "A robust backend service implementing full CRUD operations to manage a library ecosystem. It introduces foundational production skills, including database mapping, request validation, exception handling, and auto-generated API documentation.",
    "techStack": [],
    "features": [
      "Relational database schemas using Hibernate Entity mapping (`@OneToMany`, `@ManyToMany`).",
      "Centralized exception handling using `@ControllerAdvice` and structural validation annotations (`@Valid`, `@NotNull`).",
      "Interactive API exploration sandbox configured via Springdoc-OpenAPI."
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Java_Developer-intermediate",
    "role": "Java Developer",
    "title": "Cloud-Native E-Commerce Microservices Architecture",
    "difficulty": "Intermediate",
    "description": "A decoupled, multi-service backend system consisting of specialized domains (Identity Service, Product Catalog, and Order Processing). It challenges developers to implement service registration, centralized traffic routing, caching, and token-based stateless authentication.",
    "techStack": [],
    "features": [
      "Dynamic service routing and rate-limiting using Spring Cloud Gateway.",
      "Distributed caching via Redis to optimize performance for high-frequency product lookups.",
      "Stateless inter-service authentication using JSON Web Tokens (JWT) and Spring Security filters."
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Java_Developer-advanced",
    "role": "Java Developer",
    "title": "Real-Time Reactive Event-Driven Streaming Platform",
    "difficulty": "Advanced",
    "description": "An advanced, non-blocking telemetry data platform utilizing reactive programming to consume live, high-throughput external event feeds (e.g., Wikimedia transaction streams). It includes resilient data persistence, message brokering, and self-healing circuit-breaker steps.",
    "techStack": [],
    "features": [
      "End-to-end asynchronous data streaming pipelines utilizing Spring WebFlux (`Flux` and `Mono`).",
      "Event stream ingestion and message queuing managed via Kafka consumer/producer groupings.",
      "Fault-tolerant circuit breakers using Resilience4j to execute fallback processing during node drops."
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "LLM_Engineer-beginner",
    "role": "LLM Engineer",
    "title": "PDF Knowledge Base Chatbot (Basic RAG)",
    "difficulty": "Beginner",
    "description": "A classic Retrieval-Augmented Generation (RAG) application that allows users to upload custom PDF documents and ask context-aware questions. It introduces students to tokenization, document chunking, vector embeddings, and building a lightweight user interface.",
    "techStack": [],
    "features": [
      "PDF document parsing and text chunking with overlapping margins.",
      "Local vector storage and semantic similarity search using FAISS.",
      "Conversational streaming UI with memory storage for multi-turn dialogues."
    ],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "LLM_Engineer-intermediate",
    "role": "LLM Engineer",
    "title": "Local Multi-Document Agentic RAG System",
    "difficulty": "Intermediate",
    "description": "An advanced workflow-driven RAG architecture that routes queries dynamically across multiple documents using autonomous agents. It moves beyond simple similarity search to integrate self-correction, document cross-referencing, and grading steps.",
    "techStack": [],
    "features": [
      "Stateful workflow coordination using directed acyclic graphs (DAGs).",
      "Automated source document evaluation and self-correction grading nodes.",
      "Hierarchical routing agents that select the best-suited index based on metadata."
    ],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "LLM_Engineer-advanced",
    "role": "LLM Engineer",
    "title": "Domain-Specific LLM Fine-Tuning Pipeline",
    "difficulty": "Advanced",
    "description": "A complete parameter-efficient fine-tuning (PEFT) pipeline that adapts an open-source foundational model (e.g., Llama-3 or Phi-4) for a highly technical domain such as medical triage or financial compliance. Includes synthetic dataset preparation, LoRA/QLoRA training, and standard benchmark evaluation.",
    "techStack": [],
    "features": [
      "Data curation and format mapping using custom system and user prompt templates.",
      "Low-Rank Adaptation (LoRA/QLoRA) memory-optimized training scripts.",
      "Quantitative validation tracking training loss metrics and model serving exports (GGUF/16-bit)."
    ],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Machine_Learning_Engineer-beginner",
    "role": "Machine Learning Engineer",
    "title": "Machine Learning Engineer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Machine_Learning_Engineer-intermediate",
    "role": "Machine Learning Engineer",
    "title": "Machine Learning Engineer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Machine_Learning_Engineer-advanced",
    "role": "Machine Learning Engineer",
    "title": "Machine Learning Engineer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "MLOps_Engineer-beginner",
    "role": "MLOps Engineer",
    "title": "MLOps Engineer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "MLOps_Engineer-intermediate",
    "role": "MLOps Engineer",
    "title": "MLOps Engineer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "MLOps_Engineer-advanced",
    "role": "MLOps Engineer",
    "title": "MLOps Engineer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Mobile_App_Developer-beginner",
    "role": "Mobile App Developer",
    "title": "Mobile App Developer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Mobile_App_Developer-intermediate",
    "role": "Mobile App Developer",
    "title": "Mobile App Developer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Mobile_App_Developer-advanced",
    "role": "Mobile App Developer",
    "title": "Mobile App Developer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "NLP_Engineer-beginner",
    "role": "NLP Engineer",
    "title": "NLP Engineer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "NLP_Engineer-intermediate",
    "role": "NLP Engineer",
    "title": "NLP Engineer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "NLP_Engineer-advanced",
    "role": "NLP Engineer",
    "title": "NLP Engineer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Penetration_Tester-beginner",
    "role": "Penetration Tester",
    "title": "Penetration Tester Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Penetration_Tester-intermediate",
    "role": "Penetration Tester",
    "title": "Penetration Tester Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Penetration_Tester-advanced",
    "role": "Penetration Tester",
    "title": "Penetration Tester Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Platform_Engineer-beginner",
    "role": "Platform Engineer",
    "title": "Platform Engineer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Platform_Engineer-intermediate",
    "role": "Platform Engineer",
    "title": "Platform Engineer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Platform_Engineer-advanced",
    "role": "Platform Engineer",
    "title": "Platform Engineer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Power_BI_Developer-beginner",
    "role": "Power BI Developer",
    "title": "Power BI Developer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Power_BI_Developer-intermediate",
    "role": "Power BI Developer",
    "title": "Power BI Developer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Power_BI_Developer-advanced",
    "role": "Power BI Developer",
    "title": "Power BI Developer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Product_Manager-beginner",
    "role": "Product Manager",
    "title": "Product Manager Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Product_Manager-intermediate",
    "role": "Product Manager",
    "title": "Product Manager Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Product_Manager-advanced",
    "role": "Product Manager",
    "title": "Product Manager Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Prompt_Engineer-beginner",
    "role": "Prompt Engineer",
    "title": "Prompt Engineer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Prompt_Engineer-intermediate",
    "role": "Prompt Engineer",
    "title": "Prompt Engineer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Prompt_Engineer-advanced",
    "role": "Prompt Engineer",
    "title": "Prompt Engineer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Python_Developer-beginner",
    "role": "Python Developer",
    "title": "Python Developer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Python_Developer-intermediate",
    "role": "Python Developer",
    "title": "Python Developer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Python_Developer-advanced",
    "role": "Python Developer",
    "title": "Python Developer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "QA_Automation_Engineer-beginner",
    "role": "QA Automation Engineer",
    "title": "QA Automation Engineer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "QA_Automation_Engineer-intermediate",
    "role": "QA Automation Engineer",
    "title": "QA Automation Engineer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "QA_Automation_Engineer-advanced",
    "role": "QA Automation Engineer",
    "title": "QA Automation Engineer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "React_Developer-beginner",
    "role": "React Developer",
    "title": "React Developer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "React_Developer-intermediate",
    "role": "React Developer",
    "title": "React Developer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "React_Developer-advanced",
    "role": "React Developer",
    "title": "React Developer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Robotics_AI_Engineer-beginner",
    "role": "Robotics AI Engineer",
    "title": "Robotics AI Engineer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Robotics_AI_Engineer-intermediate",
    "role": "Robotics AI Engineer",
    "title": "Robotics AI Engineer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Robotics_AI_Engineer-advanced",
    "role": "Robotics AI Engineer",
    "title": "Robotics AI Engineer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Rust_Developer-beginner",
    "role": "Rust Developer",
    "title": "Rust Developer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Rust_Developer-intermediate",
    "role": "Rust Developer",
    "title": "Rust Developer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Rust_Developer-advanced",
    "role": "Rust Developer",
    "title": "Rust Developer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Salesforce_Developer-beginner",
    "role": "Salesforce Developer",
    "title": "Salesforce Developer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Salesforce_Developer-intermediate",
    "role": "Salesforce Developer",
    "title": "Salesforce Developer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Salesforce_Developer-advanced",
    "role": "Salesforce Developer",
    "title": "Salesforce Developer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "ServiceNow_Developer-beginner",
    "role": "ServiceNow Developer",
    "title": "ServiceNow Developer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "ServiceNow_Developer-intermediate",
    "role": "ServiceNow Developer",
    "title": "ServiceNow Developer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "ServiceNow_Developer-advanced",
    "role": "ServiceNow Developer",
    "title": "ServiceNow Developer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Site_Reliability_Engineer-beginner",
    "role": "Site Reliability Engineer",
    "title": "Site Reliability Engineer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Site_Reliability_Engineer-intermediate",
    "role": "Site Reliability Engineer",
    "title": "Site Reliability Engineer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Site_Reliability_Engineer-advanced",
    "role": "Site Reliability Engineer",
    "title": "Site Reliability Engineer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "SOC_Analyst-beginner",
    "role": "SOC Analyst",
    "title": "SOC Analyst Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "SOC_Analyst-intermediate",
    "role": "SOC Analyst",
    "title": "SOC Analyst Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "SOC_Analyst-advanced",
    "role": "SOC Analyst",
    "title": "SOC Analyst Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Software_Engineer-beginner",
    "role": "Software Engineer",
    "title": "Software Engineer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Software_Engineer-intermediate",
    "role": "Software Engineer",
    "title": "Software Engineer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Software_Engineer-advanced",
    "role": "Software Engineer",
    "title": "Software Engineer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "Software_Test_Engineer-beginner",
    "role": "Software Test Engineer",
    "title": "Software Test Engineer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "Software_Test_Engineer-intermediate",
    "role": "Software Test Engineer",
    "title": "Software Test Engineer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "Software_Test_Engineer-advanced",
    "role": "Software Test Engineer",
    "title": "Software Test Engineer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "SQL_Developer-beginner",
    "role": "SQL Developer",
    "title": "SQL Developer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "SQL_Developer-intermediate",
    "role": "SQL Developer",
    "title": "SQL Developer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "SQL_Developer-advanced",
    "role": "SQL Developer",
    "title": "SQL Developer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  },
  {
    "id": "UI_UX_Designer-beginner",
    "role": "UI UX Designer",
    "title": "UI UX Designer Beginner Project",
    "difficulty": "Beginner",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 20,
    "resumeValue": 6
  },
  {
    "id": "UI_UX_Designer-intermediate",
    "role": "UI UX Designer",
    "title": "UI UX Designer Intermediate Project",
    "difficulty": "Intermediate",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 45,
    "resumeValue": 8
  },
  {
    "id": "UI_UX_Designer-advanced",
    "role": "UI UX Designer",
    "title": "UI UX Designer Advanced Project",
    "difficulty": "Advanced",
    "description": "",
    "techStack": [],
    "features": [],
    "outcomes": "",
    "estimatedHours": 90,
    "resumeValue": 10
  }
];
