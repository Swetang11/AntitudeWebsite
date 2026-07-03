import type { Service, Research, Blog, News, Job, Partner, Testimonial, Statistic, TeamMember, FAQ, SystemActivity, LearnItem } from '../../types';

export const services: Service[] = [
  // AI Services
  {
    id: '1',
    title: 'AI Consulting',
    slug: 'ai-consulting',
    shortDescription: 'Strategic guidance on AI adoption and implementation.',
    fullDescription: 'Our AI Consulting services help you navigate the complex landscape of artificial intelligence. We assess your readiness, build strategic roadmaps, and identify high-value use cases for your business.',
    category: 'AI Services',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Readiness Assessment', 'Strategic Roadmapping', 'Use Case Identification', 'ROI Analysis'],
    benefits: ['Clear AI strategy', 'Mitigate implementation risks', 'Maximize ROI', 'Competitive advantage']
  },
  {
    id: '2',
    title: 'GenAI Solutions',
    slug: 'genai-solutions',
    shortDescription: 'Custom Generative AI solutions tailored to your business needs.',
    fullDescription: 'Leverage the power of Generative AI to automate content creation, enhance customer interactions, and unlock new capabilities with large language models tailored for your enterprise.',
    category: 'AI Services',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Custom LLM Fine-tuning', 'RAG Implementations', 'Content Generation Pipelines', 'Enterprise Integration'],
    benefits: ['Accelerate content creation', 'Enhance customer service', 'Improve employee productivity', 'Secure data privacy']
  },
  {
    id: '3',
    title: 'Chatbots',
    slug: 'chatbots',
    shortDescription: 'Intelligent conversational agents for customer support and internal use.',
    fullDescription: 'Deploy advanced conversational AI chatbots that understand context, resolve issues autonomously, and provide a seamless human-like experience for your users 24/7.',
    category: 'AI Services',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Contextual Understanding', 'Multi-channel Deployment', 'Human Handoff', 'Analytics Dashboard'],
    benefits: ['24/7 Availability', 'Reduce support costs', 'Instant resolutions', 'Scalable customer service']
  },
  {
    id: '4',
    title: 'Predictive Analytics',
    slug: 'predictive-analytics',
    shortDescription: 'Forecast trends and make data-driven decisions with predictive models.',
    fullDescription: 'Turn historical data into future insights. Our predictive analytics solutions help you anticipate market shifts, forecast demand, and identify risks before they happen.',
    category: 'AI Services',
    image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Demand Forecasting', 'Risk Assessment', 'Customer Churn Prediction', 'Inventory Optimization'],
    benefits: ['Proactive decision making', 'Optimize resource allocation', 'Reduce operational costs', 'Increase revenue']
  },

  // Software Development
  {
    id: '5',
    title: 'Web Development',
    slug: 'web-development',
    shortDescription: 'Custom, scalable, and secure web applications.',
    fullDescription: 'We build modern web applications using the latest technologies. From responsive single-page applications to complex enterprise portals, we ensure high performance and great user experiences.',
    category: 'Software Development',
    image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Responsive Design', 'Progressive Web Apps (PWA)', 'API Integration', 'Performance Optimization'],
    benefits: ['Global reach', 'Enhanced user engagement', 'Cross-platform compatibility', 'Scalable architecture']
  },
  {
    id: '6',
    title: 'Mobile Development',
    slug: 'mobile-development',
    shortDescription: 'Native and cross-platform mobile app development.',
    fullDescription: 'Deliver exceptional mobile experiences on both iOS and Android platforms. We build intuitive, fast, and feature-rich mobile applications tailored to your target audience.',
    category: 'Software Development',
    image: 'https://images.pexels.com/photos/1092671/pexels-photo-1092671.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['iOS and Android Native', 'React Native / Flutter', 'UI/UX Design', 'App Store Deployment'],
    benefits: ['Reach mobile users', 'High performance', 'Native capabilities', 'Offline support']
  },
  {
    id: '7',
    title: 'Enterprise Applications',
    slug: 'enterprise-applications',
    shortDescription: 'Robust software solutions for complex enterprise operations.',
    fullDescription: 'Streamline your core business processes with custom enterprise applications. We design secure, scalable, and integrated systems that improve efficiency and collaboration across your organization.',
    category: 'Software Development',
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['ERP & CRM Integration', 'Microservices Architecture', 'Legacy Modernization', 'Cloud-Native Development'],
    benefits: ['Streamline operations', 'Improve collaboration', 'Enhanced security', 'Future-proof technology']
  },

  // Quality Engineering
  {
    id: '8',
    title: 'Functional Testing',
    slug: 'functional-testing',
    shortDescription: 'Ensure your software works exactly as intended.',
    fullDescription: 'Comprehensive functional testing to verify that every feature of your application operates according to specifications, ensuring a flawless end-user experience.',
    category: 'Quality Engineering',
    image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Requirement Analysis', 'Test Case Design', 'Manual Execution', 'Defect Tracking'],
    benefits: ['Fewer production bugs', 'Improved software quality', 'Better user satisfaction', 'Reduced rework costs']
  },
  {
    id: '9',
    title: 'Automation Testing',
    slug: 'automation-testing',
    shortDescription: 'Accelerate testing cycles with robust automation frameworks.',
    fullDescription: 'Speed up your release cycles without compromising quality. We build robust automation frameworks for web, mobile, and API testing to ensure continuous quality delivery.',
    category: 'Quality Engineering',
    image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['CI/CD Integration', 'Framework Development', 'Cross-browser Testing', 'API Automation'],
    benefits: ['Faster time-to-market', 'Higher test coverage', 'Reduced manual effort', 'Consistent execution']
  },
  {
    id: '10',
    title: 'Performance Testing',
    slug: 'performance-testing',
    shortDescription: 'Ensure your applications can handle peak loads.',
    fullDescription: 'Identify bottlenecks and ensure your software performs optimally under high traffic. We simulate real-world usage to guarantee stability and fast response times.',
    category: 'Quality Engineering',
    image: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Load Testing', 'Stress Testing', 'Scalability Analysis', 'Performance Tuning'],
    benefits: ['Prevent system crashes', 'Ensure scalability', 'Improve user retention', 'Optimize infrastructure costs']
  },
  {
    id: '11',
    title: 'AI Testing',
    slug: 'ai-testing',
    shortDescription: 'Specialized testing for AI and Machine Learning models.',
    fullDescription: 'Validate the accuracy, fairness, and reliability of your AI models. We provide specialized testing methodologies to ensure your intelligent systems behave predictably and ethically.',
    category: 'Quality Engineering',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Model Validation', 'Bias Detection', 'Data Quality Checks', 'Edge Case Simulation'],
    benefits: ['Reliable AI outputs', 'Mitigate ethical risks', 'Regulatory compliance', 'Build user trust']
  }
];

