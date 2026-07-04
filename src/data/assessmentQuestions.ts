export interface AssessmentOption {
  text: string;
  weights: Record<string, number>; // maps role IDs to score weights (+5, +3, +1)
}

export interface AssessmentQuestion {
  id: string;
  section?: string;
  domain?: string;
  scenario: string;
  question: string;
  options: AssessmentOption[];
}

export const stage1Questions: AssessmentQuestion[] = [
  {
    id: 's1q1',
    section: 'Section 1: Problem-Solving & Architecture Archetypes',
    scenario: 'A critical production system processing financial transactions starts throwing intermittent timeouts during peak traffic. The root cause is unknown and logs are fragmented.',
    question: 'What is your instinctive approach to diagnosing and handling this crisis?',
    options: [
      {
        text: 'A. Isolate the microservices, deploy distributed tracing telemetry, and analyze the systemic networking paths and infrastructure bottlenecks.',
        weights: { 'site-reliability-engineer': 5, 'devops-engineer': 5, 'platform-engineer': 3, 'cloud-architect': 3, 'backend-developer': 1, 'software-engineer': 1 }
      },
      {
        text: 'B. Dive deep into the database query execution plans, look for unindexed foreign keys, deadlocks, or long-running transactional locks.',
        weights: { 'database-administrator': 5, 'sql-developer': 5, 'backend-developer': 3, 'data-engineer': 3, 'bi-developer': 1, 'salesforce-developer': 1 }
      },
      {
        text: 'C. Stand up a secure sandbox replica of the application, execute a fuzzing suite to check if malicious payloads are causing resource exhaustion, and check system integrity.',
        weights: { 'cybersecurity-engineer': 5, 'penetration-tester': 5, 'soc-analyst': 3, 'ethical-hacker': 3, 'devsecops-engineer': 1, 'cloud-security-engineer': 1 }
      },
      {
        text: 'D. Analyze the user-session drop-off data, correlate telemetry with interface performance metrics, and orchestrate a client-side graceful degradation flow to preserve user experience.',
        weights: { 'product-manager': 5, 'ux-designer': 5, 'frontend-developer': 3, 'business-analyst': 3, 'fullstack-developer': 1, 'mobile-app-developer': 1 }
      }
    ]
  },
  {
    id: 's1q2',
    section: 'Section 1: Problem-Solving & Architecture Archetypes',
    scenario: 'Your organization needs to completely overhaul how it handles internal knowledge sharing. Thousands of unstructured documents, chats, and wikis are scattered across various siloed systems.',
    question: 'Which technical strategy do you find most compelling to solve this organizational challenge?',
    options: [
      {
        text: 'A. Design and implement a centralized, high-throughput pipeline that ingests, cleans, parses, and catalogs all documents into a optimized data lake.',
        weights: { 'data-engineer': 5, 'data-scientist': 5, 'data-analyst': 3, 'backend-developer': 3, 'cloud-engineer': 1, 'sql-developer': 1 }
      },
      {
        text: 'B. Fine-tune an open-source Large Language Model on the company data and build a Retrieval-Augmented Generation (RAG) agent pattern with a vector database.',
        weights: { 'llm-engineer': 5, 'generative-ai-engineer': 5, 'ai-agent-developer': 3, 'ai-engineer': 3, 'machine-learning-engineer': 1, 'nlp-engineer': 1 }
      },
      {
        text: 'C. Formulate a governance taxonomy, map enterprise workflows across business units, and implement a highly secure, compliant Enterprise Platform instance.',
        weights: { 'business-analyst': 5, 'servicenow-developer': 5, 'salesforce-developer': 3, 'cloud-architect': 3, 'cybersecurity-analyst': 1, 'product-manager': 1 }
      },
      {
        text: 'D. Build a lightning-fast, intuitive web application featuring a collaborative dashboard, context-aware global search, and interactive organizational mapping tools.',
        weights: { 'frontend-developer': 5, 'fullstack-developer': 5, 'react-developer': 3, 'ux-designer': 3, 'mobile-app-developer': 1, 'python-developer': 1 }
      }
    ]
  },
  {
    id: 's1q3',
    section: 'Section 1: Problem-Solving & Architecture Archetypes',
    scenario: 'You notice that engineering velocity has drastically slowed down because spinning up new testing environments takes days of manual configuration, raising ticket requests, and resolving environment drift.',
    question: 'What is your long-term resolution to this operational friction?',
    options: [
      {
        text: 'A. Write comprehensive infrastructure-as-code (IaC) modules and continuous integration pipelines to allow engineers to provision disposable environments instantly via code.',
        weights: { 'devops-engineer': 5, 'platform-engineer': 5, 'cloud-engineer': 3, 'devsecops-engineer': 3, 'site-reliability-engineer': 1, 'software-engineer': 1 }
      },
      {
        text: 'B. Build an intelligent automated regression suite that containerizes tests and dynamically mocks external services to evaluate application reliability without full environment deploys.',
        weights: { 'qa-automation': 5, 'software-test-engineer': 5, 'fullstack-developer': 3, 'backend-developer': 3, 'java-developer': 1, 'dotnet-developer': 1 }
      },
      {
        text: 'C. Re-architect the core application state so it can execute entirely localized and isolated sandboxes, transitioning the monolithic architecture into decentralized services.',
        weights: { 'cloud-architect': 5, 'backend-developer': 5, 'golang-developer': 3, 'rust-developer': 3, 'fullstack-developer': 1, 'python-developer': 1 }
      },
      {
        text: 'D. Define the standard developer persona requirements, audit the delivery blockers, and design an internal Developer Portal platform product to standardize environment delivery.',
        weights: { 'product-manager': 5, 'platform-engineer': 5, 'business-analyst': 3, 'ux-designer': 3, 'servicenow-developer': 1, 'cloud-architect': 1 }
      }
    ]
  },
  {
    id: 's1q4',
    section: 'Section 1: Problem-Solving & Architecture Archetypes',
    scenario: 'A retail company wants to use real-time physical store foot-traffic patterns, sensor data, and point-of-sale activities to dynamically optimize item pricing and inventory distribution across regional hubs.',
    question: 'Which layer of this system architecture would you be most eager to design and optimize?',
    options: [
      {
        text: 'A. The low-latency firmware and edge computing devices deployed in-store that preprocess sensor inputs and stream telemetry efficiently over unstable networks.',
        weights: { 'iot-embedded-engineer': 5, 'robotics-ai-engineer': 5, 'computer-vision-engineer': 3, 'rust-developer': 3, 'golang-developer': 1 }
      },
      {
        text: 'B. The computer vision model that transforms raw, unidentifiable CCTV video feeds into structured, anonymous geospatial coordinates and dwell-time metrics.',
        weights: { 'computer-vision-engineer': 5, 'machine-learning-engineer': 5, 'ai-engineer': 3, 'robotics-ai-engineer': 3, 'data-scientist': 1, 'python-developer': 1 }
      },
      {
        text: 'C. The streaming data architecture and unified analytics layer that ingests millions of events per second and exposes them via live query engines and automated dashboards.',
        weights: { 'data-engineer': 5, 'bi-developer': 5, 'power-bi-developer': 3, 'data-analyst': 3, 'sql-developer': 1, 'cloud-engineer': 1 }
      },
      {
        text: 'D. The decentralized transaction ledger that programmatically triggers secure, immutable automated settlement agreements between regional distribution networks.',
        weights: { 'blockchain-developer': 5, 'backend-developer': 5, 'golang-developer': 3, 'rust-developer': 3, 'cloud-security-engineer': 1, 'software-engineer': 1 }
      }
    ]
  },
  {
    id: 's1q5',
    section: 'Section 1: Problem-Solving & Architecture Archetypes',
    scenario: 'You are tasked with implementing a data retention system that must adhere to strict global privacy legal frameworks while still allowing analytics teams to extract market trends from user data history over several years.',
    question: 'What is your primary design target for this framework?',
    options: [
      {
        text: 'A. Design custom automated cryptographic masking, tokenization pipelines, and differential privacy algorithms within the analytical storage layer.',
        weights: { 'cloud-security-engineer': 5, 'data-engineer': 5, 'cybersecurity-engineer': 3, 'data-scientist': 3, 'ethical-hacker': 1, 'database-administrator': 1 }
      },
      {
        text: 'B. Perform comprehensive risk analysis, generate strict data flow compliance diagrams, and configure audit logging parameters within the security information management center.',
        weights: { 'soc-analyst': 5, 'cybersecurity-analyst': 5, 'business-analyst': 3, 'devsecops-engineer': 3, 'servicenow-developer': 1, 'sql-developer': 1 }
      },
      {
        text: 'C. Formulate highly optimized database views, data-warehouse partitioning strategies, and aggregated data lakes that support fast business intelligence reporting without exposing PII.',
        weights: { 'bi-developer': 5, 'power-bi-developer': 5, 'data-analyst': 3, 'sql-developer': 3, 'database-administrator': 1, 'data-engineer': 1 }
      },
      {
        text: 'D. Create an intuitive user privacy dashboard allowing consumers to easily audit, export, and permanently erase their entire data footprint with a single interaction.',
        weights: { 'frontend-developer': 5, 'ux-designer': 5, 'react-developer': 3, 'fullstack-developer': 3, 'mobile-app-developer': 1, 'product-manager': 1 }
      }
    ]
  },
  {
    id: 's1q6',
    section: 'Section 2: Technical Execution & Execution Modalities',
    scenario: 'You are building a core microservice that requires extreme memory efficiency, thread safety, and sub-millisecond execution times under immense parallel compute stress.',
    question: 'What design philosophy do you lean on to implement the application logic?',
    options: [
      {
        text: 'A. Leverage low-level systems programming languages with explicit memory management paradigms or compile-time borrow checking to guarantee safety without a garbage collector.',
        weights: { 'rust-developer': 5, 'golang-developer': 5, 'iot-embedded-engineer': 3, 'backend-developer': 3, 'software-engineer': 1, 'cloud-engineer': 1 }
      },
      {
        text: 'B. Build upon an enterprise ecosystem with a mature Virtual Machine, rich multi-threading frameworks, robust object-oriented patterns, and established dependency injection tools.',
        weights: { 'java-developer': 5, 'dotnet-developer': 5, 'backend-developer': 3, 'software-engineer': 3, 'fullstack-developer': 1, 'salesforce-developer': 1 }
      },
      {
        text: 'C. Prioritize rapid execution, highly expressive code structure, dynamic typing options, and extensive, out-of-the-box algorithmic and scientific computation packages.',
        weights: { 'python-developer': 5, 'data-scientist': 5, 'machine-learning-engineer': 3, 'data-engineer': 3, 'ai-engineer': 1, 'software-engineer': 1 }
      },
      {
        text: 'D. Rely on asynchronous, event-driven, single-threaded execution environments optimized for processing high-volume, I/O-bound web traffic and API orchestrations.',
        weights: { 'react-developer': 5, 'frontend-developer': 5, 'fullstack-developer': 3, 'mobile-app-developer': 3, 'backend-developer': 1, 'software-engineer': 1 }
      }
    ]
  },
  {
    id: 's1q7',
    section: 'Section 2: Technical Execution & Execution Modalities',
    scenario: 'A large-scale mobile application you manage experiences severe UI stuttering and frame drops when users scroll through content feeds during heavy background network updates.',
    question: 'How do you address this software quality issue?',
    options: [
      {
        text: 'A. Implement complex state-management architectures, optimize client-side memory caching, and isolate background rendering cycles from the main UI thread.',
        weights: { 'mobile-app-developer': 5, 'react-developer': 5, 'frontend-developer': 3, 'fullstack-developer': 3, 'ux-designer': 1, 'software-engineer': 1 }
      },
      {
        text: 'B. Instrument precise memory profiling, audit garbage collection pauses, and optimize the underlying network client layer and JSON serialization profiles.',
        weights: { 'backend-developer': 5, 'software-engineer': 5, 'java-developer': 3, 'dotnet-developer': 3, 'golang-developer': 1, 'rust-developer': 1 }
      },
      {
        text: 'C. Redesign the user interface interaction model, introduce skeletons, reduce visual hierarchy depth, and change how transition states are explicitly paced to reduce perceived latency.',
        weights: { 'ux-designer': 5, 'product-manager': 5, 'frontend-developer': 3, 'business-analyst': 3, 'react-developer': 1, 'mobile-app-developer': 1 }
      },
      {
        text: 'D. Write custom end-to-end performance automation tests that capture rendering performance matrices across dozens of simulated hardware devices in parallel.',
        weights: { 'qa-automation': 5, 'software-test-engineer': 5, 'mobile-app-developer': 3, 'platform-engineer': 3, 'devops-engineer': 1, 'fullstack-developer': 1 }
      }
    ]
  },
  {
    id: 's1q8',
    section: 'Section 2: Technical Execution & Execution Modalities',
    scenario: 'Your development team frequently deploys software updates that break minor, untested downstream application dependencies, resulting in reactive rollbacks.',
    question: 'Which engineering practice do you champion to eliminate this cycle?',
    options: [
      {
        text: 'A. Integrate shift-left security and testing policies directly into the CI/CD pipelines, making build promotion contingent on unit, integration, and contract test suites passing.',
        weights: { 'devsecops-engineer': 5, 'devops-engineer': 5, 'qa-automation': 3, 'platform-engineer': 3, 'software-test-engineer': 1, 'cloud-engineer': 1 }
      },
      {
        text: 'B. Write extensive integration testing specifications, build robust functional mock environments, and design comprehensive manual exploratory testing protocols.',
        weights: { 'software-test-engineer': 5, 'qa-automation': 3, 'business-analyst': 3, 'fullstack-developer': 1, 'backend-developer': 1, 'frontend-developer': 1 }
      },
      {
        text: 'C. Introduce a unified service mesh architecture that implements canary releases, allowing blue/green routing patterns to test production updates on only 1% of live traffic.',
        weights: { 'site-reliability-engineer': 5, 'platform-engineer': 5, 'cloud-architect': 3, 'cloud-engineer': 3, 'devops-engineer': 1 }
      },
      {
        text: 'D. Work directly with engineering and product squads to convert requirements into strict Behavior-Driven Development (BDD) criteria, standardizing acceptance tests.',
        weights: { 'business-analyst': 5, 'product-manager': 5, 'qa-automation': 3, 'software-test-engineer': 3, 'fullstack-developer': 1, 'ux-designer': 1 }
      }
    ]
  },
  {
    id: 's1q9',
    section: 'Section 2: Technical Execution & Execution Modalities',
    scenario: 'Your organization needs to launch a new line of digital products that requires custom workflows, rapid CRM integration, automated notifications, and support pathways within two weeks.',
    question: 'What execution vector do you choose to deliver within this highly constrained timeline?',
    options: [
      {
        text: 'A. Build the entire solution from scratch utilizing open-source microservices, deploying them on containerized infrastructure to guarantee complete control.',
        weights: { 'fullstack-developer': 5, 'backend-developer': 5, 'cloud-engineer': 3, 'devops-engineer': 3, 'software-engineer': 1, 'frontend-developer': 1 }
      },
      {
        text: 'B. Build upon an enterprise platform instance like Salesforce or ServiceNow, tailoring their native objects, workflows, and scripting extensions to deploy the solution.',
        weights: { 'salesforce-developer': 5, 'servicenow-developer': 5, 'business-analyst': 3, 'cloud-architect': 3, 'sql-developer': 1, 'database-administrator': 1 }
      },
      {
        text: 'C. Focus heavily on assembling modern open-source frontend components, connecting them via serverless functions, and leveraging headless APIs for quick entry.',
        weights: { 'frontend-developer': 5, 'react-developer': 5, 'fullstack-developer': 3, 'mobile-app-developer': 3, 'ux-designer': 1, 'cloud-engineer': 1 }
      },
      {
        text: 'D. Utilize external API integrations to connect a custom script automation suite, leveraging lightweight Python tasks to handle the backend processing.',
        weights: { 'python-developer': 5, 'data-analyst': 5, 'backend-developer': 3, 'sql-developer': 3, 'bi-developer': 1, 'software-test-engineer': 1 }
      }
    ]
  },
  {
    id: 's1q10',
    section: 'Section 2: Technical Execution & Execution Modalities',
    scenario: 'A large corporate client requests a mission-critical platform audit to verify it can handle regional infrastructure outages, sudden traffic surges, and security breaches without corruption.',
    question: 'Where do you focus your evaluation energy during this audit?',
    options: [
      {
        text: 'A. Audit the multi-region failover automation strategies, infrastructure recovery times (RTO/RPO), auto-scaling policies, and self-healing system capabilities.',
        weights: { 'cloud-architect': 5, 'site-reliability-engineer': 5, 'platform-engineer': 3, 'cloud-engineer': 3, 'devops-engineer': 1, 'cloud-security-engineer': 1 }
      },
      {
        text: 'B. Execute rigorous penetration testing, run automated security configuration audits across the cloud perimeter, and analyze identity and access management hierarchies.',
        weights: { 'penetration-tester': 5, 'ethical-hacker': 5, 'cybersecurity-engineer': 3, 'cloud-security-engineer': 3, 'devsecops-engineer': 1, 'soc-analyst': 1 }
      },
      {
        text: 'C. Review transaction logging mechanisms, database transactional isolation levels, database replication lag telemetry, and disaster recovery data restores.',
        weights: { 'database-administrator': 5, 'sql-developer': 5, 'data-engineer': 3, 'backend-developer': 3, 'bi-developer': 1, 'software-engineer': 1 }
      },
      {
        text: 'D. Map customer journeys through failure points, ensuring the interface handles degraded connectivity gracefully and guides users safely through transaction re-tries.',
        weights: { 'product-manager': 5, 'ux-designer': 5, 'frontend-developer': 3, 'business-analyst': 3, 'react-developer': 1, 'mobile-app-developer': 1 }
      }
    ]
  },
  {
    id: 's1q11',
    section: 'Section 3: Strategic Direction & Operational Values',
    scenario: 'A promising new AI technology framework is gaining rapid industry traction, but it is currently volatile, lacking standardization, and completely unproven at enterprise scale.',
    question: 'What is your stance on integrating this framework into your company\'s technology platform?',
    options: [
      {
        text: 'A. Set up an isolated experimental sandbox to benchmark its true capabilities, prototype agentic workflows, and document where its performance breaks down.',
        weights: { 'generative-ai-engineer': 5, 'ai-agent-developer': 5, 'llm-engineer': 3, 'ai-engineer': 3, 'prompt-engineer': 1, 'machine-learning-engineer': 1 }
      },
      {
        text: 'B. Formulate a comprehensive risk assessment model mapping its known architectural vulnerabilities, data leakage concerns, and compliance liabilities.',
        weights: { 'cybersecurity-analyst': 5, 'cloud-security-engineer': 5, 'soc-analyst': 3, 'devsecops-engineer': 3, 'ethical-hacker': 1, 'business-analyst': 1 }
      },
      {
        text: 'C. Conduct a thorough market opportunity matrix, calculating its potential impact on user acquisition, operational cost reduction, and product positioning.',
        weights: { 'product-manager': 5, 'business-analyst': 5, 'data-analyst': 3, 'bi-developer': 3, 'power-bi-developer': 1, 'ux-designer': 1 }
      },
      {
        text: 'D. Evaluate its operational overhead: how it will integrate with existing deployment pipelines, observability agents, and infrastructure budgets.',
        weights: { 'mlops-engineer': 5, 'platform-engineer': 5, 'devops-engineer': 3, 'site-reliability-engineer': 3, 'cloud-engineer': 1, 'cloud-architect': 1 }
      }
    ]
  },
  {
    id: 's1q12',
    section: 'Section 3: Strategic Direction & Operational Values',
    scenario: 'The executive team demands a 40% reduction in cloud infrastructure spending within the next quarter, without sacrificing system availability or performance.',
    question: 'Which efficiency vector do you pursue first to meet this mandate?',
    options: [
      {
        text: 'A. Audit cloud resource consumption, re-architect workloads into serverless or dynamic autoscaling compute blocks, and optimize instance purchasing strategies.',
        weights: { 'cloud-architect': 5, 'cloud-engineer': 5, 'platform-engineer': 3, 'devops-engineer': 3, 'site-reliability-engineer': 3, 'devsecops-engineer': 1 }
      },
      {
        text: 'B. Optimize underlying code algorithms, reduce data serialization payloads, fix software memory leaks, and optimize expensive database query paths.',
        weights: { 'backend-developer': 5, 'software-engineer': 5, 'database-administrator': 3, 'rust-developer': 3, 'golang-developer': 1, 'python-developer': 1 }
      },
      {
        text: 'C. Rationalize data engineering storage strategies, transition cold data into lower-cost object lifecycle stores, and prune redundant tables and metrics.',
        weights: { 'data-engineer': 5, 'sql-developer': 5, 'bi-developer': 3, 'data-analyst': 3, 'power-bi-developer': 1, 'data-scientist': 1 }
      },
      {
        text: 'D. Consolidate vendor solutions, renegotiate enterprise platform licenses, and automate business processes to eliminate expensive software seats.',
        weights: { 'business-analyst': 5, 'servicenow-developer': 5, 'salesforce-developer': 3, 'product-manager': 3, 'cybersecurity-analyst': 1, 'data-analyst': 1 }
      }
    ]
  },
  {
    id: 's1q13',
    section: 'Section 3: Strategic Direction & Operational Values',
    scenario: 'You are analyzing a system dashboard and discover an unexpected anomaly: a minor background process is subtly consuming 5% more compute overhead every week, though no users have complained.',
    question: 'What does this anomaly trigger in you?',
    options: [
      {
        text: 'A. Curiosity to dive into the low-level process threads, profile the application runtimes, and determine if it\'s a structural software issue or memory leak.',
        weights: { 'software-engineer': 5, 'backend-developer': 5, 'rust-developer': 3, 'golang-developer': 3, 'java-developer': 1, 'dotnet-developer': 1 }
      },
      {
        text: 'B. Concern that this could be a sophisticated, slow-moving data exfiltration attempt or an active security compromise executing covert background processes.',
        weights: { 'soc-analyst': 5, 'cybersecurity-engineer': 5, 'cybersecurity-analyst': 3, 'ethical-hacker': 3, 'penetration-tester': 1, 'devsecops-engineer': 1 }
      },
      {
        text: 'C. An imperative to build an anomaly detection model that analyzes historic baseline logs and triggers alert rules before it breaches SLAs.',
        weights: { 'site-reliability-engineer': 5, 'machine-learning-engineer': 5, 'mlops-engineer': 3, 'data-scientist': 3, 'devops-engineer': 1, 'cloud-engineer': 1 }
      },
      {
        text: 'D. An analytical drive to track the data pattern over time, calculate cost-projections, and create an executive report outlining its structural business risk.',
        weights: { 'data-analyst': 5, 'bi-developer': 5, 'business-analyst': 3, 'power-bi-developer': 3, 'product-manager': 1, 'sql-developer': 1 }
      }
    ]
  },
  {
    id: 's1q14',
    section: 'Section 3: Strategic Direction & Operational Values',
    scenario: 'A core product feature is launching in three days. The interface looks functionally correct, but user validation testing shows that users find the primary workflow non-intuitive.',
    question: 'What is your response to this feedback pre-launch?',
    options: [
      {
        text: 'A. Advocate for a partial launch delay to redesign key interface elements, wireframe an intuitive navigation flow, and prioritize user experience.',
        weights: { 'ux-designer': 5, 'product-manager': 5, 'frontend-developer': 3, 'react-developer': 3, 'mobile-app-developer': 1, 'business-analyst': 1 }
      },
      {
        text: 'B. Rapidly build and inject client-side behavior telemetry and event tracking to collect exact, quantitative interaction points from production usage.',
        weights: { 'data-analyst': 5, 'frontend-developer': 5, 'fullstack-developer': 3, 'product-manager': 3, 'react-developer': 1, 'bi-developer': 1 }
      },
      {
        text: 'C. Create a series of automated structural scripts and end-to-end interface variations to support instant A/B split testing immediately upon deployment.',
        weights: { 'qa-automation': 5, 'fullstack-developer': 5, 'software-test-engineer': 3, 'frontend-developer': 3, 'python-developer': 1, 'react-developer': 1 }
      },
      {
        text: 'D. Inject contextual, conversational guidance tips or systemic error handlers within the application views to guide users through the existing workflow.',
        weights: { 'prompt-engineer': 5, 'frontend-developer': 5, 'ai-agent-developer': 3, 'ux-designer': 3, 'fullstack-developer': 1, 'mobile-app-developer': 1 }
      }
    ]
  },
  {
    id: 's1q15',
    section: 'Section 3: Strategic Direction & Operational Values',
    scenario: 'Your company wants to transition from a manual sales model to an automated self-service subscription system. This shifts the entire transactional workflow of the organization.',
    question: 'Where do you see your skills making the biggest impact during this transformation?',
    options: [
      {
        text: 'A. Conducting deep cross-departmental workshops to map current operational procedures, translate them into technical specs, and select platform tools.',
        weights: { 'business-analyst': 5, 'product-manager': 5, 'salesforce-developer': 3, 'servicenow-developer': 3, 'ux-designer': 1, 'data-analyst': 1 }
      },
      {
        text: 'B. Designing and implementing the secure billing architecture, webhook infrastructure, API endpoints, and database schema extensions.',
        weights: { 'backend-developer': 5, 'fullstack-developer': 5, 'sql-developer': 3, 'cloud-engineer': 3, 'software-engineer': 1, 'database-administrator': 1 }
      },
      {
        text: 'C. Architecting the global identity lifecycle system, setting up authentication gates, and ensuring payment pipelines comply with PCI-DSS protocols.',
        weights: { 'cloud-security-engineer': 5, 'cybersecurity-engineer': 5, 'devsecops-engineer': 3, 'soc-analyst': 3, 'cloud-architect': 1 }
      },
      {
        text: 'D. Aggregating marketing, transactional, and user analytics data into a real-time executive cockpit dashboard to track conversion metrics.',
        weights: { 'power-bi-developer': 5, 'bi-developer': 5, 'data-analyst': 3, 'data-engineer': 3, 'data-scientist': 1, 'sql-developer': 1 }
      }
    ]
  },
  {
    id: 's1q16',
    section: 'Section 4: Data, Models, & AI Integration Vectors',
    scenario: 'A predictive model currently deployed in production to calculate loan eligibility starts showing significant drops in accuracy over time due to shifts in macro-economic trends.',
    question: 'What is your core approach to rectifying this automated pipeline issue?',
    options: [
      {
        text: 'A. Perform deep exploratory data analysis on the incoming drift vector, extract new statistical attributes, and retrain the scientific core model.',
        weights: { 'data-scientist': 5, 'machine-learning-engineer': 5, 'ai-engineer': 3, 'data-analyst': 3, 'nlp-engineer': 1, 'computer-vision-engineer': 1 }
      },
      {
        text: 'B. Implement robust automated data validation steps and continuous model retraining pipelines that automatically ingest, re-validate, and redeploy models.',
        weights: { 'mlops-engineer': 5, 'data-engineer': 5, 'machine-learning-engineer': 3, 'devops-engineer': 3, 'platform-engineer': 1, 'cloud-engineer': 1 }
      },
      {
        text: 'C. Build an agentic validation layer that uses conversational heuristics and structural context to verify model decisions and flag outliers.',
        weights: { 'ai-agent-developer': 5, 'generative-ai-engineer': 5, 'llm-engineer': 3, 'ai-solutions-architect': 3, 'prompt-engineer': 1, 'ai-engineer': 1 }
      },
      {
        text: 'D. Evaluate how the model degradation compromises downstream business intelligence metrics and update operational forecast models for leadership.',
        weights: { 'data-analyst': 5, 'bi-developer': 5, 'power-bi-developer': 3, 'business-analyst': 3, 'product-manager': 1, 'sql-developer': 1 }
      }
    ]
  },
  {
    id: 's1q17',
    section: 'Section 4: Data, Models, & AI Integration Vectors',
    scenario: 'You are implementing a customer-facing support agent powered by an advanced LLM. The system must never expose sensitive internal company procedures or generate inappropriate responses.',
    question: 'How do you guarantee the reliability and safety of this interactive agent?',
    options: [
      {
        text: 'A. Design multi-layered system prompt constraints, precise context isolation protocols, and defensive semantic input token filtering frameworks.',
        weights: { 'prompt-engineer': 5, 'llm-engineer': 5, 'generative-ai-engineer': 3, 'ai-agent-developer': 3, 'ai-engineer': 1, 'nlp-engineer': 1 }
      },
      {
        text: 'B. Build a strict runtime guardrail classification model that runs parallel inference to evaluate the safety vector of every input and output.',
        weights: { 'llm-engineer': 5, 'generative-ai-engineer': 5, 'machine-learning-engineer': 3, 'ai-solutions-architect': 3, 'ai-engineer': 1, 'data-scientist': 1 }
      },
      {
        text: 'C. Execute deep penetration testing and red-teaming simulations specifically targeted at breaking the model\'s behavioral alignment constraints.',
        weights: { 'ethical-hacker': 5, 'penetration-tester': 5, 'cybersecurity-engineer': 3, 'cloud-security-engineer': 3, 'devsecops-engineer': 1, 'soc-analyst': 1 }
      },
      {
        text: 'D. Setup comprehensive logging, distributed tracing, and specialized semantic evaluation dashboards to visually trace how internal context affects costs.',
        weights: { 'mlops-engineer': 5, 'bi-developer': 5, 'data-analyst': 3, 'platform-engineer': 3, 'devops-engineer': 1, 'power-bi-developer': 1 }
      }
    ]
  },
  {
    id: 's1q18',
    section: 'Section 4: Data, Models, & AI Integration Vectors',
    scenario: 'Your company needs to index and extract key financial data items from millions of scanned invoices arriving daily in unstructured formats (PDFs, images, emails).',
    question: 'What core solution framework do you deploy?',
    options: [
      {
        text: 'A. Construct an optical character recognition (OCR) and localized deep learning classification pipeline optimized for structural visual analysis.',
        weights: { 'computer-vision-engineer': 5, 'machine-learning-engineer': 5, 'ai-engineer': 3, 'robotics-ai-engineer': 3, 'data-scientist': 1, 'python-developer': 1 }
      },
      {
        text: 'B. Establish an asynchronous text-parsing extraction framework leveraging Named Entity Recognition (NER) models and sequence-to-sequence linguistic tasks.',
        weights: { 'nlp-engineer': 5, 'llm-engineer': 5, 'generative-ai-engineer': 3, 'ai-engineer': 3, 'data-scientist': 1, 'python-developer': 1 }
      },
      {
        text: 'C. Build an enterprise data pipeline architecture that extracts raw text, transforms schema definitions, and writes structured outputs into an analytics engine.',
        weights: { 'data-engineer': 5, 'sql-developer': 5, 'database-administrator': 3, 'bi-developer': 3, 'data-analyst': 1, 'cloud-engineer': 1 }
      },
      {
        text: 'D. Configure an AI Solution architecture blueprint integrating cloud vendor managed AI endpoints, managing structural performance SLAs and cross-system costs.',
        weights: { 'ai-solutions-architect': 5, 'cloud-architect': 5, 'product-manager': 3, 'business-analyst': 3, 'cloud-engineer': 1, 'generative-ai-engineer': 1 }
      }
    ]
  },
  {
    id: 's1q19',
    section: 'Section 4: Data, Models, & AI Integration Vectors',
    scenario: 'Your team needs to design an automation system for a fleet of automated warehouse transport devices that must safely navigate dynamically shifting layouts without internet access.',
    question: 'Which technical domain challenges your intellect the most?',
    options: [
      {
        text: 'A. Optimizing the continuous sensor-fusion feedback loops, edge navigation firmware, and real-time kinematic calculations on embedded chips.',
        weights: { 'iot-embedded-engineer': 5, 'robotics-ai-engineer': 5, 'rust-developer': 3, 'computer-vision-engineer': 3, 'golang-developer': 1, 'software-engineer': 1 }
      },
      {
        text: 'B. Training reinforcement learning models in high-fidelity simulation environments before cross-compiling model weights for edge inference execution.',
        weights: { 'robotics-ai-engineer': 5, 'machine-learning-engineer': 5, 'data-scientist': 3, 'ai-engineer': 3, 'computer-vision-engineer': 1, 'python-developer': 1 }
      },
      {
        text: 'C. Creating a highly performant local web application dashboard that communicates with the fleet over radio mesh networks to visualize spatial tracking.',
        weights: { 'frontend-developer': 5, 'fullstack-developer': 5, 'react-developer': 3, 'mobile-app-developer': 3, 'ux-designer': 1, 'software-engineer': 1 }
      },
      {
        text: 'D. Auditing the encrypted communication profiles between units to prevent signal interception, hijacking, or malicious physical command injection.',
        weights: { 'cybersecurity-engineer': 5, 'penetration-tester': 5, 'ethical-hacker': 3, 'cloud-security-engineer': 3, 'soc-analyst': 1, 'devsecops-engineer': 1 }
      }
    ]
  },
  {
    id: 's1q20',
    section: 'Section 4: Data, Models, & AI Integration Vectors',
    scenario: 'A company wants to use historical customer support tickets to automatically generate a functional internal knowledge repository that handles common inquiries via self-improving automation scripts.',
    question: 'What core development task do you take ownership of?',
    options: [
      {
        text: 'A. Mapping out the multi-agent task execution structure, tool-calling definitions, and fallback memory systems that drive the execution of the agent network.',
        weights: { 'ai-agent-developer': 5, 'generative-ai-engineer': 5, 'llm-engineer': 3, 'ai-engineer': 3, 'prompt-engineer': 1, 'nlp-engineer': 1 }
      },
      {
        text: 'B. Normalizing, deduplicating, and cleansing the historical text corpora, engineering appropriate target schemas, and loading vectorized index matrices.',
        weights: { 'data-engineer': 5, 'nlp-engineer': 5, 'sql-developer': 3, 'data-analyst': 3, 'database-administrator': 1, 'bi-developer': 1 }
      },
      {
        text: 'C. Creating the complex custom scripting platform interfaces that allow non-technical operators to review, edit, and audit automated system proposals.',
        weights: { 'fullstack-developer': 5, 'frontend-developer': 5, 'react-developer': 3, 'ux-designer': 3, 'mobile-app-developer': 1, 'business-analyst': 1 }
      },
      {
        text: 'D. Setting up the underlying scalable runtime environment, containerizing the orchestration workers, and connecting model behavior monitoring tools.',
        weights: { 'mlops-engineer': 5, 'devops-engineer': 5, 'platform-engineer': 3, 'cloud-engineer': 3, 'site-reliability-engineer': 1, 'cloud-architect': 1 }
      }
    ]
  }
];

