// ====================================================================
// TalentSphere Complete Vetted Careers & Roles Database
// ====================================================================

export interface TechStackItem {
  name: string;
  progress: number;
  logo: string;
  link: string;
}

export interface RoadmapStep {
  week: string;
  title: string;
  topics: string[];
  completed: boolean;
  hours: number;
}

export interface CareerRole {
  id: string;
  title: string;
  domain: string;
  description: string;
  salaryMin: number;
  salaryMax: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  weeks: number;
  progress: number;
  hiringTrend: string;
  companies: string[];
  about: string;
  dayToDay: string;
  packageText: string;
  demandText: string;
  whoShouldChoose: string;
  growthText: string;
  projects: string[];
  certifications: string[];
  process: string;
  techStack: TechStackItem[];
  roadmapSteps: RoadmapStep[];
}

export const allRoles: CareerRole[] = [
  // ==========================================
  // DOMAIN 1: ARTIFICIAL & MACHINE INTELLIGENCE (11 roles)
  // ==========================================
  {
    id: 'ai-engineer',
    title: 'AI Engineer',
    domain: 'ai-ml',
    description: 'Design and build intelligent agents and cognitive systems using deep learning frameworks.',
    salaryMin: 1400000,
    salaryMax: 4800000,
    difficulty: 'Advanced',
    weeks: 24,
    progress: 20,
    hiringTrend: '+35%',
    companies: ['Google', 'OpenAI', 'Microsoft', 'Meta'],
    about: 'AI Engineers specialize in building end-to-end intelligent pipelines, leveraging neural networks, reinforcement learning, and agentic workflows.',
    dayToDay: 'Fine-tune models, optimize weights, structure API inference endpoints, train models on GPUs, evaluate prompt templates.',
    packageText: '₹14L - ₹48L per annum average starting package.',
    demandText: 'Extremely High hiring demand (+35% annual growth rate).',
    whoShouldChoose: 'Students with solid linear algebra foundations, algorithmic curiosity, and a passion for automation.',
    growthText: 'AI Engineer ➔ Senior AI Architect ➔ Director of Machine Intelligence.',
    projects: ['Agentic Task Planner', 'Multi-Modal Voice Translator', 'Local RAG Search Engine'],
    certifications: ['Google Cloud Professional ML Engineer', 'AWS Machine Learning Specialty'],
    process: '1. Technical OA (Math/DSA), 2. ML Coding (PyTorch/TensorFlow), 3. Systems Design (Vector DBS), 4. Culture fit.',
    techStack: [
      { name: 'Python', progress: 90, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' },
      { name: 'PyTorch', progress: 80, logo: 'Pt', link: 'https://www.geeksforgeeks.org/pytorch-tutorial/' },
      { name: 'Docker', progress: 65, logo: 'Dk', link: 'https://www.geeksforgeeks.org/introduction-to-docker/' },
      { name: 'SQL', progress: 85, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-4', title: 'Mathematics & Python Foundations', topics: ['Linear Algebra', 'NumPy & Pandas', 'OOP Concepts'], completed: true, hours: 45 },
      { week: 'Week 5-8', title: 'Deep Learning & Neural Nets', topics: ['Backpropagation', 'CNNs & RNNs', 'PyTorch Basics'], completed: true, hours: 50 },
      { week: 'Week 9-14', title: 'Large Language Models & Agents', topics: ['Transformers', 'Vector Databases (ChromaDB)', 'LangChain'], completed: false, hours: 60 },
      { week: 'Week 15-20', title: 'MLOps & Scaling Heuristics', topics: ['Docker Containers', 'AWS SageMaker', 'Model Registry'], completed: false, hours: 55 },
      { week: 'Week 21-24', title: 'Capstone Portfolio Projects', topics: ['Agentic Workspaces', 'Interactive Web Interfaces'], completed: false, hours: 40 }
    ]
  },
  {
    id: 'ml-engineer',
    title: 'Machine Learning Engineer',
    domain: 'ai-ml',
    description: 'Train predictive models, build pipelines, and manage inference frameworks.',
    salaryMin: 1200000,
    salaryMax: 4200000,
    difficulty: 'Advanced',
    weeks: 22,
    progress: 0,
    hiringTrend: '+28%',
    companies: ['Amazon', 'Swiggy', 'Zomato', 'Netflix'],
    about: 'Machine Learning Engineers bridge research and production coding by designing training workflows.',
    dayToDay: 'Optimize gradient descent parameters, train custom classifiers, monitor model accuracy drifts.',
    packageText: '₹12L - ₹42L per annum starting.',
    demandText: 'High demand (+28% growth).',
    whoShouldChoose: 'Students with strong stats knowledge and programming skills.',
    growthText: 'ML Engineer ➔ Lead ML Architect ➔ Principal Scientist.',
    projects: ['Sales Forecasting Pipeline', 'Multi-class Object Detector'],
    certifications: ['AWS Certified Machine Learning Specialty', 'TensorFlow Developer Certificate'],
    process: '1. Coding screen, 2. Statistics & Modeling quiz, 3. ML Architecture review.',
    techStack: [
      { name: 'Python', progress: 85, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' },
      { name: 'PyTorch', progress: 75, logo: 'Pt', link: 'https://www.geeksforgeeks.org/pytorch-tutorial/' },
      { name: 'Docker', progress: 70, logo: 'Dk', link: 'https://www.geeksforgeeks.org/introduction-to-docker/' },
      { name: 'SQL', progress: 80, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-4', title: 'Calculus & Optimization', topics: ['Gradient Descent', 'Probabilities', 'Pandas Preprocessing'], completed: true, hours: 40 },
      { week: 'Week 5-10', title: 'Classical ML Algorithms', topics: ['Supervised Classifiers', 'Decision Trees', 'Scikit-learn'], completed: false, hours: 45 },
      { week: 'Week 11-16', title: 'ML Pipelines', topics: ['Data Versioning (DVC)', 'Airflow Workflows', 'Inference APIs'], completed: false, hours: 50 }
    ]
  },
  {
    id: 'genai-engineer',
    title: 'Generative AI Engineer',
    domain: 'ai-ml',
    description: 'Specialize in image generation, text synthesis, and diffusion frameworks.',
    salaryMin: 1500000,
    salaryMax: 5000000,
    difficulty: 'Advanced',
    weeks: 24,
    progress: 0,
    hiringTrend: '+40%',
    companies: ['Midjourney', 'Adobe', 'Canva', 'Meta'],
    about: 'Generative AI Engineers construct systems using GANs, diffusion models, and cross-attention architectures.',
    dayToDay: 'Fine-tune Stable Diffusion, deploy generative voice pipelines, manage latent space projections.',
    packageText: '₹15L - ₹50L starting package.',
    demandText: 'Exploding growth (+40% annually).',
    whoShouldChoose: 'Creative programmers who love building synthesis interfaces.',
    growthText: 'GenAI Developer ➔ Creative Technologist ➔ Chief AI Architect.',
    projects: ['Text-to-3D Generator', 'Voice Cloning Workstation'],
    certifications: ['NVIDIA DLI Generative AI Certificate'],
    process: '1. Neural Synthesis Challenge, 2. GPU Optimization OA, 3. Architecture Interview.',
    techStack: [
      { name: 'Python', progress: 95, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' },
      { name: 'PyTorch', progress: 85, logo: 'Pt', link: 'https://www.geeksforgeeks.org/pytorch-tutorial/' },
      { name: 'Docker', progress: 60, logo: 'Dk', link: 'https://www.geeksforgeeks.org/introduction-to-docker/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-6', title: 'Autoencoders & GANs', topics: ['Variational Autoencoders', 'Generative Adversarial Nets'], completed: false, hours: 45 },
      { week: 'Week 7-14', title: 'Diffusion Mechanics', topics: ['Denoising Overrides', 'CLIP Embeddings', 'ControlNet fine-tuning'], completed: false, hours: 50 }
    ]
  },
  {
    id: 'llm-engineer',
    title: 'LLM Engineer',
    domain: 'ai-ml',
    description: 'Fine-tune, align, and orchestrate Large Language Models at scale.',
    salaryMin: 1600000,
    salaryMax: 5500000,
    difficulty: 'Advanced',
    weeks: 20,
    progress: 0,
    hiringTrend: '+45%',
    companies: ['Anthropic', 'OpenAI', 'Cohere', 'Google'],
    about: 'LLM Engineers configure instruction alignment, RLHF, context window expansions, and tokenizer customizations.',
    dayToDay: 'Design model alignment protocols, write LoRA fine-tuning scripts, optimize KV-cache memory layers.',
    packageText: '₹16L - ₹55L per annum average starting.',
    demandText: 'Extreme demand (+45% annual growth rate).',
    whoShouldChoose: 'Engineers fascinated by natural language processing and token optimization.',
    growthText: 'LLM Engineer ➔ NLP Architect ➔ Principal AI Architect.',
    projects: ['Custom LLM Fine-Tuning Script', 'Instruction Alignment Dataset'],
    certifications: ['Hugging Face NLP Expert Badge'],
    process: '1. Tokenizer Design OA, 2. Fine-Tuning live coding, 3. Model Evaluation QA.',
    techStack: [
      { name: 'Python', progress: 92, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' },
      { name: 'PyTorch', progress: 88, logo: 'Pt', link: 'https://www.geeksforgeeks.org/pytorch-tutorial/' },
      { name: 'SQL', progress: 75, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-5', title: 'Language Model Fundamentals', topics: ['Tokenizers', 'Word Embeddings', 'Decoder-only transformers'], completed: false, hours: 40 },
      { week: 'Week 6-12', title: 'Alignment & Fine-Tuning', topics: ['LoRA / QLoRA', 'RLHF Heuristics', 'Direct Preference Optimization'], completed: false, hours: 50 }
    ]
  },
  {
    id: 'agent-developer',
    title: 'AI Agent Developer',
    domain: 'ai-ml',
    description: 'Design autonomous agentic loops, tools binding, and planning heuristics.',
    salaryMin: 1400000,
    salaryMax: 4600000,
    difficulty: 'Advanced',
    weeks: 20,
    progress: 0,
    hiringTrend: '+38%',
    companies: ['AutoGPT', 'LangChain', 'CrewAI', 'Microsoft'],
    about: 'AI Agent Developers build multi-agent systems that autonomously reason, write plan logs, and execute tasks.',
    dayToDay: 'Structure prompt loops, connect tool APIs to agent nodes, model memory storage buffers.',
    packageText: '₹14L - ₹46L starting package.',
    demandText: 'Very High (+38% growth).',
    whoShouldChoose: 'Students interested in autonomous systems and logical workflows.',
    growthText: 'Agent Developer ➔ Lead Agent Architect ➔ VP of Automation.',
    projects: ['Multi-Agent Code Reviewer', 'Autonomous Market Researcher'],
    certifications: ['LangChain Systems Developer Certification'],
    process: '1. Graph planning OA, 2. Tool Binding challenges, 3. Systems design screen.',
    techStack: [
      { name: 'Python', progress: 90, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' },
      { name: 'Docker', progress: 70, logo: 'Dk', link: 'https://www.geeksforgeeks.org/introduction-to-docker/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-6', title: 'ReAct Frameworks', topics: ['Reasoning Loops', 'Tool Projectors', 'State Graphs'], completed: false, hours: 40 },
      { week: 'Week 7-12', title: 'Memory & State Persistence', topics: ['Long-term memory buffers', 'Vector stores', 'Redis sessions'], completed: false, hours: 45 }
    ]
  },
  {
    id: 'prompt-engineer',
    title: 'Prompt Engineer',
    domain: 'ai-ml',
    description: 'Design, test, and optimize prompts to align LLM behaviors.',
    salaryMin: 900000,
    salaryMax: 2800000,
    difficulty: 'Intermediate',
    weeks: 12,
    progress: 0,
    hiringTrend: '+25%',
    companies: ['Copy.ai', 'Jasper', 'Anthropic', 'Scale AI'],
    about: 'Prompt Engineers structure context patterns, few-shot templates, and guardrails to get deterministic outputs.',
    dayToDay: 'A/B test prompt variations, construct system instructions, minimize hallucination rates.',
    packageText: '₹9L - ₹28L average starting.',
    demandText: 'Steady demand (+25% growth).',
    whoShouldChoose: 'Students with good linguistic intuition and strong logical formatting.',
    growthText: 'Prompt Engineer ➔ AI Content Architect ➔ Prompt Ops Director.',
    projects: ['Automated Prompt Generator', 'Safety Guardrail Dataset'],
    certifications: ['Anthropic Prompt Design Specialist'],
    process: '1. Precision Prompting OA, 2. Safety Aligner test, 3. HR Screen.',
    techStack: [
      { name: 'Python', progress: 75, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' },
      { name: 'SQL', progress: 70, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-4', title: 'Few-Shot & Context Framing', topics: ['Context Windows', 'Few-shot prompting', 'Zero-shot instructions'], completed: false, hours: 30 },
      { week: 'Week 5-8', title: 'Structured Formats & JSON', topics: ['XML / JSON schemas', 'Pydantic validation output'], completed: false, hours: 35 }
    ]
  },
  {
    id: 'ai-solutions-architect',
    title: 'AI Solutions Architect',
    domain: 'ai-ml',
    description: 'Design enterprise-wide AI system integrations and infrastructure plans.',
    salaryMin: 1800000,
    salaryMax: 6000000,
    difficulty: 'Advanced',
    weeks: 26,
    progress: 0,
    hiringTrend: '+30%',
    companies: ['IBM', 'Accenture', 'Microsoft', 'AWS'],
    about: 'AI Solutions Architects blueprint cost structures, vector database setups, and scaling patterns for companies.',
    dayToDay: 'Draft technical diagrams, align models with security compliance, audit token budget usages.',
    packageText: '₹18L - ₹60L average starting package.',
    demandText: 'High demand (+30% growth).',
    whoShouldChoose: 'Experienced engineers who love system design and client solutions.',
    growthText: 'Solutions Architect ➔ Enterprise Director ➔ Chief Architect.',
    projects: ['Cloud RAG Architecture Blueprint', 'Enterprise Token Usage Audit Monitor'],
    certifications: ['AWS Certified Solutions Architect', 'Microsoft Certified Azure AI Solution Architect'],
    process: '1. Architecture presentation, 2. Cloud Integration screen, 3. Cost-tuning OA.',
    techStack: [
      { name: 'Python', progress: 80, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' },
      { name: 'Docker', progress: 85, logo: 'Dk', link: 'https://www.geeksforgeeks.org/introduction-to-docker/' },
      { name: 'SQL', progress: 90, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-6', title: 'Enterprise RAG Architecture', topics: ['Document pre-processing', 'Semantic caching', 'Hybrid searches'], completed: false, hours: 45 },
      { week: 'Week 7-14', title: 'Cloud Infrastructure scaling', topics: ['Model endpoints API', 'Load balancing', 'AWS deployment'], completed: false, hours: 50 }
    ]
  },
  {
    id: 'nlp-engineer',
    title: 'NLP Engineer',
    domain: 'ai-ml',
    description: 'Build translation systems, summarizers, and tokenizers for textual analyses.',
    salaryMin: 1300000,
    salaryMax: 4400000,
    difficulty: 'Advanced',
    weeks: 22,
    progress: 0,
    hiringTrend: '+28%',
    companies: ['Google', 'Microsoft', 'Baidu', 'Grammarly'],
    about: 'NLP Engineers design tokenization models, speech-to-text translators, and vocabulary setups.',
    dayToDay: 'Preprocess text lists, customize tokenizers, evaluate sequence-to-sequence loss limits.',
    packageText: '₹13L - ₹44L starting package.',
    demandText: 'High Demand (+28% growth).',
    whoShouldChoose: 'Linguistic computing researchers and python engineers.',
    growthText: 'NLP Engineer ➔ NLP Architect ➔ Lead Research Scientist.',
    projects: ['Code Summarizer Tool', 'Low-latency Translator'],
    certifications: ['Hugging Face NLP Expert'],
    process: '1. Vocabulary design test, 2. Text preprocessing OA, 3. Math interview.',
    techStack: [
      { name: 'Python', progress: 90, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' },
      { name: 'PyTorch', progress: 80, logo: 'Pt', link: 'https://www.geeksforgeeks.org/pytorch-tutorial/' },
      { name: 'SQL', progress: 85, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-6', title: 'Word Embeddings & Seq2Seq', topics: ['Word2Vec', 'LSTMs', 'Attention models'], completed: false, hours: 40 },
      { week: 'Week 7-12', title: 'Hugging Face API integrations', topics: ['Pre-trained transformers', 'Tokenization scripts'], completed: false, hours: 45 }
    ]
  },
  {
    id: 'vision-engineer',
    title: 'Computer Vision Engineer',
    domain: 'ai-ml',
    description: 'Develop real-time image segmenters, object detection apps, and OCR tools.',
    salaryMin: 1300000,
    salaryMax: 4500000,
    difficulty: 'Advanced',
    weeks: 24,
    progress: 0,
    hiringTrend: '+30%',
    companies: ['Tesla', 'Waymo', 'Intel', 'Apple'],
    about: 'Computer Vision Engineers design CNN structures, YOLO models, and pixel-level segmenters.',
    dayToDay: 'Augment image directories, calibrate camera models, deploy embedded inference layers.',
    packageText: '₹13L - ₹45L starting package.',
    demandText: 'Strong demand (+30% growth).',
    whoShouldChoose: 'Students interested in image analytics and autonomous vehicles.',
    growthText: 'Vision Engineer ➔ Senior Sensor Architect ➔ Director of Automation.',
    projects: ['Real-time Pedestrian Tracker', 'Defect Segmentation Pipeline'],
    certifications: ['OpenCV Certified Developer'],
    process: '1. Convolution OA, 2. Image Processing live test, 3. System review.',
    techStack: [
      { name: 'Python', progress: 92, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' },
      { name: 'PyTorch', progress: 85, logo: 'Pt', link: 'https://www.geeksforgeeks.org/pytorch-tutorial/' },
      { name: 'Docker', progress: 70, logo: 'Dk', link: 'https://www.geeksforgeeks.org/introduction-to-docker/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-6', title: 'Image Filters & OpenCV', topics: ['Kernels', 'Contour detection', 'Feature mapping'], completed: false, hours: 40 },
      { week: 'Week 7-12', title: 'Convolutional Architectures', topics: ['ResNet', 'YOLO v8', 'Instance Segmentation'], completed: false, hours: 45 }
    ]
  },
  {
    id: 'robotics-engineer',
    title: 'Robotics AI Engineer',
    domain: 'ai-ml',
    description: 'Deploy RL algorithms, control loops, and sensor processing modules.',
    salaryMin: 1500000,
    salaryMax: 5200000,
    difficulty: 'Advanced',
    weeks: 26,
    progress: 0,
    hiringTrend: '+32%',
    companies: ['Boston Dynamics', 'Tesla', 'NASA', 'iRobot'],
    about: 'Robotics AI Engineers implement reinforcement learning models in simulation and calibrate actuators.',
    dayToDay: 'Write controller scripts, debug ROS messages, optimize sensor integrations.',
    packageText: '₹15L - ₹52L starting package.',
    demandText: 'Steady growth (+32% annually).',
    whoShouldChoose: 'Students with physics, hardware, and python capabilities.',
    growthText: 'Robotics Dev ➔ Autonomous Lead Architect ➔ principal Robotics Architect.',
    projects: ['Simulated Robot Arm Pathfinding', 'LIDAR Navigation stack'],
    certifications: ['ROS Developer Specialist'],
    process: '1. Actuator mathematics test, 2. Simulation live test, 3. RL architecture review.',
    techStack: [
      { name: 'Python', progress: 90, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' },
      { name: 'PyTorch', progress: 80, logo: 'Pt', link: 'https://www.geeksforgeeks.org/pytorch-tutorial/' },
      { name: 'Docker', progress: 65, logo: 'Dk', link: 'https://www.geeksforgeeks.org/introduction-to-docker/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-6', title: 'Kinematics & Robot ROS', topics: ['Actuators', 'Coordinate frames', 'ROS2 publishers'], completed: false, hours: 45 },
      { week: 'Week 7-14', title: 'Reinforcement learning control', topics: ['Q-learning', 'Policy gradients', 'Gazebo simulation'], completed: false, hours: 50 }
    ]
  },
  {
    id: 'mlops-engineer',
    title: 'MLOps Engineer',
    domain: 'ai-ml',
    description: 'Orchestrate training pipelines, model hosting clusters, and data versioning.',
    salaryMin: 1400000,
    salaryMax: 4800000,
    difficulty: 'Advanced',
    weeks: 22,
    progress: 0,
    hiringTrend: '+36%',
    companies: ['Google', 'Microsoft', 'Databricks', 'AWS'],
    about: 'MLOps Engineers construct training registers, model hosting pipelines, and automated trigger scripts.',
    dayToDay: 'Maintain Kubernetes clusters, configure training nodes, setup logging sensors.',
    packageText: '₹14L - ₹48L per annum starting.',
    demandText: 'Very High (+36% annual growth).',
    whoShouldChoose: 'DevOps engineers looking to specialize in ML infrastructure.',
    growthText: 'MLOps Engineer ➔ Senior Infrastructure Lead ➔ Director of Platform.',
    projects: ['Automated Model Registry', 'Distributed training setup'],
    certifications: ['Google Cloud Professional ML Engineer'],
    process: '1. Kubernetes CLI test, 2. Model Hosting OA, 3. System audit.',
    techStack: [
      { name: 'Python', progress: 85, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' },
      { name: 'Docker', progress: 85, logo: 'Dk', link: 'https://www.geeksforgeeks.org/introduction-to-docker/' },
      { name: 'SQL', progress: 80, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-6', title: 'Dockerization & registries', topics: ['Docker containers', 'Inference APIs (FastAPI)', 'GH Actions'], completed: false, hours: 40 },
      { week: 'Week 7-12', title: 'Kubernetes orchestration', topics: ['K8s pods', 'KFserving / TorchServe', 'Model drift logging'], completed: false, hours: 45 }
    ]
  },

  // ==========================================
  // DOMAIN 2: SOFTWARE DEVELOPMENT (4 roles)
  // ==========================================
  {
    id: 'fullstack',
    title: 'Full Stack Developer',
    domain: 'software-dev',
    description: 'Build complete web applications from front to back, designing user interfaces and server layouts.',
    salaryMin: 800000,
    salaryMax: 3500000,
    difficulty: 'Intermediate',
    weeks: 20,
    progress: 45,
    hiringTrend: '+18%',
    companies: ['Flipkart', 'Amazon', 'Razorpay', 'CRED'],
    about: 'Full Stack Developers build entire web architectures, interfacing databases with front-end components.',
    dayToDay: 'Write UI hooks, design Postgres schemas, build REST APIs, manage deployments, debug client components.',
    packageText: '₹8L - ₹35L per annum average starting package.',
    demandText: 'High hiring demand (+18% growth).',
    whoShouldChoose: 'Students who love visual design combined with backend structural logic.',
    growthText: 'Junior Fullstack Developer ➔ Tech Lead ➔ Chief Technology Officer (CTO).',
    projects: ['Collaborative Board Workspace', 'E-commerce Microservices App'],
    certifications: ['AWS Certified Developer Associate'],
    process: '1. Front-end challenge, 2. Backend API design, 3. DSA screen, 4. HR interview.',
    techStack: [
      { name: 'React', progress: 85, logo: 'Re', link: 'https://www.geeksforgeeks.org/reactjs/' },
      { name: 'Node.js', progress: 70, logo: 'No', link: 'https://www.geeksforgeeks.org/nodejs/' },
      { name: 'TypeScript', progress: 75, logo: 'Ts', link: 'https://www.geeksforgeeks.org/typescript/' },
      { name: 'SQL', progress: 80, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-4', title: 'Frontend Core Technologies', topics: ['HTML5 & CSS3', 'ES6 JavaScript', 'TailwindCSS'], completed: true, hours: 40 },
      { week: 'Week 5-8', title: 'React UI Engineering', topics: ['Hooks & Context', 'State Management', 'Vite & Bundlers'], completed: true, hours: 50 },
      { week: 'Week 9-14', title: 'Server API Engineering', topics: ['Node.js', 'Express', 'JWT Authentication'], completed: false, hours: 45 },
      { week: 'Week 15-20', title: 'Database & Cloud Deployment', topics: ['PostgreSQL & ORMs', 'Docker Basics', 'AWS EC2 hosting'], completed: false, hours: 45 }
    ]
  },
  {
    id: 'frontend-dev',
    title: 'Frontend Developer',
    domain: 'software-dev',
    description: 'Structure user interfaces, interactive styles, and fluid animations.',
    salaryMin: 600000,
    salaryMax: 2800000,
    difficulty: 'Beginner',
    weeks: 16,
    progress: 0,
    hiringTrend: '+12%',
    companies: ['Razorpay', 'CRED', 'Uber', 'Microsoft'],
    about: 'Frontend Developers specialize in crafting visual interfaces that translate business requirements into responsive browser runtimes.',
    dayToDay: 'Develop React components, optimize asset bundles, ensure web accessibility compliance.',
    packageText: '₹6L - ₹28L average starting.',
    demandText: 'Steady hiring (+12% growth).',
    whoShouldChoose: 'Students passionate about design systems, visual feedback, and user experiences.',
    growthText: 'Frontend Developer ➔ Senior UI Lead ➔ Principal Architect.',
    projects: ['Design System Component Library', 'Performance Optimized Dashboard'],
    certifications: ['Meta Front-End Developer Professional Certificate'],
    process: '1. UI Layout screen, 2. JavaScript DOM QA, 3. Frontend Architecture interview.',
    techStack: [
      { name: 'React', progress: 90, logo: 'Re', link: 'https://www.geeksforgeeks.org/reactjs/' },
      { name: 'TypeScript', progress: 80, logo: 'Ts', link: 'https://www.geeksforgeeks.org/typescript/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-4', title: 'Web markup foundations', topics: ['HTML semantics', 'CSS Flexbox/Grid', 'Responsive rules'], completed: false, hours: 35 },
      { week: 'Week 5-10', title: 'JS & State machines', topics: ['ES6 operators', 'Async queries', 'React components'], completed: false, hours: 40 }
    ]
  },
  {
    id: 'backend-dev',
    title: 'Backend Developer',
    domain: 'software-dev',
    description: 'Design databases, custom server APIs, and authorization protocols.',
    salaryMin: 700000,
    salaryMax: 3200000,
    difficulty: 'Intermediate',
    weeks: 18,
    progress: 0,
    hiringTrend: '+15%',
    companies: ['Amazon', 'PhonePe', 'Zomato', 'Paytm'],
    about: 'Backend Developers focus on server scalability, query optimizations, caching, and data synchronization workflows.',
    dayToDay: 'Design DB indexes, code transaction logic, write API endpoint routes, monitor server logs.',
    packageText: '₹7L - ₹32L average starting.',
    demandText: 'High demand (+15% growth).',
    whoShouldChoose: 'Engineers who prefer logical systems, relational database architecture, and algorithms.',
    growthText: 'Backend Developer ➔ Backend Team Lead ➔ Principal Infrastructure Lead.',
    projects: ['Distributed Task Queue', 'Real-time Message Broker APIs'],
    certifications: ['AWS Certified Developer Associate'],
    process: '1. API live design OA, 2. System design screen, 3. SQL optimization quiz.',
    techStack: [
      { name: 'Node.js', progress: 80, logo: 'No', link: 'https://www.geeksforgeeks.org/nodejs/' },
      { name: 'SQL', progress: 85, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' },
      { name: 'Docker', progress: 70, logo: 'Dk', link: 'https://www.geeksforgeeks.org/introduction-to-docker/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-5', title: 'Server setups & routing', topics: ['Node.js/Express basics', 'HTTP Methods', 'REST structure'], completed: false, hours: 40 },
      { week: 'Week 6-12', title: 'Databases & indexing', topics: ['SQL relations', 'Postgres setup', 'ACID transactions'], completed: false, hours: 45 }
    ]
  },
  {
    id: 'mobile-dev',
    title: 'Mobile App Developer',
    domain: 'software-dev',
    description: 'Build native or cross-platform mobile apps for Android and iOS devices.',
    salaryMin: 750000,
    salaryMax: 3000000,
    difficulty: 'Intermediate',
    weeks: 18,
    progress: 0,
    hiringTrend: '+20%',
    companies: ['Swiggy', 'Zomato', 'Ola', 'Dunzo'],
    about: 'Mobile developers design fluid app experiences, local databases, and push notification triggers.',
    dayToDay: 'Develop screen layouts, integrate device sensors, optimize binary sizes, deploy to app stores.',
    packageText: '₹7.5L - ₹30L starting.',
    demandText: 'Growing demand (+20% annually).',
    whoShouldChoose: 'Engineers who love mobile platforms, local storage structures, and fluid touch interactions.',
    growthText: 'Mobile Developer ➔ Mobile Lead Architect ➔ VP of Product Experience.',
    projects: ['Offline-First Note App', 'Real-time Chat App'],
    certifications: ['Google Associate Android Developer'],
    process: '1. Mobile UI design test, 2. Async queue coding, 3. App store release review.',
    techStack: [
      { name: 'React', progress: 80, logo: 'Re', link: 'https://www.geeksforgeeks.org/reactjs/' },
      { name: 'TypeScript', progress: 75, logo: 'Ts', link: 'https://www.geeksforgeeks.org/typescript/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-6', title: 'Cross-platform Frameworks', topics: ['React Native basics', 'Navigation', 'Native components'], completed: false, hours: 40 },
      { week: 'Week 7-12', title: 'Offline caching & SQLite', topics: ['AsyncStorage', 'Local database migrations', 'Redux Sync'], completed: false, hours: 45 }
    ]
  },

  // ==========================================
  // DOMAIN 3: DATA ENGINEERING & ANALYTICS (3 roles)
  // ==========================================
  {
    id: 'data-engineer',
    title: 'Data Engineer',
    domain: 'data',
    description: 'Construct extraction pipelines, data warehouses, and analytics storage systems.',
    salaryMin: 900000,
    salaryMax: 3800000,
    difficulty: 'Advanced',
    weeks: 20,
    progress: 0,
    hiringTrend: '+24%',
    companies: ['Flipkart', 'TCS', 'Infosys', 'Capgemini'],
    about: 'Data Engineers build and maintain data pipelines and infrastructure, enabling fast retrieval for data scientists.',
    dayToDay: 'Write PySpark jobs, manage Airflow DAGs, index Snowflake tables, monitor ingestion errors.',
    packageText: '₹9L - ₹38L per annum average starting.',
    demandText: 'High demand (+24% growth).',
    whoShouldChoose: 'Students interested in big data systems and cloud storage pipelines.',
    growthText: 'Data Engineer ➔ Lead Data Architect ➔ VP of Enterprise Data.',
    projects: ['ETL pipeline with Airflow', 'Distributed Analytics Warehouse Setup'],
    certifications: ['Google Cloud Professional Data Engineer'],
    process: '1. Python algorithms OA, 2. Database modeling test, 3. Cloud ETL systems interview.',
    techStack: [
      { name: 'Python', progress: 85, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' },
      { name: 'SQL', progress: 90, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' },
      { name: 'Docker', progress: 70, logo: 'Dk', link: 'https://www.geeksforgeeks.org/introduction-to-docker/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-5', title: 'Python & Big Data', topics: ['Pandas transformations', 'PySpark jobs', 'HDFS basics'], completed: false, hours: 40 },
      { week: 'Week 6-12', title: 'Data Warehousing & Orchestration', topics: ['Snowflake tables', 'Airflow tasks', 'DB schemas'], completed: false, hours: 45 }
    ]
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    domain: 'data',
    description: 'Clean data directories, structure metrics dashboards, and publish reports.',
    salaryMin: 500000,
    salaryMax: 1800000,
    difficulty: 'Beginner',
    weeks: 12,
    progress: 0,
    hiringTrend: '+15%',
    companies: ['Wipro', 'Cognizant', 'Deloitte', 'EY'],
    about: 'Data Analysts translate numeric databases into business insights through dashboards and pivot sheets.',
    dayToDay: 'Clean CSV files, build Tableau dashboards, write SQL aggregation queries, present findings.',
    packageText: '₹5L - ₹18L starting package.',
    demandText: 'Stable hiring demand (+15% growth).',
    whoShouldChoose: 'Students who love statistics, charts, and business metrics analysis.',
    growthText: 'Data Analyst ➔ Analytics Manager ➔ Director of Business Intelligence.',
    projects: ['Customer Retention BI Dashboard', 'Sales Performance Report'],
    certifications: ['Google Data Analytics Professional Certificate'],
    process: '1. SQL query OA, 2. Dashboard demonstration, 3. Case study discussion.',
    techStack: [
      { name: 'SQL', progress: 85, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' },
      { name: 'Python', progress: 70, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-4', title: 'Excel & SQL aggregations', topics: ['VLOOKUP & pivots', 'JOIN queries', 'GROUP BY constraints'], completed: false, hours: 30 },
      { week: 'Week 5-8', title: 'Visualization & Tableau', topics: ['Chart designs', 'Interactive filters', 'Data cleaning'], completed: false, hours: 35 }
    ]
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    domain: 'data',
    description: 'Apply statistical models, predict customer trends, and run A/B experiments.',
    salaryMin: 1100000,
    salaryMax: 4000000,
    difficulty: 'Advanced',
    weeks: 24,
    progress: 0,
    hiringTrend: '+28%',
    companies: ['Mu Sigma', 'Fractal Analytics', 'Microsoft', 'Google'],
    about: 'Data Scientists blend statistical modeling, programming, and domain expert systems to forecast metrics.',
    dayToDay: 'Build regression models, test hypotheses, write data cleaning scripts, build dashboards.',
    packageText: '₹11L - ₹40L starting package.',
    demandText: 'Very High (+28% growth).',
    whoShouldChoose: 'Students with solid statistical backgrounds and analytical curiosity.',
    growthText: 'Data Scientist ➔ Principal Data Scientist ➔ Chief Data Officer.',
    projects: ['Predictive Lead Score Model', 'A/B Experimentation Engine'],
    certifications: ['IBM Data Science Professional Certificate'],
    process: '1. Statistics OA, 2. Machine Learning modeling interview, 3. Business case study.',
    techStack: [
      { name: 'Python', progress: 90, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' },
      { name: 'SQL', progress: 85, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-6', title: 'Probability & Statistics', topics: ['Hypothesis testing', 'Probability distributions', 'Regression mathematics'], completed: false, hours: 45 },
      { week: 'Week 7-14', title: 'Machine Learning Models', topics: ['Scikit-learn classifiers', 'Feature selection', 'Cross validation'], completed: false, hours: 50 }
    ]
  },

  // ==========================================
  // DOMAIN 4: CLOUD, DEVOPS & INFRASTRUCTURE (3 roles)
  // ==========================================
  {
    id: 'devops-engineer',
    title: 'DevOps Engineer',
    domain: 'cloud',
    description: 'Deploy CI/CD pipelines, container systems, and monitor servers.',
    salaryMin: 900000,
    salaryMax: 4000000,
    difficulty: 'Intermediate',
    weeks: 18,
    progress: 15,
    hiringTrend: '+25%',
    companies: ['Red Hat', 'AWS', 'Google', 'HCL'],
    about: 'DevOps Engineers manage deployment loops, containerized orchestration, infrastructure-as-code scripts, and server uptimes.',
    dayToDay: 'Configure Jenkins pipelines, write Terraform scripts, monitor server resources, configure proxy servers.',
    packageText: '₹9L - ₹40L average starting.',
    demandText: 'High hiring demand (+25% growth).',
    whoShouldChoose: 'Students interested in cloud infrastructure automation, security, and script operations.',
    growthText: 'DevOps Engineer ➔ Systems Architect ➔ Director of Site Reliability.',
    projects: ['Kubernetes Cluster deployment', 'Terraform AWS Setup'],
    certifications: ['HashiCorp Certified Terraform Associate'],
    process: '1. CI/CD bash challenge, 2. System Architecture screen, 3. Cloud security interview.',
    techStack: [
      { name: 'Docker', progress: 85, logo: 'Dk', link: 'https://www.geeksforgeeks.org/introduction-to-docker/' },
      { name: 'SQL', progress: 75, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-4', title: 'Linux & Scripting basics', topics: ['Bash scripts', 'Linux file structures', 'SSH keys'], completed: true, hours: 35 },
      { week: 'Week 5-10', title: 'Containerization & pipelines', topics: ['Docker setups', 'Kubernetes pods', 'GitHub Actions'], completed: false, hours: 40 }
    ]
  },
  {
    id: 'cloud-engineer',
    title: 'Cloud Engineer',
    domain: 'cloud',
    description: 'Provision cloud instances, configure networks, and audit cloud budgets.',
    salaryMin: 800000,
    salaryMax: 3200000,
    difficulty: 'Intermediate',
    weeks: 16,
    progress: 0,
    hiringTrend: '+22%',
    companies: ['AWS', 'Microsoft', 'IBM', 'Oracle'],
    about: 'Cloud Engineers configure VPC gateways, monitor cloud assets, and ensure deployment redundancy.',
    dayToDay: 'Spin up VMs, configure CDN caching rules, audit load balances, balance cloud service costs.',
    packageText: '₹8L - ₹32L average starting.',
    demandText: 'High demand (+22% growth).',
    whoShouldChoose: 'Engineers who love cloud networking, VPC configurations, and distributed storage systems.',
    growthText: 'Cloud Engineer ➔ Cloud Solution Architect ➔ Enterprise Infrastructure VP.',
    projects: ['VPC Network Architecture Plan', 'Serverless API deployment'],
    certifications: ['AWS Certified Solutions Architect Associate'],
    process: '1. Network configuration OA, 2. VPC routing challenge, 3. Systems security screen.',
    techStack: [
      { name: 'Docker', progress: 75, logo: 'Dk', link: 'https://www.geeksforgeeks.org/introduction-to-docker/' },
      { name: 'SQL', progress: 75, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-5', title: 'Cloud Core Services', topics: ['S3 Buckets', 'VPC Networks', 'EC2 Virtual Machines'], completed: false, hours: 40 },
      { week: 'Week 6-12', title: 'Security & Auto-scaling', topics: ['IAM policies', 'VPC subnet route rules', 'Load balancing'], completed: false, hours: 45 }
    ]
  },
  {
    id: 'sre',
    title: 'Site Reliability Engineer',
    domain: 'cloud',
    description: 'Ensure low-latency networks, manage alerts, and optimize server uptimes.',
    salaryMin: 1200000,
    salaryMax: 4800000,
    difficulty: 'Advanced',
    weeks: 22,
    progress: 0,
    hiringTrend: '+30%',
    companies: ['Google', 'Microsoft', 'Atlassian', 'Salesforce'],
    about: 'SREs apply software practices to system operations, configuring alerts, latency monitors, and auto-recovery rules.',
    dayToDay: 'Configure Prometheus dashboards, review alert schedules, run failover simulations.',
    packageText: '₹12L - ₹48L starting package.',
    demandText: 'Very High (+30% growth).',
    whoShouldChoose: 'Engineers who excel in systems debugging and incident prevention.',
    growthText: 'SRE ➔ Lead SRE ➔ Director of Service Reliability.',
    projects: ['Auto-recovery script system', 'Prometheus monitoring telemetry setup'],
    certifications: ['Certified Kubernetes Administrator (CKA)'],
    process: '1. Systems debugging challenge, 2. Networking OA, 3. Incident review screen.',
    techStack: [
      { name: 'Docker', progress: 85, logo: 'Dk', link: 'https://www.geeksforgeeks.org/introduction-to-docker/' },
      { name: 'Python', progress: 80, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-6', title: 'Telemetry & Alerts setup', topics: ['Prometheus monitoring', 'Grafana metrics dashboards', 'Log parsers'], completed: false, hours: 40 },
      { week: 'Week 7-12', title: 'Failover strategies', topics: ['Pod restarts in K8s', 'Database replication', 'Network routing overrides'], completed: false, hours: 45 }
    ]
  },

  // ==========================================
  // DOMAIN 5: CYBERSECURITY (3 roles)
  // ==========================================
  {
    id: 'security-analyst',
    title: 'Cybersecurity Analyst',
    domain: 'security',
    description: 'Monitor log dashboards, identify network penetrations, and configure firewalls.',
    salaryMin: 600000,
    salaryMax: 2400000,
    difficulty: 'Intermediate',
    weeks: 16,
    progress: 0,
    hiringTrend: '+28%',
    companies: ['McAfee', 'Quick Heal', 'PwC', 'KPMG'],
    about: 'Security Analysts review active telemetry logs to prevent and mitigate system breaches.',
    dayToDay: 'Review SIEM alerts, inspect firewall rules, run threat detection scripts.',
    packageText: '₹6L - ₹24L starting package.',
    demandText: 'High demand (+28% growth).',
    whoShouldChoose: 'Students interested in network forensics, log auditing, and encryption.',
    growthText: 'Security Analyst ➔ Security Lead ➔ Chief Information Security Officer (CISO).',
    projects: ['SIEM Log Analyzer dashboard', 'Incident Response Plan'],
    certifications: ['CompTIA Security+', 'Certified Information Systems Security Professional (CISSP)'],
    process: '1. Firewall configuration test, 2. Log analysis challenge, 3. Security QA screen.',
    techStack: [
      { name: 'Python', progress: 75, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' },
      { name: 'SQL', progress: 70, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-5', title: 'Network Security core concepts', topics: ['TCP/IP layers', 'Firewall policies', 'IP subnetting'], completed: false, hours: 35 },
      { week: 'Week 6-12', title: 'Vulnerability scans & SIEM', topics: ['Wireshark captures', 'SIEM log telemetry', 'Threat mitigation plans'], completed: false, hours: 40 }
    ]
  },
  {
    id: 'ethical-hacker',
    title: 'Ethical Hacker',
    domain: 'security',
    description: 'Perform penetration tests, review system bugs, and run simulated exploits.',
    salaryMin: 800000,
    salaryMax: 3500000,
    difficulty: 'Advanced',
    weeks: 20,
    progress: 0,
    hiringTrend: '+30%',
    companies: ['CrowdStrike', 'FireEye', 'Google', 'Deloitte'],
    about: 'Ethical hackers simulate attacks to audit networks, finding vulnerabilities before hackers exploit them.',
    dayToDay: 'Write exploit code, run penetration tests, write safety auditing reports.',
    packageText: '₹8L - ₹35L average starting package.',
    whoShouldChoose: 'Students interested in offensive security strategies and system exploits.',
    growthText: 'Security Auditor ➔ Lead penetration tester ➔ Director of security audit.',
    projects: ['Exploit scripting automation toolkit', 'Vulnerability Assessment Audit'],
    certifications: ['Certified Ethical Hacker (CEH)'],
    process: '1. exploit scripting test, 2. pentesting challenge, 3. culture fit screen.',
    techStack: [
      { name: 'Python', progress: 85, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' },
      { name: 'Docker', progress: 65, logo: 'Dk', link: 'https://www.geeksforgeeks.org/introduction-to-docker/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-6', title: 'System exploits & scanners', topics: ['Port scanning', 'OWASP vulnerabilities', 'Metasploit setups'], completed: false, hours: 40 },
      { week: 'Week 7-12', title: 'Report writing & remediation', topics: ['Remediation scripting', 'Penetration testing guidelines'], completed: false, hours: 45 }
    ]
  },
  {
    id: 'cloud-security',
    title: 'Cloud Security Engineer',
    domain: 'security',
    description: 'Configure IAM credentials, cloud firewalls, and data storage encryption keys.',
    salaryMin: 1000000,
    salaryMax: 4200000,
    difficulty: 'Advanced',
    weeks: 22,
    progress: 0,
    hiringTrend: '+32%',
    companies: ['AWS', 'Microsoft', 'Cisco', 'Palo Alto Networks'],
    about: 'Cloud Security Engineers specialize in securing cloud virtual instances, IAM policies, and encrypted storage databases.',
    dayToDay: 'Audit AWS security keys, review IAM permissions, encrypt database partitions.',
    packageText: '₹10L - ₹42L starting package.',
    demandText: 'High demand (+32% growth).',
    whoShouldChoose: 'Engineers who love cloud systems combined with threat prevention mechanisms.',
    growthText: 'Cloud Security Engineer ➔ Security architect ➔ Director of cloud protection.',
    projects: ['VPC cloud firewall blueprint', 'Automated IAM configuration auditor'],
    certifications: ['AWS Certified Security Specialty'],
    process: '1. Cloud configuration test, 2. Subnet route challenge, 3. Systems audit.',
    techStack: [
      { name: 'Docker', progress: 80, logo: 'Dk', link: 'https://www.geeksforgeeks.org/introduction-to-docker/' },
      { name: 'SQL', progress: 75, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-5', title: 'Cloud security fundamentals', topics: ['IAM policies', 'VPC subnet locks', 'TLS encryption keys'], completed: false, hours: 40 },
      { week: 'Week 6-12', title: 'Audit pipelines', topics: ['AWS cloudtrail', 'Automated security scripts', 'Access logs analysis'], completed: false, hours: 45 }
    ]
  },

  // ==========================================
  // DOMAIN 6: SOFTWARE TESTING (2 roles)
  // ==========================================
  {
    id: 'qa-automation',
    title: 'QA Automation Engineer',
    domain: 'testing',
    description: 'Design and build automated test frameworks to validate software features.',
    salaryMin: 550000,
    salaryMax: 2200000,
    difficulty: 'Intermediate',
    weeks: 16,
    progress: 0,
    hiringTrend: '+15%',
    companies: ['Infosys', 'Cognizant', 'TCS', 'Capgemini'],
    about: 'QA Automation Engineers build automated test scripts to run regression tests and validate APIs.',
    dayToDay: 'Write Selenium scripts, run integration tests in Jenkins, report software bugs.',
    packageText: '₹5.5L - ₹22L average starting.',
    demandText: 'Steady demand (+15% growth).',
    whoShouldChoose: 'Students interested in test automation, framework engineering, and quality metrics.',
    growthText: 'Automation Developer ➔ QA manager ➔ Director of Quality Assurance.',
    projects: ['Automated E-commerce UI Test Suite', 'API Testing Pipeline'],
    certifications: ['ISTQB Advanced Level Test Automation Engineer'],
    process: '1. Automation code script test, 2. API validation OA, 3. Testing concepts interview.',
    techStack: [
      { name: 'React', progress: 60, logo: 'Re', link: 'https://www.geeksforgeeks.org/reactjs/' },
      { name: 'SQL', progress: 75, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-5', title: 'UI automation & Selenium', topics: ['Locators', 'Selenium test cases', 'JUnit assertions'], completed: false, hours: 35 },
      { week: 'Week 6-10', title: 'API automation & CI/CD', topics: ['Postman checks', 'Jenkins integration', 'Report generation'], completed: false, hours: 40 }
    ]
  },
  {
    id: 'test-engineer',
    title: 'Software Test Engineer',
    domain: 'testing',
    description: 'Run manual checks, write test plans, and verify UI layouts.',
    salaryMin: 400000,
    salaryMax: 1500000,
    difficulty: 'Beginner',
    weeks: 12,
    progress: 0,
    hiringTrend: '+10%',
    companies: ['Wipro', 'Tech Mahindra', 'Accenture', 'LTI'],
    about: 'Software Test Engineers structure test cases, verify UI rendering, and log bug reports.',
    dayToDay: 'Write test plans, manually test features, update Jira boards.',
    packageText: '₹4L - ₹15L average starting.',
    demandText: 'Steady hiring (+10% growth).',
    whoShouldChoose: 'Beginners looking to enter software engineering and quality validation fields.',
    growthText: 'Test Engineer ➔ QA Analyst ➔ QA Lead.',
    projects: ['Comprehensive Web App Test Plan', 'Manual Regression Audit Report'],
    certifications: ['ISTQB Certified Tester Foundation Level'],
    process: '1. Test plan structure OA, 2. UI bug finding challenge, 3. HR interview.',
    techStack: [
      { name: 'SQL', progress: 70, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-4', title: 'Functional Testing', topics: ['Test cases preparation', 'Boundary Value Analysis', 'Jira bug logging'], completed: false, hours: 30 },
      { week: 'Week 5-8', title: 'System Validation', topics: ['Smoke testing', 'Sanity runs', 'User Acceptance Testing'], completed: false, hours: 35 }
    ]
  },

  // ==========================================
  // DOMAIN 7: DESIGN & PRODUCT (3 roles)
  // ==========================================
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    domain: 'design',
    description: 'Create user flow diagrams, build Figma wireframes, and run user research.',
    salaryMin: 500000,
    salaryMax: 2500000,
    difficulty: 'Beginner',
    weeks: 16,
    progress: 0,
    hiringTrend: '+18%',
    companies: ['Figma', 'Adobe', 'Swiggy', 'Flipkart'],
    about: 'UI/UX Designers structure wireframes, define color styles, map user flows, and compile interactive prototypes.',
    dayToDay: 'Build Figma components, draw interface mockups, run user feedback calls.',
    packageText: '₹5L - ₹25L starting package.',
    demandText: 'Growing demand (+18% growth).',
    whoShouldChoose: 'Creative students who love visual layout design, color rules, and user empathy studies.',
    growthText: 'Junior Designer ➔ Design Lead ➔ VP of Creative Design.',
    projects: ['SaaS Dashboard wireframes library', 'Mobile App interactive prototype'],
    certifications: ['Google UX Design Professional Certificate'],
    process: '1. Figma UI layout challenge, 2. Portfolio presentation, 3. Design thinking review.',
    techStack: [
      { name: 'React', progress: 50, logo: 'Re', link: 'https://www.geeksforgeeks.org/reactjs/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-4', title: 'Design Rules & Figma', topics: ['Typography rules', 'Grid systems', 'Figma components'], completed: false, hours: 35 },
      { week: 'Week 5-8', title: 'Wireframes & flows', topics: ['User interviews', 'Interactive prototyping', 'Usability tests'], completed: false, hours: 40 }
    ]
  },
  {
    id: 'product-manager',
    title: 'Product Manager',
    domain: 'design',
    description: 'Define feature specs, run scrum meetings, and compile metrics dashboards.',
    salaryMin: 1200000,
    salaryMax: 4500000,
    difficulty: 'Intermediate',
    weeks: 18,
    progress: 0,
    hiringTrend: '+22%',
    companies: ['Google', 'Amazon', 'Paytm', 'CRED'],
    about: 'Product Managers bridge developer teams, design teams, and marketing to build successful product features.',
    dayToDay: 'Write product requirement documents (PRD), run scrum sprints, check user analytics metrics.',
    packageText: '₹12L - ₹45L per annum average starting.',
    demandText: 'High demand (+22% growth).',
    whoShouldChoose: 'Students with solid leadership capabilities, business systems overview, and product curiosity.',
    growthText: 'Associate PM ➔ Product Manager ➔ VP of Product.',
    projects: ['Feature launch plan PRD', 'User churn analytics dashboard'],
    certifications: ['Product School Product Manager Certificate'],
    process: '1. Product design OA, 2. Metrics case study, 3. Leadership interview.',
    techStack: [
      { name: 'SQL', progress: 75, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-5', title: 'PRD & Feature definition', topics: ['User research methods', 'A/B testing plans', 'PRD structure'], completed: false, hours: 35 },
      { week: 'Week 6-10', title: 'Scrum Sprints & Agile', topics: ['Jira epic creation', 'Burndown chart guides', 'Product metrics'], completed: false, hours: 40 }
    ]
  },
  {
    id: 'business-analyst',
    title: 'Business Analyst',
    domain: 'design',
    description: 'Map business requirements, evaluate software specs, and run data checks.',
    salaryMin: 600000,
    salaryMax: 2000000,
    difficulty: 'Beginner',
    weeks: 12,
    progress: 0,
    hiringTrend: '+12%',
    companies: ['EY', 'Deloitte', 'Cognizant', 'Wipro'],
    about: 'Business Analysts document developer specifications, align client expectations, and run SQL queries.',
    dayToDay: 'Gather requirements, write specification sheets, draft process diagrams.',
    packageText: '₹6L - ₹20L average starting.',
    demandText: 'Steady hiring (+12% growth).',
    whoShouldChoose: 'Students who love documentation, database schemas, and client systems communication.',
    growthText: 'Business Analyst ➔ Analytics Architect ➔ Lead consultant.',
    projects: ['Business Systems Specs Document', 'Database Schema Migration Plan'],
    certifications: ['Certified Business Analysis Professional (CBAP)'],
    process: '1. Specification writing test, 2. Process flowchart OA, 3. Case discussion.',
    techStack: [
      { name: 'SQL', progress: 80, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-4', title: 'Requirement gathering methods', topics: ['User stories formatting', 'Process flowchart diagrams', 'Agile rules'], completed: false, hours: 30 },
      { week: 'Week 5-8', title: 'Data validation rules', topics: ['SQL filters', 'Aggregation query basics', 'UAT review'], completed: false, hours: 35 }
    ]
  },

  // ==========================================
  // DOMAIN 8: ENTERPRISE PLATFORMS (2 roles)
  // ==========================================
  {
    id: 'salesforce-dev',
    title: 'Salesforce Developer',
    domain: 'enterprise',
    description: 'Configure flows, write custom Apex triggers, and build Lightning components.',
    salaryMin: 600000,
    salaryMax: 2600000,
    difficulty: 'Intermediate',
    weeks: 16,
    progress: 0,
    hiringTrend: '+24%',
    companies: ['Accenture', 'Capgemini', 'TCS', 'Salesforce'],
    about: 'Salesforce Developers customize CRM objects, code triggers in Apex, and write client LWC pages.',
    dayToDay: 'Develop Apex triggers, construct custom flows, deploy sandbox change sets.',
    packageText: '₹6L - ₹26L starting package.',
    demandText: 'High demand (+24% growth).',
    whoShouldChoose: 'Students interested in CRM systems, workflow automation, and enterprise portals.',
    growthText: 'Salesforce Developer ➔ Technical Architect ➔ Principal CRM Director.',
    projects: ['Salesforce Custom Invoicing flow', 'Customer Portal Lightning Web Component'],
    certifications: ['Salesforce Certified Platform Developer I'],
    process: '1. Apex coding challenge, 2. Flow configuration OA, 3. CRM database interview.',
    techStack: [
      { name: 'SQL', progress: 80, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-5', title: 'Apex & object setup', topics: ['Custom fields', 'Apex triggers', 'SOQL queries'], completed: false, hours: 35 },
      { week: 'Week 6-10', title: 'LWC interface construction', topics: ['JS controllers', 'LWC HTML layouts', 'Change set deployments'], completed: false, hours: 40 }
    ]
  },
  {
    id: 'servicenow-dev',
    title: 'ServiceNow Developer',
    domain: 'enterprise',
    description: 'Configure service workflows, manage scripting schedules, and deploy integrations.',
    salaryMin: 650000,
    salaryMax: 2800000,
    difficulty: 'Intermediate',
    weeks: 16,
    progress: 0,
    hiringTrend: '+22%',
    companies: ['ServiceNow', 'Infosys', 'EY', 'PwC'],
    about: 'ServiceNow Developers customize service catalog workflows, construct server scripts, and balance security rules.',
    dayToDay: 'Write service portal widgets, configure workflow triggers, script REST integrations.',
    packageText: '₹6.5L - ₹28L starting.',
    demandText: 'Strong demand (+22% growth).',
    whoShouldChoose: 'Engineers who love enterprise service portals and corporate operations automation.',
    growthText: 'ServiceNow Developer ➔ Solutions consultant ➔ Enterprise platform VP.',
    projects: ['Corporate Incident Recovery workflow', 'Client Service Portal Widget'],
    certifications: ['ServiceNow Certified Application Developer'],
    process: '1. ServiceNow scripting test, 2. Catalog design OA, 3. Systems review.',
    techStack: [
      { name: 'SQL', progress: 75, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-5', title: 'Service portal widgets setup', topics: ['ServiceNow JS APIs', 'Business Rules', 'Client scripts'], completed: false, hours: 35 },
      { week: 'Week 6-10', title: 'Workflow orchestration plans', topics: ['Flow designer', 'REST integration triggers', 'Update sets deployments'], completed: false, hours: 40 }
    ]
  },

  // ==========================================
  // DOMAIN 9: EMERGING TECHNOLOGIES (2 roles)
  // ==========================================
  {
    id: 'blockchain-dev',
    title: 'Blockchain Developer',
    domain: 'emerging',
    description: 'Build smart contracts in Solidity, design token systems, and integrate Web3 providers.',
    salaryMin: 1000000,
    salaryMax: 4500000,
    difficulty: 'Advanced',
    weeks: 20,
    progress: 0,
    hiringTrend: '+28%',
    companies: ['Polygon', 'Ethereum', 'Coinbase', 'ConsenSys'],
    about: 'Blockchain Developers design decentralized code loops, compile smart contracts, and balance security rules.',
    dayToDay: 'Write Solidity contracts, audit deployment cost tokens, connect Web3 JS script provider endpoints.',
    packageText: '₹10L - ₹45L per annum starting package.',
    demandText: 'High demand (+28% growth).',
    whoShouldChoose: 'Students interested in decentralized ledgers, encryption rules, and smart contract structures.',
    growthText: 'Blockchain Developer ➔ Web3 Lead Architect ➔ Principal security auditor.',
    projects: ['Decentralized Escrow Smart Contract', 'Token Minting Portal dashboard'],
    certifications: ['Certified Solidity Developer'],
    process: '1. Solidity coding test, 2. Smart contract audit OA, 3. Protocol security screen.',
    techStack: [
      { name: 'Docker', progress: 70, logo: 'Dk', link: 'https://www.geeksforgeeks.org/introduction-to-docker/' },
      { name: 'SQL', progress: 70, logo: 'Sq', link: 'https://www.geeksforgeeks.org/sql-tutorial/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-5', title: 'Cryptographic hash concepts', topics: ['Merkle trees', 'Asymmetric keys', 'UTXO logs'], completed: false, hours: 40 },
      { week: 'Week 6-10', title: 'Solidity & Hardhat setups', topics: ['Solidity syntax', 'Token standards ERC20/721', 'Contract testing scripts'], completed: false, hours: 45 }
    ]
  },
  {
    id: 'iot-engineer',
    title: 'IoT & Embedded Systems Engineer',
    domain: 'emerging',
    description: 'Write firmware in C/C++, calibrate hardware registers, and handle sensor messaging.',
    salaryMin: 700000,
    salaryMax: 2800000,
    difficulty: 'Advanced',
    weeks: 22,
    progress: 0,
    hiringTrend: '+18%',
    companies: ['Bosch', 'Intel', 'Samsung', 'ARM'],
    about: 'IoT Engineers build device telemetry scripts, handle sensor configurations, and deploy embedded microcontrollers.',
    dayToDay: 'Write C++ firmware, debug SPI communication buses, read data sheets, test sensor networks.',
    packageText: '₹7L - ₹28L average starting package.',
    demandText: 'Growing demand (+18% growth).',
    whoShouldChoose: 'Engineers who love firmware development, hardware boards, and physical computing.',
    growthText: 'IoT Developer ➔ Embedded Lead Architect ➔ principal hardware engineer.',
    projects: ['LIDAR Sensor driver driver', 'MQTT Telemetry aggregator client'],
    certifications: ['ARM Embedded Systems Specialist'],
    process: '1. C register programming test, 2. Hardware protocol OA, 3. Interface review.',
    techStack: [
      { name: 'Python', progress: 80, logo: 'Py', link: 'https://www.geeksforgeeks.org/python-programming-language/' },
      { name: 'Docker', progress: 60, logo: 'Dk', link: 'https://www.geeksforgeeks.org/introduction-to-docker/' }
    ],
    roadmapSteps: [
      { week: 'Week 1-5', title: 'C firmware & registers', topics: ['Pointers math', 'Interrupt routines', 'Register mapping sheets'], completed: false, hours: 40 },
      { week: 'Week 6-12', title: 'Hardware I/O protocols', topics: ['I2C communications', 'SPI transfers', 'MQTT networks'], completed: false, hours: 45 }
    ]
  }
];