export const research: Research[] = [
  {
    id: '1',
    title: 'Advances in Large Language Models: A Comprehensive Review',
    slug: 'advances-large-language-models',
    summary: 'This research paper provides a comprehensive review of recent advances in large language models (LLMs), including transformer architectures, training methodologies, and emerging applications.',
    authors: ['Dr. Sarah Chen', 'Dr. Michael Roberts', 'Dr. Emily Watson'],
    publishDate: '2024-01-15',
    category: 'AI Research',
    tags: ['LLM', 'Transformers', 'NLP', 'AI'],
    pdfUrl: '/papers/llm-review.pdf',
    imageUrl: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400',
    readTime: 25,
    status: 'published',
  },
  {
    id: '2',
    title: 'Securing Cloud-Native Applications: Best Practices',
    slug: 'securing-cloud-native-applications',
    summary: 'A detailed analysis of security best practices for cloud-native applications, covering container security, microservices architecture, and zero-trust frameworks.',
    authors: ['Dr. James Mitchell', 'Anna Kowalski'],
    publishDate: '2024-02-20',
    category: 'Cybersecurity',
    tags: ['Cloud Security', 'DevSecOps', 'Containers'],
    pdfUrl: '/papers/cloud-security.pdf',
    imageUrl: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=400',
    readTime: 18,
    status: 'published',
  },
  {
    id: '3',
    title: 'Data Pipeline Optimization for Real-Time Analytics',
    slug: 'data-pipeline-optimization',
    summary: 'This paper explores techniques for optimizing data pipelines to support real-time analytics workloads, reducing latency while maintaining data quality and consistency.',
    authors: ['Dr. David Park', 'Lisa Chen', 'Robert Johnson'],
    publishDate: '2024-03-10',
    category: 'Data Science',
    tags: ['Data Engineering', 'Stream Processing', 'Analytics'],
    pdfUrl: '/papers/data-pipelines.pdf',
    imageUrl: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=400',
    readTime: 20,
    status: 'published',
  },
];

