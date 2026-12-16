// Every fact on the site comes from the resume. Edit here, not in components.

export const person = {
  name: 'Malik Abdullah Awan',
  partNo: 'MAA-26',
  role: 'Forward Deployed Engineer',
  focus: 'Full-stack systems · Applied AI',
  location: 'Islamabad, Pakistan',
  email: 'muhammadabdullahasif1074@gmail.com',
  github: 'https://github.com/MALIKABDULLAHAWAN',
  githubHandle: 'MALIKABDULLAHAWAN',
  linkedin: 'https://linkedin.com/in/malikabdullahawan-ai',
  linkedinHandle: 'malikabdullahawan-ai',
  resume: `${import.meta.env.BASE_URL}Malik_Abdullah_Awan_Resume.pdf`,
  revision: 'Rev 2026.12',
}

export const description =
  'I build whole systems and ship them. As the sole engineer at DSIT I took KarFest, a live-bidding marketplace, from first commit to deployment in three weeks. Before that: multi-agent LLM pipelines, RAG endpoints, in-browser computer vision and audio deepfake detection. BS Artificial Intelligence, GIKI, 2026.'

export const features = [
  'Owns a product end to end as the sole engineer: backend, three frontends, deployment',
  'NestJS, PostgreSQL and Prisma at scale: 327 endpoints over 78 models',
  'Real-time systems: Socket.IO live bidding, Redis / BullMQ job queues',
  'Test discipline: 2,300+ automated tests with Vitest and Playwright',
  'Applied AI: multi-agent LLM pipelines, RAG, prompt engineering',
  'Computer vision and audio ML, from in-browser WebGL inference to CNN / LSTM models',
  'Infrastructure as code: Terraform, Ansible, Docker, Jenkins on AWS',
]

// Specifications table. All values from the resume.
export const specs = [
  { param: 'API endpoints', cond: 'KarFest backend, NestJS', value: '327', unit: '' },
  { param: 'Data models', cond: 'Prisma on PostgreSQL', value: '78', unit: '' },
  { param: 'Automated tests', cond: 'Vitest + Playwright', value: '2,300+', unit: '' },
  { param: 'Frontends delivered', cond: 'React, TypeScript monorepo', value: '3', unit: '' },
  { param: 'Time to production', cond: 'Sole engineer, first commit to deploy', value: '3', unit: 'weeks' },
  { param: 'Agents per research run', cond: 'Multi-agent RAG pipeline', value: '7', unit: '' },
  { param: 'Deepfake detection accuracy', cond: '6,700+ Urdu audio files, test set', value: '96', unit: '%' },
]

// KarFest system block diagram (the hero's interactive figure).
// x/y/w/h are in a 640 x 420 viewBox.
export const karfest = {
  blocks: [
    { id: 'buyer', label: 'Buyer app', sub: 'React · webview', x: 20, y: 30, w: 150, h: 56, group: 'client',
      note: 'Buyer frontend inside the SuperApp Pakistan webview: browse listings, place live bids, pick up with a QR code.' },
    { id: 'vendor', label: 'Vendor store', sub: 'React', x: 20, y: 182, w: 150, h: 56, group: 'client',
      note: 'Vendor storefronts: create listings and run sales that open for live bidding.' },
    { id: 'admin', label: 'Admin console', sub: 'React', x: 20, y: 334, w: 150, h: 56, group: 'client',
      note: 'Admin console to run the marketplace: users, vendors, listings, sales.' },
    { id: 'api', label: 'NestJS API', sub: '327 endpoints · JWT', x: 245, y: 150, w: 150, h: 120, group: 'core',
      note: 'One NestJS backend serving all three frontends: 327 REST endpoints, JWT auth, the full sale flow from listing to bidding to QR pick-up, and a payment module ready for gateway integration.' },
    { id: 'ws', label: 'Socket.IO', sub: 'live bidding', x: 245, y: 30, w: 150, h: 56, group: 'core',
      note: 'Socket.IO pushes every bid to everyone in the room in real time.' },
    { id: 'pg', label: 'PostgreSQL', sub: 'Prisma · 78 models', x: 470, y: 150, w: 150, h: 56, group: 'data',
      note: 'PostgreSQL with 78 Prisma models.' },
    { id: 'redis', label: 'Redis / BullMQ', sub: 'background jobs', x: 470, y: 30, w: 150, h: 56, group: 'data',
      note: 'Redis-backed BullMQ queues run jobs outside the request path.' },
    { id: 's3', label: 'S3', sub: 'object storage', x: 470, y: 270, w: 150, h: 56, group: 'data',
      note: 'S3 holds listing images and uploaded files.' },
  ],
  links: [
    ['buyer', 'api'], ['vendor', 'api'], ['admin', 'api'],
    ['buyer', 'ws'], ['ws', 'api'],
    ['api', 'pg'], ['api', 'redis'], ['api', 's3'],
  ],
}