export const stage2Questions: Record<string, AssessmentQuestion[]> = {
  'ai-ml': [
    {
      id: 'q_ai_1',
      domain: 'ai-ml',
      scenario: 'You are training a specialized LLM from scratch. During training, the loss curve suddenly experiences an explosive spike, indicating catastrophic gradient divergence.',
      question: 'What strategy do you implement to salvage the training run?',
      options: [
        { text: 'A. Audit the attention map distributions, adjust precision levels, implement gradient clipping, and tweak the learning rate schedule parameters.', weights: { 'llm-engineer': 5, 'machine-learning-engineer': 5, 'generative-ai-engineer': 3, 'nlp-engineer': 3, 'data-scientist': 1, 'python-developer': 1 } },
        { text: 'B. Inspect the training data shards for corruption or formatting anomalies, and optimize the distributed data-loader tokenization paths.', weights: { 'data-engineer': 5, 'nlp-engineer': 5, 'llm-engineer': 3, 'data-scientist': 3, 'python-developer': 1, 'machine-learning-engineer': 1 } }
      ]
    },
    {
      id: 'q_ai_2',
      domain: 'ai-ml',
      scenario: 'A customer service AI agent needs to access internal databases, execute math checks, and trigger emails without human intervention based on unstructured prompts.',
      question: 'How do you construct this workflow?',
      options: [
        { text: 'A. Program a rigorous ReAct (Reasoning and Acting) loop pattern, configuring tool-calling signatures and recursive fallback parsing rules.', weights: { 'ai-agent-developer': 5, 'generative-ai-engineer': 5, 'llm-engineer': 3, 'ai-engineer': 3, 'prompt-engineer': 1, 'backend-developer': 1 } },
        { text: 'B. Build a deterministic state-machine workflow tree that matches prompt intents via keyword models and routes execution to standard APIs.', weights: { 'backend-developer': 5, 'software-engineer': 5, 'business-analyst': 3, 'sql-developer': 3, 'fullstack-developer': 1, 'python-developer': 1 } }
      ]
    },
    {
      id: 'q_ai_3',
      domain: 'ai-ml',
      scenario: 'You need an LLM to accurately extract medical billing records matching complex clinical taxonomies, but the model regularly hallucinates fake codes.',
      question: 'How do you fix this data extraction issue?',
      options: [
        { text: 'A. Construct a multi-shot validation system with JSON-schema output enforcement guidelines and structured, contextual negative example routing.', weights: { 'prompt-engineer': 5, 'generative-ai-engineer': 5, 'llm-engineer': 3, 'ai-engineer': 3, 'data-analyst': 1, 'nlp-engineer': 1 } },
        { text: 'B. Assemble a highly specialized corpus of medical taxonomy data and fine-tune the model\'s base weights via Low-Rank Adaptation (LoRA).', weights: { 'llm-engineer': 5, 'nlp-engineer': 5, 'machine-learning-engineer': 3, 'data-scientist': 3, 'ai-engineer': 1, 'python-developer': 1 } }
      ]
    },
    {
      id: 'q_ai_4',
      domain: 'ai-ml',
      scenario: 'An enterprise client wants an automated summary solution that reviews operations, but they have zero machine learning experience and need it operational in days.',
      question: 'What strategy do you pitch?',
      options: [
        { text: 'A. Map out an architecture built on cloud provider managed API blocks, standard connectors, and clear performance SLA guardrails.', weights: { 'ai-solutions-architect': 5, 'cloud-architect': 5, 'product-manager': 3, 'business-analyst': 3, 'generative-ai-engineer': 1, 'cloud-engineer': 1 } },
        { text: 'B. Set up a dedicated local deep learning station, install open-source inference frameworks, and start training customized translation matrices.', weights: { 'machine-learning-engineer': 5, 'nlp-engineer': 5, 'data-scientist': 3, 'python-developer': 3, 'ai-engineer': 1, 'software-engineer': 1 } }
      ]
    },
    {
      id: 'q_ai_5',
      domain: 'ai-ml',
      scenario: 'A real-time autonomous drone sorting system requires visual identification of packages under shifting lighting conditions.',
      question: 'Where do you focus your model development?',
      options: [
        { text: 'A. Optimize spatial convolutional features, implement data augmentation, and balance inference speeds on mobile hardware.', weights: { 'computer-vision-engineer': 5, 'robotics-ai-engineer': 5, 'machine-learning-engineer': 3, 'ai-engineer': 3, 'data-scientist': 1, 'python-developer': 1 } },
        { text: 'B. Build a high-capacity textual description log system that describes the packages and uses language understanding interfaces to categorize items.', weights: { 'nlp-engineer': 5, 'llm-engineer': 5, 'generative-ai-engineer': 3, 'data-analyst': 3, 'prompt-engineer': 1, 'ai-engineer': 1 } }
      ]
    },
    {
      id: 'q_ai_6',
      domain: 'ai-ml',
      scenario: 'An autonomous mobile sorting arm needs to adjust its path dynamically based on real-time sensory data inputs.',
      question: 'What part of the design challenge do you take on?',
      options: [
        { text: 'A. Write low-latency device driver communication blocks and real-time kinematics control routines executed directly on microcontrollers.', weights: { 'iot-embedded-engineer': 5, 'robotics-ai-engineer': 5, 'rust-developer': 3, 'computer-vision-engineer': 3, 'golang-developer': 1, 'software-engineer': 1 } },
        { text: 'B. Set up a massive data ingestion server that records telemetry history over time for long-term predictive maintenance modeling.', weights: { 'data-engineer': 5, 'data-scientist': 5, 'machine-learning-engineer': 3, 'data-analyst': 3, 'bi-developer': 1, 'sql-developer': 1 } }
      ]
    },
    {
      id: 'q_ai_7',
      domain: 'ai-ml',
      scenario: 'Your company\'s machine learning infrastructure costs are skyrocketing because engineers spin-up heavy GPU instances for minor tasks.',
      question: 'What operational standard do you enforce?',
      options: [
        { text: 'A. Implement a centralized model registry, containerized orchestration pipelines, dynamic compute provisioning, and telemetry.', weights: { 'mlops-engineer': 5, 'platform-engineer': 5, 'devops-engineer': 3, 'cloud-engineer': 3, 'machine-learning-engineer': 1, 'site-reliability-engineer': 1 } },
        { text: 'B. Request a larger infrastructure allocation budget and manually allocate individual server keys to team members.', weights: { 'product-manager': 5, 'business-analyst': 5, 'cloud-architect': 3, 'database-administrator': 3, 'systems-engineer': 1, 'data-analyst': 1 } }
      ]
    },
    {
      id: 'q_ai_8',
      domain: 'ai-ml',
      scenario: 'An algorithmic trading team requires an automated mechanism that scans news articles to detect sentiment shifts within milliseconds.',
      question: 'What model pattern do you choose?',
      options: [
        { text: 'A. Deploy a highly optimized, localized transformer network configured for sequence classification and streaming inference.', weights: { 'nlp-engineer': 5, 'machine-learning-engineer': 5, 'data-scientist': 3, 'ai-engineer': 3, 'rust-developer': 1, 'golang-developer': 1 } },
        { text: 'B. Build a distributed web scraping pipeline that batches text articles hourly into an offline SQL analytics pipeline.', weights: { 'data-engineer': 5, 'data-analyst': 5, 'sql-developer': 3, 'bi-developer': 3, 'software-test-engineer': 1 } }
      ]
    }
  ],
  'software-dev': [
    {
      id: 'q_dev_1',
      domain: 'software-dev',
      scenario: 'You are leading the UI overhaul of a dashboard that displays 10,000+ data nodes. Users are complaining about lagging scrolling and typing latency.',
      question: 'How do you optimize the frontend architecture?',
      options: [
        { text: 'A. Implement component virtualization rendering to keep only visible elements in the DOM, and throttle layout recalculations.', weights: { 'react-developer': 5, 'frontend-developer': 5, 'fullstack-developer': 3, 'ux-designer': 1 } },
        { text: 'B. Migrate the application to server-side rendering (SSR) to render layout skeletons before loading client-side JavaScript packages.', weights: { 'frontend-developer': 5, 'fullstack-developer': 5, 'backend-developer': 3, 'software-engineer': 1 } }
      ]
    },
    {
      id: 'q_dev_2',
      domain: 'software-dev',
      scenario: 'A microservice needs to coordinate money transactions between three isolated third-party databases. Outages during execution cause inconsistent ledger states.',
      question: 'What consistency pattern do you implement?',
      options: [
        { text: 'A. Implement a distributed Saga pattern with transactional compensation steps to roll back state if intermediate steps fail.', weights: { 'backend-developer': 5, 'software-engineer': 5, 'fullstack-developer': 3, 'database-administrator': 1 } },
        { text: 'B. Rely on database-level two-phase locking protocols across database pools, suspending transaction requests.', weights: { 'database-administrator': 5, 'sql-developer': 5, 'backend-developer': 3, 'software-engineer': 1 } }
      ]
    },
    {
      id: 'q_dev_3',
      domain: 'software-dev',
      scenario: 'A chat application frequently loses message history when users travel through areas of unstable mobile network coverage.',
      question: 'How do you engineer an offline-resilient sync system?',
      options: [
        { text: 'A. Write an offline-first client architecture using SQLite databases to buffer outputs, queuing sync webhooks.', weights: { 'mobile-app-developer': 5, 'react-developer': 5, 'fullstack-developer': 3, 'frontend-developer': 1 } },
        { text: 'B. Establish a continuous WebSocket reconnection policy that retries payload transmissions on a polling interval.', weights: { 'backend-developer': 5, 'software-engineer': 5, 'fullstack-developer': 3, 'mobile-app-developer': 1 } }
      ]
    },
    {
      id: 'q_dev_4',
      domain: 'software-dev',
      scenario: 'Your legacy monolith code makes it extremely difficult to add new features because changing database structures breaks components.',
      question: 'What modernization approach do you choose?',
      options: [
        { text: 'A. Apply the Strangler Fig pattern, isolating sub-domains incrementally into clean, decoupled API services.', weights: { 'cloud-architect': 5, 'backend-developer': 5, 'software-engineer': 3, 'fullstack-developer': 3 } },
        { text: 'B. Halt new feature development for 3 months to execute a complete rewrite of the codebase.', weights: { 'software-engineer': 5, 'fullstack-developer': 5, 'product-manager': 1, 'business-analyst': 1 } }
      ]
    },
    {
      id: 'q_dev_5',
      domain: 'software-dev',
      scenario: 'You are writing an API that needs to run in memory-critical edge gateways, requiring absolute guarantee against memory leaks.',
      question: 'What language choice and compilation paradigm do you adopt?',
      options: [
        { text: 'A. Adopt a language with a compile-time borrow checker and no garbage collector to guarantee safety without runtime overhead.', weights: { 'rust-developer': 5, 'iot-embedded-engineer': 5, 'software-engineer': 3, 'backend-developer': 3 } },
        { text: 'B. Utilize a language with a lightweight runtime garbage collector and concurrency structures built on channels.', weights: { 'golang-developer': 5, 'backend-developer': 5, 'software-engineer': 3, 'cloud-engineer': 3 } }
      ]
    },
    {
      id: 'q_dev_6',
      domain: 'software-dev',
      scenario: 'You need to build communication channels between internal backend services that trade massive binary payloads at microsecond frequencies.',
      question: 'Which interface serialization framework do you implement?',
      options: [
        { text: 'A. Set up gRPC channels over HTTP/2 utilizing Protocol Buffers (protobuf) to serialize payloads into lightweight binaries.', weights: { 'backend-developer': 5, 'software-engineer': 5, 'cloud-architect': 3, 'golang-developer': 3 } },
        { text: 'B. Expose traditional REST API endpoints transmitting JSON payloads, enabling gzip compression at the proxy gate.', weights: { 'fullstack-developer': 5, 'frontend-developer': 3, 'backend-developer': 3, 'react-developer': 1 } }
      ]
    },
    {
      id: 'q_dev_7',
      domain: 'software-dev',
      scenario: 'Your application needs to allow users to authenticate securely across multiple sub-domains without prompting logins on redirect.',
      question: 'What security credential flow do you design?',
      options: [
        { text: 'A. Implement secure, HttpOnly JSON Web Tokens (JWT) stored in parent domain cookies and validated statelessly.', weights: { 'backend-developer': 5, 'fullstack-developer': 5, 'cloud-security-engineer': 3, 'cybersecurity-engineer': 3 } },
        { text: 'B. Configure central session state storage using shared distributed caches (e.g. Redis), checking session records.', weights: { 'database-administrator': 5, 'backend-developer': 3, 'software-engineer': 3, 'react-developer': 1 } }
      ]
    },
    {
      id: 'q_dev_8',
      domain: 'software-dev',
      scenario: 'Your engineering team complains that the codebase has zero modular boundaries, leading to spaghetti code patterns.',
      question: 'Which software development paradigm do you enforce?',
      options: [
        { text: 'A. Enforce Domain-Driven Design (DDD) boundaries, ensuring code modules expose strict interface signatures.', weights: { 'software-engineer': 5, 'backend-developer': 5, 'fullstack-developer': 3, 'java-developer': 3, 'dotnet-developer': 3 } },
        { text: 'B. Refactor modules to use functional programming paradigms, composing application routines through stateless pure functions.', weights: { 'react-developer': 5, 'software-engineer': 5, 'python-developer': 3, 'rust-developer': 3 } }
      ]
    }
  ],
  'data': [
    {
      id: 'q_data_1',
      domain: 'data',
      scenario: 'You are designing an ingestion system that must write 100,000 telemetry events per second arriving from IoT devices into storage.',
      question: 'What streaming data queue architecture do you implement?',
      options: [
        { text: 'A. Deploy a distributed message broker (e.g. Apache Kafka) with consumer partition groups to process streams.', weights: { 'data-engineer': 5, 'cloud-engineer': 3, 'backend-developer': 3, 'database-administrator': 1 } },
        { text: 'B. Buffer requests in an memory cache (e.g. Redis) and trigger batch database writes every 10 seconds.', weights: { 'database-administrator': 5, 'sql-developer': 5, 'backend-developer': 3, 'data-engineer': 1 } }
      ]
    },
    {
      id: 'q_data_2',
      domain: 'data',
      scenario: 'Business intelligence analysts complain that dashboard reports mapping user behaviors over several years take minutes to execute.',
      question: 'How do you optimize query execution?',
      options: [
        { text: 'A. Design table partitioning strategies based on date indices and establish materialized view aggregates.', weights: { 'database-administrator': 5, 'sql-developer': 5, 'bi-developer': 5, 'data-engineer': 3, 'data-analyst': 1 } },
        { text: 'B. Migrate the storage schemas into a columnar cloud data warehouse (e.g. Snowflake) and compute queries on demand.', weights: { 'data-engineer': 5, 'cloud-architect': 5, 'data-analyst': 3, 'power-bi-developer': 1 } }
      ]
    },
    {
      id: 'q_data_3',
      domain: 'data',
      scenario: 'Your analytical pipelines keep failing because raw transaction records from external partners arrive with missing columns.',
      question: 'How do you enforce pipeline resilience?',
      options: [
        { text: 'A. Implement an inline schema validation layer (e.g. Great Expectations) that quarantines anomalous payloads.', weights: { 'data-engineer': 5, 'mlops-engineer': 3, 'devops-engineer': 1, 'qa-automation': 1 } },
        { text: 'B. Inject custom exception handling blocks that parse mismatched datatypes dynamically into string fields on write.', weights: { 'python-developer': 5, 'data-analyst': 5, 'sql-developer': 3, 'backend-developer': 1 } }
      ]
    },
    {
      id: 'q_data_4',
      domain: 'data',
      scenario: 'The executive team wants real-time visualization of sales metrics during a global promotional event to adjust marketing spend hourly.',
      question: 'Which processing pipeline framework do you deploy?',
      options: [
        { text: 'A. Build a stream processing pipeline utilizing Apache Flink or Spark Streaming to compute metrics on sliding windows.', weights: { 'data-engineer': 5, 'data-scientist': 5, 'bi-developer': 3, 'cloud-engineer': 1 } },
        { text: 'B. Schedule scheduled SQL jobs (via dbt) to compute transaction logs every 30 minutes, writing outputs to reporting caches.', weights: { 'sql-developer': 5, 'bi-developer': 5, 'data-analyst': 3, 'power-bi-developer': 3 } }
      ]
    },
    {
      id: 'q_data_5',
      domain: 'data',
      scenario: 'Non-technical business users find it difficult to construct custom sales reports because database tables are normalized.',
      question: 'How do you organize the analytical reporting schemas?',
      options: [
        { text: 'A. Construct a denormalized Star Schema data mart, exposing simplified dimensions and facts tables in a semantic BI layer.', weights: { 'bi-developer': 5, 'power-bi-developer': 5, 'data-analyst': 5, 'sql-developer': 3 } },
        { text: 'B. Create complex multi-table JOIN views directly on production transactional tables and share the SQL schemas.', weights: { 'database-administrator': 5, 'sql-developer': 5, 'business-analyst': 3, 'data-analyst': 1 } }
      ]
    },
    {
      id: 'q_data_6',
      domain: 'data',
      scenario: 'Your data science team needs to query unstructured text descriptions along with high-dimensional vectors.',
      question: 'Which storage database configuration do you implement?',
      options: [
        { text: 'A. Setup a specialized vector database (e.g. Pinecone) configured with approximate nearest neighbor index profiles.', weights: { 'machine-learning-engineer': 5, 'data-scientist': 5, 'llm-engineer': 3, 'data-engineer': 3 } },
        { text: 'B. Write custom serialization scripts to store text datasets as binary large objects (BLOBs) inside relational SQL databases.', weights: { 'database-administrator': 5, 'sql-developer': 5, 'data-engineer': 1, 'python-developer': 1 } }
      ]
    },
    {
      id: 'q_data_7',
      domain: 'data',
      scenario: 'Your database schema must adapt rapidly to store new fields added by different product teams, but schema migrations take hours.',
      question: 'Which datastore strategy do you implement?',
      options: [
        { text: 'A. Migrate flexible payload attributes to document-based NoSQL collections (e.g. MongoDB) to handle polymorphic schemas.', weights: { 'fullstack-developer': 5, 'backend-developer': 5, 'database-administrator': 3, 'data-engineer': 1 } },
        { text: 'B. Create a unified relational mapping schema with strict migrations and foreign key constraints.', weights: { 'database-administrator': 5, 'sql-developer': 5, 'backend-developer': 3, 'data-engineer': 3 } }
      ]
    },
    {
      id: 'q_data_8',
      domain: 'data',
      scenario: 'You are migrating a 50 Terabyte transactional database to the cloud, and business operations cannot tolerate downtime.',
      question: 'What migration process do you choose?',
      options: [
        { text: 'A. Configure continuous change-data-capture (CDC) replication from the local database to the cloud database.', weights: { 'database-administrator': 5, 'cloud-architect': 5, 'data-engineer': 3, 'cloud-engineer': 3 } },
        { text: 'B. Execute an offline dump of the database during weekend maintenance windows, transferring files to cloud storage.', weights: { 'database-administrator': 5, 'sql-developer': 5, 'systems-engineer': 1 } }
      ]
    }
  ],
  'cloud-devops': [
    {
      id: 'q_ops_1',
      domain: 'cloud-devops',
      scenario: 'Your team\'s deployment releases are risky: minor UI updates occasionally break backend APIs, causing downtime for users.',
      question: 'What delivery system do you implement?',
      options: [
        { text: 'A. Build continuous delivery pipelines with canary routing rules, directing 5% of traffic to the new build before promoting.', weights: { 'devops-engineer': 5, 'site-reliability-engineer': 5, 'platform-engineer': 3, 'cloud-architect': 3 } },
        { text: 'B. Establish a blue-green deploy structure that swaps production links immediately after passing validation tests.', weights: { 'cloud-engineer': 5, 'devops-engineer': 5, 'qa-automation': 3, 'software-test-engineer': 1 } }
      ]
    },
    {
      id: 'q_ops_2',
      domain: 'cloud-devops',
      scenario: 'Your microservices communication network has grown so large that developers struggle to configure route maps.',
      question: 'Which routing layer do you install?',
      options: [
        { text: 'A. Deploy a container service mesh (e.g. Istio) to handle service discovery, mutual TLS, and dynamic routing boundaries.', weights: { 'platform-engineer': 5, 'site-reliability-engineer': 5, 'cloud-architect': 3, 'devops-engineer': 3 } },
        { text: 'B. Implement static DNS maps and central API gateway route tables maintained inside centralized configuration repositories.', weights: { 'cloud-engineer': 5, 'devops-engineer': 3, 'backend-developer': 3, 'systems-engineer': 1 } }
      ]
    },
    {
      id: 'q_ops_3',
      domain: 'cloud-devops',
      scenario: 'Your application experiences sudden, massive traffic surges that exhaust VM CPU limits before scaling policies trigger.',
      question: 'How do you refine autoscaling responsiveness?',
      options: [
        { text: 'A. Configure scaling triggers based on active network connection counts and message queue lengths.', weights: { 'site-reliability-engineer': 5, 'devops-engineer': 5, 'cloud-engineer': 3, 'platform-engineer': 3 } },
        { text: 'B. Provision pre-allocated backup instances on standby schedule to handle predicted load spikes.', weights: { 'cloud-architect': 5, 'cloud-engineer': 5, 'systems-engineer': 1, 'business-analyst': 1 } }
      ]
    },
    {
      id: 'q_ops_4',
      domain: 'cloud-devops',
      scenario: 'A major regional cloud provider datacenter suffers a catastrophic outage, shutting down your main application nodes.',
      question: 'What disaster recovery policy do you establish?',
      options: [
        { text: 'A. Setup an active-active multi-region cloud deployment using global DNS routers to route traffic instantly.', weights: { 'cloud-architect': 5, 'site-reliability-engineer': 5, 'platform-engineer': 3, 'cloud-security-engineer': 1 } },
        { text: 'B. Configure automated cross-region database snapshot backups, triggering automated terraform builds.', weights: { 'devops-engineer': 5, 'cloud-engineer': 5, 'database-administrator': 3, 'systems-engineer': 1 } }
      ]
    },
    {
      id: 'q_ops_5',
      domain: 'cloud-devops',
      scenario: 'Security audits find that developers are commit-logging API keys and database passwords inside repositories.',
      question: 'How do you secure secrets management?',
      options: [
        { text: 'A. Deploy a centralized secrets manager (e.g. HashiCorp Vault) injecting credentials dynamically at runtime.', weights: { 'devsecops-engineer': 5, 'cloud-security-engineer': 5, 'platform-engineer': 3, 'devops-engineer': 3 } },
        { text: 'B. Mandate encryption of secret files using custom repository tools, checking decrypt keys on deployment.', weights: { 'cybersecurity-engineer': 5, 'devops-engineer': 3, 'software-engineer': 1, 'systems-engineer': 1 } }
      ]
    },
    {
      id: 'q_ops_6',
      domain: 'cloud-devops',
      scenario: 'Managing container deployments across dozens of microservices has led to configuration drift across clusters.',
      question: 'What deployment standard do you establish?',
      options: [
        { text: 'A. Standardize all application templates as Kubernetes Helm charts, deploying configurations using GitOps controllers.', weights: { 'platform-engineer': 5, 'devops-engineer': 5, 'site-reliability-engineer': 3, 'cloud-engineer': 3 } },
        { text: 'B. Use custom shell scripts to trigger docker-compose configurations on remote instances via SSH.', weights: { 'devops-engineer': 5, 'systems-engineer': 3, 'software-engineer': 1 } }
      ]
    },
    {
      id: 'q_ops_7',
      domain: 'cloud-devops',
      scenario: 'Engineering teams complain that obtaining cloud developer environments requires filling out configuration tickets.',
      question: 'How do you improve developer velocity?',
      options: [
        { text: 'A. Construct a self-service Internal Developer Platform (IDP) allowing developers to spin up environments.', weights: { 'platform-engineer': 5, 'devops-engineer': 5, 'product-manager': 3, 'cloud-engineer': 3 } },
        { text: 'B. Delegate dedicated workspace accounts to individual squads, giving them full access permissions.', weights: { 'cloud-architect': 5, 'cloud-security-engineer': 3, 'business-analyst': 1 } }
      ]
    },
    {
      id: 'q_ops_8',
      domain: 'cloud-devops',
      scenario: 'The finance department complains that cloud infrastructure costs are untraceable back to specific components.',
      question: 'What cost tracking policy do you implement?',
      options: [
        { text: 'A. Enforce a global resource tagging policy validated by automated pipeline checks, mapping resources.', weights: { 'cloud-architect': 5, 'platform-engineer': 5, 'devops-engineer': 3, 'business-analyst': 3 } },
        { text: 'B. Setup monthly manual audits of cloud invoices, assigning resource bills based on squad size.', weights: { 'business-analyst': 5, 'product-manager': 3, 'systems-engineer': 1 } }
      ]
    }
  ],
  'cybersecurity': [
    {
      id: 'q_sec_1',
      domain: 'cybersecurity',
      scenario: 'Security scans detect that your customer application exhibits vulnerabilities to SQL Injection attacks.',
      question: 'What remediation standard do you enforce?',
      options: [
        { text: 'A. Enforce parameterized queries and prepared statements across all database connectors.', weights: { 'cybersecurity-engineer': 5, 'devsecops-engineer': 5, 'backend-developer': 3, 'sql-developer': 3 } },
        { text: 'B. Deploy Web Application Firewall (WAF) filters to intercept and block payloads containing SQL commands.', weights: { 'soc-analyst': 5, 'cybersecurity-analyst': 5, 'cloud-security-engineer': 3, 'cloud-engineer': 1 } }
      ]
    },
    {
      id: 'q_sec_2',
      domain: 'cybersecurity',
      scenario: 'Your corporate network logs show a massive spike in outbound traffic to suspicious IP addresses.',
      question: 'What is your immediate response?',
      options: [
        { text: 'A. Trigger the Incident Response playbook: isolate compromised servers, capture memory dumps, and suspend credentials.', weights: { 'soc-analyst': 5, 'cybersecurity-analyst': 5, 'penetration-tester': 3, 'ethical-hacker': 3 } },
        { text: 'B. Audit the firewall configuration rules and block the destination IP ranges across gateways.', weights: { 'cybersecurity-engineer': 5, 'cloud-security-engineer': 5, 'cloud-engineer': 3, 'systems-engineer': 1 } }
      ]
    },
    {
      id: 'q_sec_3',
      domain: 'cybersecurity',
      scenario: 'An audit reveals that engineers regularly log in to production database terminals using shared passwords.',
      question: 'What access control structure do you deploy?',
      options: [
        { text: 'A. Enforce Zero Trust boundaries: integrate single-sign-on (SSO) with multi-factor authentication (MFA).', weights: { 'cloud-security-engineer': 5, 'cybersecurity-engineer': 5, 'devsecops-engineer': 3, 'platform-engineer': 3 } },
        { text: 'B. Maintain a cryptographically locked database of credentials, requiring approval tickets.', weights: { 'cybersecurity-analyst': 5, 'business-analyst': 3, 'database-administrator': 3, 'servicenow-developer': 1 } }
      ]
    },
    {
      id: 'q_sec_4',
      domain: 'cybersecurity',
      scenario: 'A public API endpoint you manage experiences high-volume credential stuffing attacks trying to compromise accounts.',
      question: 'What mitigation pattern do you implement?',
      options: [
        { text: 'A. Implement rate limiting based on client IP, configure CAPTCHA challenges, and block compromised hashes.', weights: { 'cybersecurity-engineer': 5, 'soc-analyst': 3, 'backend-developer': 3, 'frontend-developer': 1 } },
        { text: 'B. Design multi-layered encryption patterns for credentials in transit, requiring dynamic public keys.', weights: { 'cybersecurity-engineer': 5, 'software-engineer': 3, 'react-developer': 1 } }
      ]
    },
    {
      id: 'q_sec_5',
      domain: 'cybersecurity',
      scenario: 'A critical vulnerability is publicly disclosed in an open-source library that is imported by your production applications.',
      question: 'How do you coordinate remediation?',
      options: [
        { text: 'A. Execute automated Software Composition Analysis (SCA) scanners to detect imports, triggering patch builds.', weights: { 'devsecops-engineer': 5, 'platform-engineer': 5, 'devops-engineer': 3, 'qa-automation': 3 } },
        { text: 'B. Request all engineering teams audit their dependencies manually and update packages in next sprints.', weights: { 'software-test-engineer': 5, 'business-analyst': 3, 'software-engineer': 3, 'product-manager': 1 } }
      ]
    },
    {
      id: 'q_sec_6',
      domain: 'cybersecurity',
      scenario: 'You need to audit your company\'s cloud setup to verify that permissions conform to the principle of least privilege.',
      question: 'Where do you focus your audit?',
      options: [
        { text: 'A. Analyze IAM policies, checking for wildcard permissions, unutilized keys, and cross-account paths.', weights: { 'cloud-security-engineer': 5, 'cybersecurity-analyst': 5, 'soc-analyst': 3, 'cloud-architect': 3 } },
        { text: 'B. Review manual security policy records, verifying that employees sign security agreements.', weights: { 'business-analyst': 5, 'product-manager': 3, 'systems-engineer': 1 } }
      ]
    },
    {
      id: 'q_sec_7',
      domain: 'cybersecurity',
      scenario: 'A web portal must allow users to upload PDF documents, but users could upload malicious executables.',
      question: 'How do you secure this upload gateway?',
      options: [
        { text: 'A. Configure upload pipelines to isolate files in sandboxes, executing multi-engine scans and MIME validation.', weights: { 'cybersecurity-engineer': 5, 'cloud-security-engineer': 5, 'devsecops-engineer': 3, 'backend-developer': 3 } },
        { text: 'B. Implement frontend code boundaries that block uploads of files containing non-PDF extensions.', weights: { 'frontend-developer': 5, 'react-developer': 5, 'fullstack-developer': 3, 'ux-designer': 1 } }
      ]
    },
    {
      id: 'q_sec_8',
      domain: 'cybersecurity',
      scenario: 'An audit of your databases shows that credit card numbers are stored in plaintext in diagnostic logs.',
      question: 'How do you fix this data leak?',
      options: [
        { text: 'A. Design masking filters within the log aggregation streams, and implement database column encryption.', weights: { 'cloud-security-engineer': 5, 'cybersecurity-engineer': 5, 'data-engineer': 3, 'database-administrator': 3 } },
        { text: 'B. Clean historic log tables manually and require developers to remove console printouts.', weights: { 'database-administrator': 5, 'software-engineer': 3, 'sql-developer': 3, 'software-test-engineer': 1 } }
      ]
    }
  ],
  'testing': [
    {
      id: 'q_tst_1',
      domain: 'testing',
      scenario: 'Your automated UI test suites are flaky: tests occasionally fail due to network delay.',
      question: 'How do you improve test stability?',
      options: [
        { text: 'A. Implement network intercepts that mock API payloads, isolating UI layout validation.', weights: { 'qa-automation': 5, 'software-test-engineer': 5, 'react-developer': 3, 'frontend-developer': 3 } },
        { text: 'B. Inject retry execution loops that run failed tests up to three times before registering a build failure.', weights: { 'software-test-engineer': 5, 'devops-engineer': 3, 'platform-engineer': 3, 'fullstack-developer': 1 } }
      ]
    },
    {
      id: 'q_tst_2',
      domain: 'testing',
      scenario: 'With engineers making dozens of commits daily, running the full regression test suite takes hours.',
      question: 'What testing strategy do you establish?',
      options: [
        { text: 'A. Configure pipeline logic to run smoke tests on commits, running full regression suites nightly.', weights: { 'qa-automation': 5, 'software-test-engineer': 5, 'devops-engineer': 3, 'platform-engineer': 3 } },
        { text: 'B. Require developers to run tests locally before merging code, checking logs manually.', weights: { 'software-engineer': 5, 'business-analyst': 3, 'fullstack-developer': 3 } }
      ]
    },
    {
      id: 'q_tst_3',
      domain: 'testing',
      scenario: 'You need to verify that a mobile app behaves correctly on multiple device resolutions and Android OS variations.',
      question: 'What execution framework do you deploy?',
      options: [
        { text: 'A. Setup automated tests using mobile device test grids (e.g. BrowserStack) executing tests in parallel.', weights: { 'qa-automation': 5, 'software-test-engineer': 5, 'mobile-app-developer': 3, 'platform-engineer': 1 } },
        { text: 'B. Distribute beta testing builds to target groups, collecting crashes and feedback forms.', weights: { 'product-manager': 5, 'ux-designer': 3, 'business-analyst': 3, 'mobile-app-developer': 1 } }
      ]
    },
    {
      id: 'q_tst_4',
      domain: 'testing',
      scenario: 'An API contains hundreds of variations of user roles and input permutations, making it difficult to write tests.',
      question: 'Which testing pattern do you employ?',
      options: [
        { text: 'A. Build parameter-driven test configurations that feed array matrices of input boundaries into a test runner.', weights: { 'qa-automation': 5, 'software-test-engineer': 5, 'backend-developer': 3, 'python-developer': 1 } },
        { text: 'B. Write customized manual test scenarios for critical user flows, leaving edge case validation to reports.', weights: { 'software-test-engineer': 5, 'business-analyst': 5, 'product-manager': 3 } }
      ]
    },
    {
      id: 'q_tst_5',
      domain: 'testing',
      scenario: 'You are tasked with validating that a web portal does not crash when 50,000 concurrent users execute searches.',
      question: 'What load testing tool setup do you configure?',
      options: [
        { text: 'A. Design distributed load scripts (e.g. using JMeter) to simulate concurrent connections and scale nodes.', weights: { 'qa-automation': 5, 'software-test-engineer': 5, 'site-reliability-engineer': 3, 'devops-engineer': 1 } },
        { text: 'B. Run basic looping curl scripts from multiple developer machines to check response limits.', weights: { 'software-engineer': 5, 'backend-developer': 3, 'systems-engineer': 1 } }
      ]
    },
    {
      id: 'q_tst_6',
      domain: 'testing',
      scenario: 'Minor CSS shifts occasionally break the visual alignment of the landing page, but tests pass.',
      question: 'What testing framework do you integrate?',
      options: [
        { text: 'A. Configure visual regression test libraries (e.g. Percy) that capture screenshots and flag pixel discrepancies.', weights: { 'qa-automation': 5, 'ux-designer': 5, 'frontend-developer': 3, 'react-developer': 3 } },
        { text: 'B. Enforce strict code audits of CSS files, checking classes manually against design templates.', weights: { 'frontend-developer': 5, 'ux-designer': 3, 'software-test-engineer': 3 } }
      ]
    },
    {
      id: 'q_tst_7',
      domain: 'testing',
      scenario: 'You need to verify that code commits do not introduce known security vulnerabilities or license conflicts.',
      question: 'Which checks do you insert into the continuous pipeline?',
      options: [
        { text: 'A. Integrate Static Application Security Testing (SAST) and license checks directly into the pipelines.', weights: { 'devsecops-engineer': 5, 'qa-automation': 5, 'devops-engineer': 3, 'software-test-engineer': 3 } },
        { text: 'B. Coordinate quarterly external security audits of the code repository and review dependency tables.', weights: { 'cybersecurity-analyst': 5, 'business-analyst': 3, 'soc-analyst': 3 } }
      ]
    },
    {
      id: 'q_tst_8',
      domain: 'testing',
      scenario: 'Your test runs are slow because databases need to be seeded and cleaned before and after every test.',
      question: 'How do you manage test data state?',
      options: [
        { text: 'A. Spin up containerized mock databases (e.g. using Testcontainers) and execute transactions.', weights: { 'qa-automation': 5, 'software-test-engineer': 5, 'backend-developer': 3, 'devops-engineer': 3 } },
        { text: 'B. Write database cleanup scripts that execute delete transactions on target tables.', weights: { 'database-administrator': 5, 'sql-developer': 5, 'software-test-engineer': 3 } }
      ]
    }
  ],
  'design': [
    {
      id: 'q_dsn_1',
      domain: 'design',
      scenario: 'An e-commerce company notices that 45% of users drop off at the payment details screen.',
      question: 'How do you design a resolution?',
      options: [
        { text: 'A. Redesign the checkout journey, consolidating steps, offering express payments, and testing variations.', weights: { 'ux-designer': 5, 'product-manager': 5, 'frontend-developer': 3, 'business-analyst': 1 } },
        { text: 'B. Audit the backend checkout transaction logs, looking for processing errors or slow API requests.', weights: { 'backend-developer': 5, 'software-engineer': 5, 'database-administrator': 3, 'data-analyst': 1 } }
      ]
    },
    {
      id: 'q_dsn_2',
      domain: 'design',
      scenario: 'Engineering teams and marketing managers are in conflict: marketing wants immediate features that slow down the site.',
      question: 'How do you prioritize the roadmap?',
      options: [
        { text: 'A. Calculate the RICE (Reach, Impact, Confidence, Effort) matrix, balancing business conversion.', weights: { 'product-manager': 5, 'business-analyst': 5, 'data-analyst': 3, 'ux-designer': 3 } },
        { text: 'B. Allocate roadmap slots based on executive priorities and request additional developer resources.', weights: { 'product-manager': 5, 'business-analyst': 3, 'servicenow-developer': 1 } }
      ]
    },
    {
      id: 'q_dsn_3',
      domain: 'design',
      scenario: 'Your application needs to comply with accessibility standards (WCAG) to ensure users with visual impairments can purchase.',
      question: 'What interface design policy do you establish?',
      options: [
        { text: 'A. Enforce semantic HTML standards, alt tags on assets, keyboard tab indices, and verified contrast.', weights: { 'ux-designer': 5, 'frontend-developer': 5, 'react-developer': 3, 'mobile-app-developer': 1 } },
        { text: 'B. Construct a separate lightweight version of the web portal specifically designed for screen readers.', weights: { 'frontend-developer': 5, 'fullstack-developer': 3, 'product-manager': 1 } }
      ]
    },
    {
      id: 'q_dsn_4',
      domain: 'design',
      scenario: 'Users are complaining that they cannot find where to configure their settings, though the button is present.',
      question: 'How do you evaluate user navigation?',
      options: [
        { text: 'A. Run moderated usability testing sessions and track heatmaps to discover where users expect settings.', weights: { 'ux-designer': 5, 'product-manager': 3, 'business-analyst': 3, 'frontend-developer': 1 } },
        { text: 'B. Add tooltips explaining the settings page and send email instructions on configurations.', weights: { 'product-manager': 5, 'business-analyst': 3, 'prompt-engineer': 1 } }
      ]
    },
    {
      id: 'q_dsn_5',
      domain: 'design',
      scenario: 'You need to decide which landing page design results in higher user registrations before launching.',
      question: 'What validation vector do you deploy?',
      options: [
        { text: 'A. Establish A/B split testing using telemetry tools to track conversion performance metrics on live traffic.', weights: { 'product-manager': 5, 'data-analyst': 5, 'ux-designer': 3, 'frontend-developer': 3 } },
        { text: 'B. Showcase mockups to internal team members, picking the layout that matches brand guidelines.', weights: { 'ux-designer': 5, 'business-analyst': 3, 'product-manager': 1 } }
      ]
    },
    {
      id: 'q_dsn_6',
      domain: 'design',
      scenario: 'An enterprise management dashboard needs to display 50 configurations, risking overwhelming user screens.',
      question: 'What interaction pattern do you choose?',
      options: [
        { text: 'A. Apply progressive disclosure patterns, nesting configurations in accordions and drawers.', weights: { 'ux-designer': 5, 'frontend-developer': 3, 'react-developer': 3, 'product-manager': 1 } },
        { text: 'B. Render all configurations on a single page, providing a filter search bar.', weights: { 'frontend-developer': 5, 'react-developer': 3, 'fullstack-developer': 3 } }
      ]
    },
    {
      id: 'q_dsn_7',
      domain: 'design',
      scenario: 'You are launching a complex feature that shifts user workflows, raising risk of user confusion.',
      question: 'What is your release strategy?',
      options: [
        { text: 'A. Coordinate an incremental rollout to a beta group, evaluating usage metrics before global launch.', weights: { 'product-manager': 5, 'business-analyst': 5, 'data-analyst': 3, 'ux-designer': 1 } },
        { text: 'B. Execute a global release with a press campaign and support team readiness training.', weights: { 'product-manager': 5, 'servicenow-developer': 1, 'salesforce-developer': 1 } }
      ]
    },
    {
      id: 'q_dsn_8',
      domain: 'design',
      scenario: 'Your company\'s products lack visual consistency across mobile and web platforms.',
      question: 'What architectural design asset do you create?',
      options: [
        { text: 'A. Design a unified cross-platform Design System token library, exporting variables to code.', weights: { 'ux-designer': 5, 'frontend-developer': 5, 'react-developer': 3, 'mobile-app-developer': 3 } },
        { text: 'B. Distribute standard visual style templates in documentation and audit components manually.', weights: { 'ux-designer': 5, 'product-manager': 3, 'software-test-engineer': 1 } }
      ]
    }
  ],
  'enterprise': [
    {
      id: 'q_ent_1',
      domain: 'enterprise',
      scenario: 'A CRM database trigger that processes user accounts begins hitting Governor Limits due to transaction volumes.',
      question: 'What remediation approach do you enforce?',
      options: [
        { text: 'A. Refactor trigger logic to process records in bulk arrays, bypassing sync loops.', weights: { 'salesforce-developer': 5, 'servicenow-developer': 5, 'sql-developer': 3, 'database-administrator': 1 } },
        { text: 'B. Migrate the transaction actions to an external backend service using event queues.', weights: { 'backend-developer': 5, 'software-engineer': 5, 'cloud-architect': 3, 'cloud-engineer': 1 } }
      ]
    },
    {
      id: 'q_ent_2',
      domain: 'enterprise',
      scenario: 'Your client needs support dashboards in their CRM portal that display real-time call center metrics from external systems.',
      question: 'How do you build this integration?',
      options: [
        { text: 'A. Build native integrations utilizing REST endpoints and embed custom web widgets in the CRM portal.', weights: { 'salesforce-developer': 5, 'servicenow-developer': 5, 'frontend-developer': 3, 'react-developer': 1 } },
        { text: 'B. Set up scheduled database exports from CRM to an external data warehouse, compiling metrics there.', weights: { 'data-engineer': 5, 'sql-developer': 5, 'bi-developer': 3, 'database-administrator': 1 } }
      ]
    },
    {
      id: 'q_ent_3',
      domain: 'enterprise',
      scenario: 'Your client needs to integrate their active directory with their enterprise platform instance to automate employee account updates.',
      question: 'What provisioning pattern do you configure?',
      options: [
        { text: 'A. Establish Single Sign-On (SSO) SAML configurations and write sync scripts triggered by changes.', weights: { 'servicenow-developer': 5, 'salesforce-developer': 5, 'cloud-security-engineer': 3, 'cybersecurity-analyst': 1 } },
        { text: 'B. Maintain a manual account request queue portal, provisioning account settings on request tickets.', weights: { 'business-analyst': 5, 'servicenow-developer': 3, 'product-manager': 1 } }
      ]
    },
    {
      id: 'q_ent_4',
      domain: 'enterprise',
      scenario: 'An audit reveals that customer contact details in your CRM dashboard are accessible to all internal employees.',
      question: 'How do you secure PII data?',
      options: [
        { text: 'A. Configure role-based sharing rules, object security policies, and encrypted fields within settings.', weights: { 'salesforce-developer': 5, 'servicenow-developer': 5, 'cybersecurity-analyst': 3, 'business-analyst': 3 } },
        { text: 'B. Require departments to sign data security agreements and monitor audit logs manually.', weights: { 'business-analyst': 5, 'product-manager': 3, 'soc-analyst': 1 } }
      ]
    },
    {
      id: 'q_ent_5',
      domain: 'enterprise',
      scenario: 'A company needs to connect their CRM platform to their enterprise resource planning (ERP) database.',
      question: 'What interface integration do you select?',
      options: [
        { text: 'A. Leverage pre-built platform connectors and establish secure REST APIs with token authentications.', weights: { 'salesforce-developer': 5, 'servicenow-developer': 5, 'backend-developer': 3, 'cloud-architect': 3 } },
        { text: 'B. Build a custom middle database to cache data, scheduling transfers twice daily.', weights: { 'database-administrator': 5, 'sql-developer': 5, 'data-engineer': 3 } }
      ]
    },
    {
      id: 'q_ent_6',
      domain: 'enterprise',
      scenario: 'Your enterprise portal email notification triggers fail because transaction email volumes exceed daily vendor quotas.',
      question: 'How do you re-architect notifications?',
      options: [
        { text: 'A. Reroute email notifications to external transactional delivery APIs (e.g. SendGrid) via API calls.', weights: { 'salesforce-developer': 5, 'servicenow-developer': 5, 'backend-developer': 3, 'fullstack-developer': 3 } },
        { text: 'B. Configure batch queues to send notifications in hourly intervals below quotas.', weights: { 'database-administrator': 5, 'sql-developer': 5, 'business-analyst': 1 } }
      ]
    },
    {
      id: 'q_ent_7',
      domain: 'enterprise',
      scenario: 'A company needs to automate their employee onboarding approvals: requests must route through HR, Finance, and Security.',
      question: 'How do you build this workflow?',
      options: [
        { text: 'A. Configure visual flow triggers and automated approval rules inside the CRM portal.', weights: { 'servicenow-developer': 5, 'salesforce-developer': 5, 'business-analyst': 5, 'product-manager': 1 } },
        { text: 'B. Design a custom database application that writes status flags to tables, sending emails via code.', weights: { 'fullstack-developer': 5, 'backend-developer': 3, 'software-engineer': 3 } }
      ]
    },
    {
      id: 'q_ent_8',
      domain: 'enterprise',
      scenario: 'You need to test updates to CRM configuration objects, but testing directly on production risks breaking workflows.',
      question: 'What testing protocol do you establish?',
      options: [
        { text: 'A. Replicate configurations in isolated sandbox environments, validating test passes before deployment.', weights: { 'salesforce-developer': 5, 'servicenow-developer': 5, 'business-analyst': 3, 'software-test-engineer': 3 } },
        { text: 'B. Deploy configurations to production during weekend maintenance windows, validating components manually.', weights: { 'database-administrator': 5, 'systems-engineer': 1 } }
      ]
    }
  ],
  'emerging': [
    {
      id: 'q_emg_1',
      domain: 'emerging',
      scenario: 'Your decentralized application (dApp) smart contract deployment fails on mainnet because transaction sizes exceed block gas limits.',
      question: 'What optimization strategy do you implement?',
      options: [
        { text: 'A. Refactor contracts, split code libraries, optimize variable sizes, and optimize Solidity bytecode.', weights: { 'blockchain-developer': 5, 'rust-developer': 3, 'software-engineer': 3, 'backend-developer': 1 } },
        { text: 'B. Request transaction limits extension from validator nodes and retry deployments.', weights: { 'blockchain-developer': 5, 'systems-engineer': 1 } }
      ]
    },
    {
      id: 'q_emg_2',
      domain: 'emerging',
      scenario: 'Your warehouse tracking system relies on battery-powered sensors that drain batteries within weeks due to high-frequency uploads.',
      question: 'How do you optimize battery lifetimes?',
      options: [
        { text: 'A. Configure sensor firmware to buffer measurements and enter low-power sleep modes, uploading in batches.', weights: { 'iot-embedded-engineer': 5, 'robotics-ai-engineer': 5, 'rust-developer': 3, 'software-engineer': 1 } },
        { text: 'B. Upgrade sensor hardware to high-capacity industrial batteries and maintain manual replacement.', weights: { 'business-analyst': 5, 'product-manager': 3, 'systems-engineer': 1 } }
      ]
    },
    {
      id: 'q_emg_3',
      domain: 'emerging',
      scenario: 'A transaction processing blockchain you manage experiences high transaction latency during promotional campaigns.',
      question: 'What scaling layer do you implement?',
      options: [
        { text: 'A. Integrate Layer-2 rollup protocols (e.g. Arbitrum, Optimism) to aggregate transaction batches off-chain.', weights: { 'blockchain-developer': 5, 'golang-developer': 3, 'rust-developer': 3, 'cloud-architect': 1 } },
        { text: 'B. Increase the block size limit on validator nodes, increasing transaction storage allocations.', weights: { 'blockchain-developer': 5, 'database-administrator': 3, 'systems-engineer': 1 } }
      ]
    },
    {
      id: 'q_emg_4',
      domain: 'emerging',
      scenario: 'IoT sensors deployed across a agricultural field frequently lose internet connectivity, dropping data.',
      question: 'How do you secure message transmission?',
      options: [
        { text: 'A. Establish local flash memory message buffering and configure MQTT protocols with Quality of Service.', weights: { 'iot-embedded-engineer': 5, 'robotics-ai-engineer': 3, 'software-engineer': 3, 'backend-developer': 1 } },
        { text: 'B. Run high-gain network antennas across the perimeter to extend internet range.', weights: { 'cloud-engineer': 5, 'systems-engineer': 1 } }
      ]
    },
    {
      id: 'q_emg_5',
      domain: 'emerging',
      scenario: 'Your blockchain system must verify that a user possesses a valid credential without exposing their identity.',
      question: 'Which cryptographic pattern do you implement?',
      options: [
        { text: 'A. Construct Zero-Knowledge Proof (ZKP) verification gates, allowing credentials check.', weights: { 'blockchain-developer': 5, 'cryptographer': 5, 'cybersecurity-engineer': 3, 'cloud-security-engineer': 3 } },
        { text: 'B. Store hashes of identity data in private tables, matching parameters on API check.', weights: { 'database-administrator': 5, 'sql-developer': 5, 'backend-developer': 3 } }
      ]
    },
    {
      id: 'q_emg_6',
      domain: 'emerging',
      scenario: 'An embedded device operating real-time telemetry registers memory overflow crashes after days of execution.',
      question: 'How do you fix this crash?',
      options: [
        { text: 'A. Instrument memory profiling, audit allocations, and refactor code to avoid dynamic memory allocations.', weights: { 'iot-embedded-engineer': 5, 'rust-developer': 5, 'software-engineer': 3, 'systems-engineer': 1 } },
        { text: 'B. Schedule a daily automated system reboot script to clear cache allocations.', weights: { 'systems-engineer': 5, 'devops-engineer': 3, 'software-test-engineer': 1 } }
      ]
    },
    {
      id: 'q_emg_7',
      domain: 'emerging',
      scenario: 'Your application needs to allow users to verify their digital identity without relying on centralized SSO providers.',
      question: 'What authentication protocol do you design?',
      options: [
        { text: 'A. Implement Decentralized Identifiers (DIDs) and verifiable credentials signed by cryptographic keys.', weights: { 'blockchain-developer': 5, 'cybersecurity-engineer': 5, 'cloud-security-engineer': 3, 'fullstack-developer': 1 } },
        { text: 'B. Configure standard OAuth directories using security certificates stored in central datastores.', weights: { 'backend-developer': 5, 'fullstack-developer': 3, 'security-engineer': 1 } }
      ]
    },
    {
      id: 'q_emg_8',
      domain: 'emerging',
      scenario: 'A smart home hub needs to run real-time camera feed analysis locally to detect user arrivals.',
      question: 'How do you build this analyzer?',
      options: [
        { text: 'A. Compress computer vision weights (e.g. YOLO nano) and compile models for local CPU execution.', weights: { 'iot-embedded-engineer': 5, 'computer-vision-engineer': 5, 'robotics-ai-engineer': 5, 'machine-learning-engineer': 3 } },
        { text: 'B. Stream video frames continuously to an external cloud machine, capturing results via APIs.', weights: { 'cloud-engineer': 5, 'backend-developer': 3, 'frontend-developer': 1 } }
      ]
    }
  ]
};