export const blogs: Blog[] = [
  {
    id: '1',
    title: '5 Ways AI is Transforming Enterprise Operations',
    slug: 'ai-transforming-enterprise-operations',
    excerpt: 'Discover how artificial intelligence is revolutionizing business operations across industries.',
    content: 'Artificial intelligence is no longer a futuristic concept—it\'s transforming how enterprises operate today...',
    author: { id: '1', name: 'Sarah Chen', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100', role: 'AI Research Lead', bio: 'AI researcher with 10+ years experience' },
    publishDate: '2024-06-15',
    category: 'Artificial Intelligence',
    tags: ['AI', 'Enterprise', 'Automation'],
    readTime: 8,
    imageUrl: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: '2',
    title: 'Building a Zero-Trust Security Architecture',
    slug: 'zero-trust-security-architecture',
    excerpt: 'Learn the principles of zero-trust security and how to implement it in your organization.',
    content: 'The traditional perimeter-based security model is no longer sufficient in today\'s complex threat landscape...',
    author: { id: '2', name: 'James Mitchell', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100', role: 'Security Architect', bio: 'Cybersecurity expert' },
    publishDate: '2024-06-10',
    category: 'Cybersecurity',
    tags: ['Security', 'Zero-Trust', 'Architecture'],
    readTime: 12,
    imageUrl: 'https://images.pexels.com/photos/60504/security-hacker-person-hoodie-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: '3',
    title: 'Cloud Cost Optimization Strategies That Work',
    slug: 'cloud-cost-optimization-strategies',
    excerpt: 'Practical strategies to reduce your cloud spending without sacrificing performance.',
    content: 'As organizations scale their cloud infrastructure, managing costs becomes increasingly critical...',
    author: { id: '3', name: 'Emily Watson', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100', role: 'Cloud Solutions Architect', bio: 'Cloud infrastructure specialist' },
    publishDate: '2024-06-05',
    category: 'Cloud Computing',
    tags: ['Cloud', 'Cost Optimization', 'FinOps'],
    readTime: 10,
    imageUrl: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: '4',
    title: 'The Future of Work: AI Assistants and Automation',
    slug: 'future-of-work-ai-assistants',
    excerpt: 'Exploring how AI assistants are changing the workplace and what it means for employees.',
    content: 'The workplace is undergoing a fundamental transformation driven by AI and automation technologies...',
    author: { id: '1', name: 'Sarah Chen', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100', role: 'AI Research Lead', bio: 'AI researcher with 10+ years experience' },
    publishDate: '2024-05-28',
    category: 'Artificial Intelligence',
    tags: ['AI', 'Future of Work', 'Automation'],
    readTime: 9,
    imageUrl: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export const news: News[] = [
  {
    id: '1',
    title: 'Antitude Corporate Announces Strategic Partnership with GlobalTech',
    slug: 'strategic-partnership-globaltech',
    excerpt: 'A new partnership will accelerate AI innovation and expand our global reach.',
    content: 'We are thrilled to announce a strategic partnership with GlobalTech that will combine our AI expertise with their industry solutions...',
    author: { id: '4', name: 'Marketing Team', avatar: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=100', role: 'Corporate Communications', bio: '' },
    publishDate: '2024-06-20',
    category: 'Partnership',
    imageUrl: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true,
  },
  {
    id: '2',
    title: 'Antitude Recognized as Leader in AI Innovation Awards 2024',
    slug: 'ai-innovation-awards-2024',
    excerpt: 'Our team received top honors for breakthrough contributions to enterprise AI solutions.',
    content: 'For the third consecutive year, Antitude Corporate has been recognized as a leader in the AI Innovation Awards...',
    author: { id: '4', name: 'Marketing Team', avatar: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=100', role: 'Corporate Communications', bio: '' },
    publishDate: '2024-06-12',
    category: 'Awards',
    imageUrl: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false,
  },
  {
    id: '3',
    title: 'Expanding Our Global Presence: New Office in Singapore',
    slug: 'new-office-singapore',
    excerpt: 'Opening our newest regional headquarters to serve APAC clients better.',
    content: 'Today we announced the opening of our new regional headquarters in Singapore, marking a significant milestone in our global expansion...',
    author: { id: '4', name: 'Marketing Team', avatar: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=100', role: 'Corporate Communications', bio: '' },
    publishDate: '2024-05-30',
    category: 'Expansion',
    imageUrl: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false,
  },
];

export const jobs: Job[] = [
  {
    id: '1',
    title: 'Senior AI Engineer',
    slug: 'senior-ai-engineer',
    department: 'Engineering',
    location: 'San Francisco, CA',
    type: 'full-time',
    level: 'senior',
    description: 'Join our AI team to build next-generation machine learning solutions for enterprise clients.',
    requirements: ['5+ years of ML/AI experience', 'Strong Python and TensorFlow/PyTorch skills', 'Experience with large language models', 'PhD or MS in CS/ML preferred'],
    responsibilities: ['Design and implement ML models', 'Collaborate with product teams', 'Mentor junior engineers', 'Contribute to research publications'],
    benefits: ['Competitive salary', 'Equity package', 'Remote flexibility', 'Conference budget'],
    salaryRange: '$180K - $250K',
    postedDate: '2024-06-01',
  },
  {
    id: '2',
    title: 'Cloud Solutions Architect',
    slug: 'cloud-solutions-architect',
    department: 'Engineering',
    location: 'Remote',
    type: 'full-time',
    level: 'senior',
    description: 'Lead cloud architecture design and implementation for enterprise clients.',
    requirements: ['7+ years of cloud experience', 'AWS/Azure certifications', 'Experience with Kubernetes and microservices', 'Strong communication skills'],
    responsibilities: ['Design cloud architectures', 'Lead migration projects', 'Create technical documentation', 'Client presentations'],
    benefits: ['Remote-first', 'Flexible hours', 'Learning budget', 'Health benefits'],
    salaryRange: '$160K - $220K',
    postedDate: '2024-05-28',
  },
  {
    id: '3',
    title: 'Product Manager - AI Platform',
    slug: 'product-manager-ai-platform',
    department: 'Product',
    location: 'San Francisco, CA',
    type: 'full-time',
    level: 'mid',
    description: 'Drive the product strategy for our AI platform serving enterprise customers.',
    requirements: ['4+ years of PM experience', 'Technical background in AI/ML', 'B2B product experience', 'Strong analytical skills'],
    responsibilities: ['Define product roadmap', 'Work with engineering teams', 'Gather customer feedback', 'Drive product launches'],
    benefits: ['Competitive salary', 'Equity package', 'Hybrid work', 'Professional development'],
    postedDate: '2024-06-05',
  },
];

export const partners: Partner[] = [
  {
    id: '1',
    name: 'AWS',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
    description: 'Premier consulting partner for AWS cloud solutions.',
    website: 'https://aws.amazon.com',
    partnershipType: 'technology',
    status: 'active',
  },
  {
    id: '2',
    name: 'Microsoft Azure',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
    description: 'Advanced partner for Azure cloud and AI services.',
    website: 'https://azure.microsoft.com',
    partnershipType: 'technology',
    status: 'active',
  },
  {
    id: '3',
    name: 'NVIDIA',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Nvidia_logo.svg',
    description: 'Strategic partner for GPU computing and AI infrastructure.',
    website: 'https://nvidia.com',
    partnershipType: 'technology',
    status: 'active',
  },
  {
    id: '4',
    name: 'Stanford AI Lab',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/Stanford_Cardinal_logo.svg',
    description: 'Research collaboration for advancing AI technologies.',
    website: 'https://ai.stanford.edu',
    partnershipType: 'research',
    status: 'active',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: 'Antitude Corporate transformed our operations with their AI solutions. We saw a 40% improvement in efficiency within the first quarter.',
    author: 'John Richardson',
    role: 'CTO',
    company: 'Fortune 500 Retailer',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
  {
    id: '2',
    quote: 'Their cloud migration expertise helped us move to AWS seamlessly. The team\'s technical depth and professionalism exceeded our expectations.',
    author: 'Maria Santos',
    role: 'VP of Engineering',
    company: 'Global Financial Services',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
  {
    id: '3',
    quote: 'The cybersecurity team identified vulnerabilities we didn\'t know existed. Their proactive approach has been invaluable.',
    author: 'David Kim',
    role: 'CISO',
    company: 'Healthcare Technology Inc.',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
];

export const statistics: Statistic[] = [
  { id: '1', value: '500', label: 'Enterprise Clients', suffix: '+' },
  { id: '2', value: '98', label: 'Client Retention Rate', suffix: '%' },
  { id: '3', value: '150', label: 'AI Models Deployed', suffix: '+' },
  { id: '4', value: '24', label: 'Countries Served', suffix: '' },
];

export const team: TeamMember[] = [
  {
    id: '1',
    name: 'Dr. Sarah Chen',
    role: 'CEO & Co-Founder',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300',
    bio: 'Former Stanford AI Lab researcher with 15+ years of experience in enterprise technology.',
    linkedin: 'https://linkedin.com',
  },
  {
    id: '2',
    name: 'James Mitchell',
    role: 'CTO',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300',
    bio: 'Previously led engineering at major tech companies. Expert in distributed systems.',
    linkedin: 'https://linkedin.com',
  },
  {
    id: '3',
    name: 'Emily Watson',
    role: 'Chief Product Officer',
    image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300',
    bio: 'Product leader with experience at Google and Microsoft. Focused on AI products.',
    linkedin: 'https://linkedin.com',
  },
  {
    id: '4',
    name: 'Robert Johnson',
    role: 'Head of Research',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300',
    bio: 'PhD in Computer Science. Published researcher with 50+ papers.',
    linkedin: 'https://linkedin.com',
  },
];

export const faqs: FAQ[] = [
  {
    id: '1',
    question: 'What industries does Antitude Corporate serve?',
    answer: 'We serve clients across multiple industries including financial services, healthcare, retail, manufacturing, and technology. Our solutions are tailored to meet industry-specific requirements and compliance standards.',
    category: 'general',
  },
  {
    id: '2',
    question: 'How long does a typical AI implementation take?',
    answer: 'Implementation timelines vary based on project scope and complexity. A typical AI project takes 3-6 months from discovery to deployment, with ongoing optimization thereafter.',
    category: 'services',
  },
  {
    id: '3',
    question: 'Do you offer support after implementation?',
    answer: 'Yes, we provide comprehensive post-implementation support including monitoring, maintenance, and optimization services. Our dedicated support team is available 24/7 for critical issues.',
    category: 'services',
  },
  {
    id: '4',
    question: 'What is your pricing model?',
    answer: 'We offer flexible pricing models including fixed-price projects, time and materials, and retainer agreements. We work with clients to find a model that fits their budget and needs.',
    category: 'general',
  },
];

export const systemActivities: SystemActivity[] = [
  {
    id: '1',
    type: 'content',
    message: 'Approved new blog post "AI in Enterprise"',
    user: 'Sarah Admin',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    status: 'success'
  },
  {
    id: '2',
    type: 'security',
    message: 'Failed login attempt from unknown IP',
    user: 'System',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    status: 'warning'
  },
  {
    id: '3',
    type: 'user',
    message: 'Created new Marketing Manager role',
    user: 'David Admin',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    status: 'info'
  },
  {
    id: '4',
    type: 'system',
    message: 'Automated database backup completed',
    user: 'System',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    status: 'success'
  },
  {
    id: '5',
    type: 'content',
    message: 'Published Q3 Research Report',
    user: 'Emily Content',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    status: 'success'
  }
];

export const learnItems: LearnItem[] = [
  ...blogs.map(b => ({ ...b, type: 'blog' as const })),
  {
    id: 'l1',
    type: 'tutorial',
    title: 'Getting Started with Enterprise AI',
    slug: 'getting-started-enterprise-ai',
    excerpt: 'A comprehensive step-by-step tutorial for implementing AI in your enterprise workflow.',
    content: 'Tutorial content goes here...',
    author: { id: '1', name: 'Sarah Chen', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100', role: 'AI Research Lead', bio: 'AI researcher' },
    publishDate: '2024-06-25',
    category: 'Artificial Intelligence',
    tags: ['AI', 'Enterprise', 'Beginner'],
    readTime: 15,
    imageUrl: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'l2',
    type: 'video',
    title: 'Zero-Trust Architecture Explained',
    slug: 'zero-trust-architecture-video',
    excerpt: 'A 10-minute explainer video on moving to a zero-trust model.',
    content: 'Video description goes here...',
    author: { id: '2', name: 'James Mitchell', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100', role: 'Security Architect', bio: 'Cybersecurity expert' },
    publishDate: '2024-06-20',
    category: 'Cybersecurity',
    tags: ['Security', 'Zero-Trust', 'Architecture', 'Video'],
    readTime: 10,
    imageUrl: 'https://images.pexels.com/photos/60504/security-hacker-person-hoodie-60504.jpeg?auto=compress&cs=tinysrgb&w=800',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
  },
  {
    id: 'l3',
    type: 'course',
    title: 'Cloud Cost Optimization Masterclass',
    slug: 'cloud-cost-optimization-course',
    excerpt: 'A full course on saving costs across AWS, Azure, and Google Cloud.',
    content: 'Course details go here...',
    author: { id: '3', name: 'Emily Watson', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100', role: 'Cloud Solutions Architect', bio: 'Cloud infrastructure specialist' },
    publishDate: '2024-06-10',
    category: 'Cloud Computing',
    tags: ['Cloud', 'Cost Optimization', 'Course'],
    readTime: 120,
    imageUrl: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=800',
    courseLink: 'https://example.com/course'
  },
  {
    id: 'l4',
    type: 'guide',
    title: 'The Ultimate Guide to Data Engineering',
    slug: 'ultimate-guide-data-engineering',
    excerpt: 'Everything you need to know about setting up modern data pipelines.',
    content: 'Guide content goes here...',
    author: { id: '1', name: 'Sarah Chen', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100', role: 'AI Research Lead', bio: 'AI researcher' },
    publishDate: '2024-06-05',
    category: 'Data Science',
    tags: ['Data', 'Engineering', 'Guide'],
    readTime: 45,
    imageUrl: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