export const experience = [
  {
    rev: 'B',
    date: 'Oct 2026 – Present',
    org: 'DSIT',
    place: 'Islamabad',
    role: 'Forward Deployed Engineer',
    points: [
      'Sole engineer on KarFest, a buyer/seller marketplace with live bidding, vendor stores and an admin console for the SuperApp Pakistan webview, built in 3 weeks with Claude-assisted development.',
      'Week one: a working system. Week two: adapted to new customer requirements. Week three: deployment and bug fixing.',
      'NestJS + PostgreSQL backend with 327 API endpoints and 78 Prisma models, Socket.IO real-time bidding, Redis/BullMQ jobs, JWT auth and S3 storage, plus 3 React frontends in a TypeScript monorepo.',
      'Full sale flow from listing to bidding to QR pick-up, with a payment module ready for gateway integration, covered by 2,300+ automated tests (Vitest, Playwright).',
    ],
  },
  {
    rev: 'A',
    date: 'Jun 2025 – Jul 2025',
    org: 'Smart Computing',
    place: 'Hybrid',
    role: 'Web & AI Engineering Intern',
    points: [
      'Engineered multi-agent LLM workflows into web apps, automating query processing and task execution.',
      'Developed full-stack web modules with FastAPI and React across agile sprint cycles.',
      'Implemented RAG-grounded GenAI endpoints with structured prompt engineering, reducing domain-specific hallucinations.',
    ],
  },
]

export const education = {
  school: 'Ghulam Ishaq Khan Institute of Engineering Sciences & Technology (GIKI)',
  place: 'Topi, Pakistan',
  degree: 'Bachelor of Science in Artificial Intelligence',
  date: 'Sep 2022 – Jun 2026',
}

// Application notes. `pipeline` is the flow drawn by <Pipeline/>: each stage is a box, left to right.
export const projects = [
  {
    id: 'AN-01',
    title: 'Autonomous Multi-Agent Research System',
    stack: ['Python', 'Groq (Llama 3.1)', 'ChromaDB', 'LangChain', 'AsyncIO'],
    summary:
      'A 7-agent pipeline that gathers and cross-references live web sources and writes a structured research report with full citations.',
    points: [
      'Seven agents split the work: gather live web sources, cross-reference them, synthesize a cited report.',
      'ChromaDB dense-vector RAG layer with cosine-similarity retrieval.',
      'AsyncIO concurrency runs retrieval in parallel instead of request by request.',
    ],
    pipeline: [
      { label: 'Question', sub: 'input' },
      { label: '7 agents', sub: 'Llama 3.1 on Groq' },
      { label: 'ChromaDB', sub: 'cosine retrieval' },
      { label: 'Report', sub: 'fully cited' },
    ],
    repo: 'https://github.com/MALIKABDULLAHAWAN/Autonomous-Research-Agents-System',
  },
  {
    id: 'AN-02',
    title: 'Dhyan: Multimodal Edge-AI Therapeutic Platform',
    stack: ['MediaPipe', 'face-api.js', 'WebGL', 'Web Workers', 'Django', 'React'],
    summary:
      'A therapeutic game that reads facial emotion and 3D hand pose inside the browser. Nothing biometric leaves the device.',
    points: [
      'Inference runs client-side on WebGL and Web Workers, with zero cloud dependency for biometric data.',
      'Fuses facial emotion recognition (face-api.js) with 3D hand tracking (MediaPipe Hands).',
      'An adaptive controller tunes game difficulty from the live signals.',
    ],
    pipeline: [
      { label: 'Camera', sub: 'on device' },
      { label: 'Web Workers', sub: 'face-api · MediaPipe' },
      { label: 'Difficulty', sub: 'adaptive control' },
      { label: 'Game', sub: 'React' },
    ],
    repo: 'https://github.com/MALIKABDULLAHAWAN/FYP',
    live: 'https://fyp-dhyan.vercel.app/',
  },
  {
    id: 'AN-03',
    title: 'CloudPulse: End-to-End DevOps CI/CD Pipeline',
    stack: ['AWS EC2', 'Terraform', 'Ansible', 'Docker', 'Jenkins', 'FastAPI', 'Redis'],
    summary:
      'Infrastructure as code from an empty AWS account to a running 3-tier app, with every image built and deployed by Jenkins.',
    points: [
      'Terraform provisions the EC2 infrastructure; Ansible playbooks install Docker and Jenkins.',
      '3-tier microservices: FastAPI API, React frontend, Redis worker.',
      'Jenkins pipeline builds images, pushes them to Docker Hub and deploys the containers.',
    ],
    pipeline: [
      { label: 'Terraform', sub: 'EC2' },
      { label: 'Ansible', sub: 'Docker · Jenkins' },
      { label: 'Jenkins', sub: 'build · push' },
      { label: 'Containers', sub: 'FastAPI · React · Redis' },
    ],
    repo: 'https://github.com/MALIKABDULLAHAWAN/cloudpulse-app',
  },
  {
    id: 'AN-04',
    title: 'Urdu Deepfake & Synthetic Voice Detection',
    stack: ['TensorFlow / Keras', 'CNN', 'LSTM', 'Librosa'],
    summary:
      'Deep-learning classifiers that tell synthetic Urdu speech from real speech, up to 96% test accuracy.',
    points: [
      'Dataset: 6,700+ audio files cut into 20,000+ segments.',
      'A CNN on spectrograms and an LSTM on MFCC sequences.',
      'Up to 96% accuracy on the held-out test set.',
    ],
    pipeline: [
      { label: 'Audio', sub: '20,000+ segments' },
      { label: 'Librosa', sub: 'spectrogram · MFCC' },
      { label: 'CNN / LSTM', sub: 'Keras' },
      { label: 'Real / fake', sub: 'up to 96%' },
    ],
    repo: 'https://github.com/MALIKABDULLAHAWAN/Urdu-Audio-DeepFake-Detection',
  },
]

export const moreProjects = [
  { title: 'DALL-E Clone', stack: 'React, Node.js, OpenAI API', repo: 'https://github.com/MALIKABDULLAHAWAN/dall_e_clone_with_mysql' },
  { title: 'AI Attendance System', stack: 'YOLOv8', repo: 'https://github.com/MALIKABDULLAHAWAN/-Yolo-Attendance-System' },
  { title: 'Face Recognition & Emotion Detection', stack: 'OpenCV, DNNs', repo: null },
]

export const skills = [
  { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'C++', 'SQL'] },
  { group: 'Web', items: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'NestJS', 'Socket.IO', 'PWA'] },
  { group: 'Backend & data', items: ['FastAPI', 'Flask', 'REST APIs', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'MySQL', 'SQLite'] },
  { group: 'Machine learning', items: ['TensorFlow', 'PyTorch', 'Scikit-Learn', 'CNNs', 'RNNs', 'LSTMs', 'Feature engineering'] },
  { group: 'Generative AI', items: ['OpenAI API', 'Groq API', 'RAG', 'LangChain', 'AI agents', 'Prompt engineering', 'Claude-assisted coding'] },
  { group: 'Computer vision', items: ['OpenCV', 'YOLOv8', 'MediaPipe', 'MobileNetV2', 'TensorFlow.js'] },
  { group: 'DevOps', items: ['Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'Ansible', 'Prometheus', 'Grafana', 'CI/CD'] },
  { group: 'Cloud & tools', items: ['AWS (EC2, S3, EKS)', 'Linux', 'Git', 'GitHub', 'pnpm', 'Turborepo'] },
]

export const leadership = [
  {
    org: 'Project TOPI, GIKI',
    role: 'Event Coordinator',
    date: '2025 – 2026',
    text: 'Directed 100+ volunteers across welfare drives that distributed essentials to 417 families, logging 1,000+ certified service hours.',
  },
  {
    org: 'GIKI Mathematical Society',
    role: 'Event Coordinator',
    date: '2025 – 2026',
    text: 'Organized academic competitions for 180+ participants, running full logistics with a 90-member student team.',
  },
]

// Table of contents. ids match section ids.
export const toc = [
  { id: 'features', n: '1', label: 'Features' },
  { id: 'specifications', n: '2', label: 'Specifications' },
  { id: 'revision-history', n: '3', label: 'Revision history' },
  { id: 'application-notes', n: '4', label: 'Application notes' },
  { id: 'interfaces', n: '5', label: 'Supported interfaces' },
  { id: 'field-record', n: '6', label: 'Field record' },
  { id: 'ordering', n: '7', label: 'Ordering information' },
]
