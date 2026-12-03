import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Compass, Map, BookOpen, Code2, Trophy, Bot, User, LayoutDashboard,
  Sparkles, ArrowRight, CheckCircle2, Circle, Clock, Target, Zap,
  Flame, Award, ExternalLink, Bookmark, BookmarkCheck, Filter, Search,
  Send, RefreshCw, ChevronRight, ChevronLeft, GraduationCap, Briefcase,
  Layers, Terminal, Cpu, ShieldCheck, AlertCircle, Menu, X, Play,
  TrendingUp, Calendar, GitBranch, FolderGit2, Star, Lightbulb,
  SlidersHorizontal, Check, Plus, RotateCcw, MessageSquare, FileText,
  BarChart3, Rocket, Brain, Eye
} from 'lucide-react';

// ============================================================================
// 1. CONSTANTS, INDIAN EDUCATION PATHWAYS & CURATED DEMONSTRATION DATA
// ============================================================================

const EDUCATION_LEVELS = [
  'Class 10',
  'Class 12 / Intermediate',
  'Diploma / Polytechnic',
  'Undergraduate (1st–2nd Year)',
  'Final-Year Student',
  'Fresher / Job Seeker'
];

const STREAMS_COURSES = [
  'MPC (Maths, Physics, Chemistry)',
  'BiPC (Biology, Physics, Chemistry)',
  'MEC (Maths, Economics, Commerce)',
  'CEC (Civics, Economics, Commerce)',
  'B.Tech / B.E. (CSE / AI / IT)',
  'B.Tech / B.E. (ECE / EEE / Mech)',
  'B.Sc (Computer Science / Data Science / Biotech)',
  'B.Com / BBA / Finance',
  'Other / Exploring'
];

const INTEREST_OPTIONS = [
  'Artificial Intelligence & ML',
  'Mathematics & Logic',
  'Software & Web Development',
  'Problem Solving & Algorithms',
  'Data Science & Analytics',
  'Finance & FinTech',
  'Product Design & UI/UX',
  'Cybersecurity & Cloud',
  'Biotechnology & Healthcare',
  'Entrepreneurship & Startups',
  'Robotics & IoT',
  'Business Strategy & Management'
];

const STRENGTH_OPTIONS = [
  'Analytical Thinking',
  'Mathematics',
  'Basic Python Programming',
  'Communication & Writing',
  'Visual & Creative Design',
  'Leadership & Teamwork',
  'Quick Self-Learner',
  'Attention to Detail',
  'Business & Numbers',
  'Scientific Research'
];

const CAREER_CATALOG = [
  {
    id: 'ai-engineer',
    title: 'AI & Machine Learning Engineer',
    category: 'Technology & AI',
    streams: ['MPC (Maths, Physics, Chemistry)', 'B.Tech / B.E. (CSE / AI / IT)', 'B.Sc (Computer Science / Data Science / Biotech)', 'Diploma / Polytechnic'],
    salaryRange: '₹8 LPA – ₹32+ LPA (Fresher to Mid)',
    demand: 'Explosive Growth',
    examsAndDegrees: 'Class 12 MPC → JEE Main/Advanced / State EAPCET / CUET → B.Tech in CSE/AI & ML or B.Sc Data Science',
    coreSkills: ['Python', 'Linear Algebra & Calculus', 'NumPy & Pandas', 'Machine Learning (Scikit-Learn)', 'Deep Learning (PyTorch)', 'Generative AI & LLMs', 'Git & Deployment'],
    description: 'Design, train, and deploy intelligent machine learning models, neural networks, and generative AI applications solving real-world problems.',
    futureOpportunities: 'GenAI Architect, NLP Research Engineer, Computer Vision Lead, AI Product Engineer across Bengaluru, Hyderabad, Pune & global remote roles.',
    alternatives: ['Data Scientist', 'Applied ML Researcher', 'AI Product Manager'],
    roadmapStages: [
      {
        stage: 1,
        title: 'Educational Foundation & Stream Alignment',
        duration: '2–3 Weeks (Ongoing)',
        altPath: 'If not in B.Tech CSE, pursue IIT Madras BS in Data Science alongside any degree.',
        nextStep: 'Strengthen Class 11–12 Vectors, Matrices, Probability, and Calculus fundamentals.',
        milestones: [
          { id: 'ai-1-1', text: 'Master Linear Algebra (Vectors, Matrices, Eigenvalues)', skill: 'Linear Algebra' },
          { id: 'ai-1-2', text: 'Complete Probability & Statistics for Data Science', skill: 'Probability & Stats' },
          { id: 'ai-1-3', text: 'Set up Python development environment (VS Code + Jupyter)', skill: 'Dev Environment' }
        ]
      },
      {
        stage: 2,
        title: 'Python Fluency & Algorithmic Thinking',
        duration: '4 Weeks',
        altPath: 'Use Google Colab on low-spec laptops without local GPU setup.',
        nextStep: 'Write clean modular Python functions, classes, and solve 30 array/hash-map problems.',
        milestones: [
          { id: 'ai-2-1', text: 'Python Syntax, Loops, Functions & OOP Basics', skill: 'Python Basics' },
          { id: 'ai-2-2', text: 'Data Structures: Lists, Dicts, Sets, Stacks & Queues', skill: 'Data Structures' },
          { id: 'ai-2-3', text: 'Solve 30 foundational logic problems on LeetCode/HackerRank', skill: 'Problem Solving' }
        ]
      },
      {
        stage: 3,
        title: 'Data Manipulation & Scientific Computing',
        duration: '3 Weeks',
        altPath: 'Practice directly on Indian public datasets (data.gov.in & Kaggle).',
        nextStep: 'Learn NumPy vectorization and Pandas DataFrames to clean messy CSV datasets.',
        milestones: [
          { id: 'ai-3-1', text: 'Master NumPy arrays, broadcasting & matrix operations', skill: 'NumPy' },
          { id: 'ai-3-2', text: 'Data wrangling & exploratory analysis with Pandas', skill: 'Pandas' },
          { id: 'ai-3-3', text: 'Visualize insights using Matplotlib & Seaborn', skill: 'Data Visualization' }
        ]
      },
      {
        stage: 4,
        title: 'Core Machine Learning Algorithms',
        duration: '5 Weeks',
        altPath: 'Follow Andrew Ng’s Machine Learning Specialization alongside Scikit-Learn docs.',
        nextStep: 'Build regression and classification models and understand bias-variance tradeoff.',
        milestones: [
          { id: 'ai-4-1', text: 'Supervised Learning: Linear/Logistic Regression, Trees & Random Forests', skill: 'Supervised ML' },
          { id: 'ai-4-2', text: 'Unsupervised Learning: K-Means Clustering & PCA', skill: 'Unsupervised ML' },
          { id: 'ai-4-3', text: 'Model Evaluation: Cross-validation, F1-Score, ROC-AUC', skill: 'Model Evaluation' }
        ]
      },
      {
        stage: 5,
        title: 'Deep Learning & Neural Networks',
        duration: '5 Weeks',
        altPath: 'Use free Kaggle/Colab T4 GPUs for training neural architectures.',
        nextStep: 'Implement feedforward, CNN, and sequence models using PyTorch.',
        milestones: [
          { id: 'ai-5-1', text: 'Understand Backpropagation, Activation Functions & Optimizers', skill: 'Neural Networks' },
          { id: 'ai-5-2', text: 'Build image classifiers with Convolutional Neural Networks (CNNs)', skill: 'Computer Vision' },
          { id: 'ai-5-3', text: 'Learn PyTorch tensors, autograd & training loops', skill: 'PyTorch' }
        ]
      },
      {
        stage: 6,
        title: 'Generative AI, Transformers & LLMs',
        duration: '4 Weeks',
        altPath: 'Focus on RAG (Retrieval-Augmented Generation) & Prompt Engineering for fast industry readiness.',
        nextStep: 'Build an end-to-end RAG application using embeddings and Gemini API.',
        milestones: [
          { id: 'ai-6-1', text: 'Understand Attention Mechanism & Transformer Architecture', skill: 'Transformers' },
          { id: 'ai-6-2', text: 'Build RAG pipelines with Vector Embeddings & Semantic Search', skill: 'RAG & Embeddings' },
          { id: 'ai-6-3', text: 'Deploy an LLM-powered web assistant with structured outputs', skill: 'GenAI Engineering' }
        ]
      },
      {
        stage: 7,
        title: 'Real-World AI Projects & GitHub Portfolio',
        duration: '4 Weeks',
        altPath: 'Turn every project into a live Hugging Face Space or Vercel app.',
        nextStep: 'Publish 3 documented repositories with architecture diagrams and live demos.',
        milestones: [
          { id: 'ai-7-1', text: 'Complete Student Performance Predictor (Tabular ML)', skill: 'Applied ML Project' },
          { id: 'ai-7-2', text: 'Build Smart Resume Analyzer & Study Chatbot (NLP/GenAI)', skill: 'NLP Portfolio' },
          { id: 'ai-7-3', text: 'Create clean GitHub READMEs & technical blog write-ups', skill: 'Git & Technical Writing' }
        ]
      },
      {
        stage: 8,
        title: 'Hackathons & Competitive AI Challenges',
        duration: '3 Weeks',
        altPath: 'Participate in online Kaggle playground competitions if local hackathons are unavailable.',
        nextStep: 'Form a 3–4 member team for Smart India Hackathon or college AI buildathons.',
        milestones: [
          { id: 'ai-8-1', text: 'Submit first solution in a Kaggle Playground competition', skill: 'Competitive ML' },
          { id: 'ai-8-2', text: 'Participate in a 24–48 hr Hackathon (SIH / Devfolio)', skill: 'Rapid Prototyping' }
        ]
      },
      {
        stage: 9,
        title: 'Internships & Research Mentorship',
        duration: '6–8 Weeks',
        altPath: 'Cold-email IIT/IIIT professors for remote research internships or contribute to open-source AI.',
        nextStep: 'Apply to 20+ AI/Data internships on Internshala, LinkedIn & Wellfound with portfolio links.',
        milestones: [
          { id: 'ai-9-1', text: 'Craft a 1-page ATS-friendly AI Resume highlighting deployed projects', skill: 'Resume Engineering' },
          { id: 'ai-9-2', text: 'Complete an AI/ML internship or open-source PR contribution', skill: 'Industry Experience' }
        ]
      },
      {
        stage: 10,
        title: 'Placement & Technical Interview Mastery',
        duration: '4 Weeks',
        altPath: 'Prepare dual tracks: Core SDE (DSA) + ML System Design for maximum offer conversion.',
        nextStep: 'Practice explaining ML algorithms from scratch and run mock technical interviews.',
        milestones: [
          { id: 'ai-10-1', text: 'Master ML theory & scenario-based system design questions', skill: 'ML System Design' },
          { id: 'ai-10-2', text: 'Complete 5 mock interviews & finalize placement portfolio', skill: 'Interview Readiness' }
        ]
      }
    ]
  },
  {
    id: 'fullstack-dev',
    title: 'Full-Stack Software Engineer',
    category: 'Software Engineering',
    streams: ['MPC (Maths, Physics, Chemistry)', 'B.Tech / B.E. (CSE / AI / IT)', 'Diploma / Polytechnic', 'B.Sc (Computer Science / Data Science / Biotech)', 'Other / Exploring'],
    salaryRange: '₹6 LPA – ₹28+ LPA',
    demand: 'High & Evergreen',
    examsAndDegrees: 'Class 12 → B.Tech / BCA / B.Sc CS (or self-taught portfolio + open-source)',
    coreSkills: ['HTML/CSS & JavaScript', 'TypeScript & React', 'Node.js & REST APIs', 'SQL & NoSQL Databases', 'Data Structures & Algorithms', 'Git & Cloud Deployment'],
    description: 'Architect and build complete modern web applications from responsive user interfaces to scalable backend APIs and databases.',
    futureOpportunities: 'Staff Software Engineer, Technical Founder, Frontend Architect, Cloud Full-Stack Lead.',
    alternatives: ['Frontend Engineer', 'Backend Systems Engineer', 'DevOps & Cloud Engineer'],
    roadmapStages: [
      {
        stage: 1,
        title: 'Web Fundamentals & Modern JavaScript',
        duration: '3 Weeks',
        altPath: 'Use freeCodeCamp Responsive Web Design & JS Algorithms tracks.',
        nextStep: 'Build interactive DOM projects without frameworks first.',
        milestones: [
          { id: 'fs-1-1', text: 'Semantic HTML5, Flexbox, Grid & Responsive CSS', skill: 'HTML/CSS' },
          { id: 'fs-1-2', text: 'ES6+ JavaScript, Closures, Promises & Async/Await', skill: 'JavaScript' }
        ]
      },
      {
        stage: 2,
        title: 'React, TypeScript & Modern UI Systems',
        duration: '4 Weeks',
        altPath: 'Learn Tailwind CSS alongside React hooks for rapid SaaS UI building.',
        nextStep: 'Build a multi-view state-driven React dashboard.',
        milestones: [
          { id: 'fs-2-1', text: 'React Components, Hooks, State & Context API', skill: 'React' },
          { id: 'fs-2-2', text: 'TypeScript Interfaces, Generics & Tailwind CSS', skill: 'TypeScript' }
        ]
      },
      {
        stage: 3,
        title: 'Backend APIs & Databases',
        duration: '4 Weeks',
        altPath: 'Start with Node.js + Express + PostgreSQL/Supabase.',
        nextStep: 'Design RESTful APIs with authentication and relational schemas.',
        milestones: [
          { id: 'fs-3-1', text: 'Node.js, Express REST APIs & JWT Authentication', skill: 'Node.js' },
          { id: 'fs-3-2', text: 'PostgreSQL / MongoDB schema design & CRUD queries', skill: 'Databases' }
        ]
      },
      {
        stage: 4,
        title: 'DSA, Full-Stack Projects & Placements',
        duration: '6 Weeks',
        altPath: 'Focus on NeetCode 150 patterns for product company interviews.',
        nextStep: 'Deploy 2 full-stack apps on Vercel/Render and apply for SDE internships.',
        milestones: [
          { id: 'fs-4-1', text: 'Deploy full-stack SaaS app with GitHub CI/CD', skill: 'Cloud Deployment' },
          { id: 'fs-4-2', text: 'Solve 100 core DSA problems (Arrays, Trees, Graphs, DP)', skill: 'DSA' }
        ]
      }
    ]
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist & Decision Analyst',
    category: 'Data & Analytics',
    streams: ['MPC (Maths, Physics, Chemistry)', 'MEC (Maths, Economics, Commerce)', 'B.Sc (Computer Science / Data Science / Biotech)', 'B.Tech / B.E. (CSE / AI / IT)'],
    salaryRange: '₹7 LPA – ₹26+ LPA',
    demand: 'Very High',
    examsAndDegrees: 'B.Sc Statistics/Data Science, B.Tech, or Economics + Quantitative Analytics',
    coreSkills: ['Python & SQL', 'Statistics & Hypothesis Testing', 'Pandas & Data Wrangling', 'Machine Learning', 'PowerBI / Tableau', 'Business Storytelling'],
    description: 'Extract actionable business and scientific insights from complex datasets using statistics, predictive modeling, and visual storytelling.',
    futureOpportunities: 'Lead Data Scientist, Quantitative Analyst, Product Data Scientist in FinTech, E-commerce & Healthcare.',
    alternatives: ['Business Intelligence Analyst', 'AI & Machine Learning Engineer', 'FinTech Quant Analyst'],
    roadmapStages: [
      {
        stage: 1,
        title: 'Statistics, Excel & SQL Mastery',
        duration: '3 Weeks',
        altPath: 'Practice SQL window functions on Mode Analytics & LeetCode SQL 50.',
        nextStep: 'Master complex SQL joins, aggregations, and statistical distributions.',
        milestones: [
          { id: 'ds-1-1', text: 'Descriptive & Inferential Statistics, A/B Testing', skill: 'Statistics' },
          { id: 'ds-1-2', text: 'Advanced SQL Queries, CTEs & Window Functions', skill: 'SQL' }
        ]
      },
      {
        stage: 2,
        title: 'Python Analytics & Predictive Modeling',
        duration: '5 Weeks',
        altPath: 'Use Kaggle Learn micro-courses for fast hands-on notebooks.',
        nextStep: 'Build end-to-end exploratory data analysis and forecasting notebooks.',
        milestones: [
          { id: 'ds-2-1', text: 'Data Cleaning & Feature Engineering with Pandas', skill: 'Pandas' },
          { id: 'ds-2-2', text: 'Predictive Regression, Classification & Time-Series Models', skill: 'Predictive ML' }
        ]
      },
      {
        stage: 3,
        title: 'Dashboards, Case Studies & Internships',
        duration: '4 Weeks',
        altPath: 'Participate in analytics case competitions on Unstop.',
        nextStep: 'Create 3 domain case studies (FinTech, Retail, Healthcare) on GitHub.',
        milestones: [
          { id: 'ds-3-1', text: 'Build interactive KPI dashboards & executive summaries', skill: 'Data Storytelling' },
          { id: 'ds-3-2', text: 'Complete 3 end-to-end analytics portfolio case studies', skill: 'Portfolio' }
        ]
      }
    ]
  },
  {
    id: 'fintech-analyst',
    title: 'FinTech & Product Business Analyst',
    category: 'Finance & Strategy',
    streams: ['MEC (Maths, Economics, Commerce)', 'CEC (Civics, Economics, Commerce)', 'B.Com / BBA / Finance', 'MPC (Maths, Physics, Chemistry)'],
    salaryRange: '₹6 LPA – ₹24+ LPA',
    demand: 'Rapidly Growing in India',
    examsAndDegrees: 'Class 12 MEC/CEC → CUET / IPMAT → B.Com (Hons) / BBA / Economics + CFA / Data Analytics',
    coreSkills: ['Financial Modeling & Excel', 'SQL & Python Basics', 'Product Metrics & KPIs', 'Digital Payments & UPI Ecosystem', 'Market Research', 'Presentation & Strategy'],
    description: 'Bridge finance, data, and technology to build scalable digital banking, wealth-tech, and payment products for millions of users.',
    futureOpportunities: 'FinTech Product Manager, Investment Analyst, Strategy Consultant, Venture Capital Analyst.',
    alternatives: ['Chartered Accountant (CA)', 'Product Manager', 'Management Consultant'],
    roadmapStages: [
      {
        stage: 1,
        title: 'Financial Accounting & Economics Core',
        duration: '3 Weeks',
        altPath: 'Explore NISM certifications alongside undergraduate commerce studies.',
        nextStep: 'Master financial statements, unit economics, and valuation basics.',
        milestones: [
          { id: 'ft-1-1', text: 'Financial Statements, Ratios & Unit Economics', skill: 'Financial Literacy' },
          { id: 'ft-1-2', text: 'Advanced Excel Modeling & Pivot Dashboards', skill: 'Excel Modeling' }
        ]
      },
      {
        stage: 2,
        title: 'Data Analytics for Finance (SQL + Python)',
        duration: '4 Weeks',
        altPath: 'Focus on SQL and Pandas for financial time-series data.',
        nextStep: 'Analyze stock/UPI transaction trends using SQL and Python.',
        milestones: [
          { id: 'ft-2-1', text: 'Query transaction cohorts with SQL', skill: 'SQL' },
          { id: 'ft-2-2', text: 'Automate financial reports with Python & Pandas', skill: 'Python Basics' }
        ]
      },
      {
        stage: 3,
        title: 'FinTech Product Teardowns & Case Competitions',
        duration: '4 Weeks',
        altPath: 'Compete in national B-school & UG case challenges on Unstop.',
        nextStep: 'Publish 2 product teardowns of Indian FinTech apps (Zerodha, UPI, Razorpay).',
        milestones: [
          { id: 'ft-3-1', text: 'Write 2 FinTech product & UX strategy case studies', skill: 'Product Strategy' },
          { id: 'ft-3-2', text: 'Apply for Analyst internships at FinTech startups', skill: 'Internship Prep' }
        ]
      }
    ]
  },
  {
    id: 'biotech-computational',
    title: 'Computational Biologist & HealthTech Researcher',
    category: 'Biotech & Healthcare',
    streams: ['BiPC (Biology, Physics, Chemistry)', 'B.Sc (Computer Science / Data Science / Biotech)', 'MPC (Maths, Physics, Chemistry)'],
    salaryRange: '₹5.5 LPA – ₹20+ LPA',
    demand: 'Emerging Frontier',
    examsAndDegrees: 'Class 12 BiPC → CUET / IAT (IISER) / NEET / B.Tech Biotechnology → M.Sc / Ph.D. Bioinformatics',
    coreSkills: ['Molecular Biology & Genetics', 'Python & R for Bioinformatics', 'Genomic Data Analysis', 'Biostatistics', 'Scientific Literature Review', 'AI in Drug Discovery'],
    description: 'Combine biology and computational algorithms to accelerate genomics, personalized medicine, and AI-driven drug discovery.',
    futureOpportunities: 'Bioinformatics Scientist, Clinical Data Analyst, Genomics Researcher, HealthTech Product Specialist.',
    alternatives: ['Clinical Research Scientist', 'Data Scientist', 'Healthcare Product Manager'],
    roadmapStages: [
      {
        stage: 1,
        title: 'Core Biology & Quantitative Foundations',
        duration: '3 Weeks',
        altPath: 'Explore IISER Aptitude Test (IAT) and CUET Biotech pathways after Class 12 BiPC.',
        nextStep: 'Connect genetics & molecular biology concepts with statistical analysis.',
        milestones: [
          { id: 'bt-1-1', text: 'Genetics, Genomics & Protein Structure Fundamentals', skill: 'Genomics' },
          { id: 'bt-1-2', text: 'Biostatistics & Experimental Design Basics', skill: 'Biostatistics' }
        ]
      },
      {
        stage: 2,
        title: 'Python/R & Biological Databases (NCBI)',
        duration: '4 Weeks',
        altPath: 'Use Biopython and free NCBI/RCSB PDB datasets.',
        nextStep: 'Write Python scripts to parse FASTA sequences and analyze gene expression.',
        milestones: [
          { id: 'bt-2-1', text: 'Python Basics & Biopython Sequence Analysis', skill: 'Biopython' },
          { id: 'bt-2-2', text: 'Explore NCBI, UniProt & Protein Data Bank workflows', skill: 'Bio-Databases' }
        ]
      },
      {
        stage: 3,
        title: 'AI in Healthcare & Research Portfolio',
        duration: '4 Weeks',
        altPath: 'Apply for summer research fellowships (IASc-INSA-NASI) in India.',
        nextStep: 'Build a disease-risk prediction or protein classification notebook.',
        milestones: [
          { id: 'bt-3-1', text: 'Build a Medical Data / Disease Risk ML Predictor', skill: 'HealthTech ML' },
          { id: 'bt-3-2', text: 'Document research summary & apply for lab internships', skill: 'Research Portfolio' }
        ]
      }
    ]
  },
  {
    id: 'product-ux-designer',
    title: 'Product Designer (UI/UX) & Design Engineer',
    category: 'Design & Product',
    streams: ['MPC (Maths, Physics, Chemistry)', 'MEC (Maths, Economics, Commerce)', 'CEC (Civics, Economics, Commerce)', 'B.Tech / B.E. (CSE / AI / IT)', 'Other / Exploring'],
    salaryRange: '₹6 LPA – ₹24+ LPA',
    demand: 'High in SaaS & Consumer Tech',
    examsAndDegrees: 'UCEED / NID DAT / B.Des or any degree + strong Figma & UX Case Study Portfolio',
    coreSkills: ['User Research & Empathy', 'Wireframing & Prototyping', 'Figma & Design Systems', 'Information Architecture', 'Usability Testing', 'Frontend HTML/CSS Awareness'],
    description: 'Craft intuitive, accessible, and visually compelling digital products by blending user psychology, interaction design, and systems thinking.',
    futureOpportunities: 'Senior Product Designer, Design Systems Lead, UX Researcher, Founder.',
    alternatives: ['Frontend Engineer', 'Product Manager', 'Brand & Motion Designer'],
    roadmapStages: [
      {
        stage: 1,
        title: 'Design Principles & Figma Mastery',
        duration: '3 Weeks',
        altPath: 'Study Refactoring UI and Apple Human Interface / Material Design guidelines.',
        nextStep: 'Master typography, spacing grids, color contrast, and Figma Auto Layout.',
        milestones: [
          { id: 'ux-1-1', text: 'Visual Hierarchy, Typography & Color Accessibility', skill: 'Visual Design' },
          { id: 'ux-1-2', text: 'Figma Components, Auto Layout & Interactive Prototypes', skill: 'Figma' }
        ]
      },
      {
        stage: 2,
        title: 'UX Research & End-to-End Case Studies',
        duration: '5 Weeks',
        altPath: 'Redesign an everyday Indian public utility or EdTech app with user interviews.',
        nextStep: 'Conduct 5 user interviews and document problem-to-solution case studies.',
        milestones: [
          { id: 'ux-2-1', text: 'User Personas, Journey Maps & Wireframing', skill: 'UX Research' },
          { id: 'ux-2-2', text: 'Publish 2 full UX Case Studies on Behance/Notion', skill: 'UX Portfolio' }
        ]
      }
    ]
  }
];

const CURATED_RESOURCES = [
  {
    id: 'res-1',
    title: 'Official Python Tutorial & Standard Library Docs',
    provider: 'Python.org',
    type: 'Documentation',
    skill: 'Python Basics',
    duration: 'Self-paced • Free',
    url: 'https://docs.python.org/3/tutorial/',
    verified: true,
    level: 'Beginner'
  },
  {
    id: 'res-2',
    title: 'NPTEL – Programming, Data Structures & Algorithms using Python',
    provider: 'IIT Madras / NPTEL',
    type: 'University Course',
    skill: 'Data Structures',
    duration: '8 Weeks • Free Audit',
    url: 'https://nptel.ac.in/',
    verified: true,
    level: 'Beginner'
  },
  {
    id: 'res-3',
    title: 'Kaggle Learn – Intro to Machine Learning & Pandas',
    provider: 'Kaggle',
    type: 'Interactive Micro-Course',
    skill: 'Supervised ML',
    duration: '4–6 Hours • Free Certificate',
    url: 'https://www.kaggle.com/learn',
    verified: true,
    level: 'Beginner'
  },
  {
    id: 'res-4',
    title: '3Blue1Brown – Essence of Linear Algebra',
    provider: 'YouTube (Grant Sanderson)',
    type: 'YouTube Visual Series',
    skill: 'Linear Algebra',
    duration: '3 Hours • Free',
    url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab',
    verified: true,
    level: 'Beginner'
  },
  {
    id: 'res-5',
    title: 'NumPy Official Quickstart & Array Fundamentals',
    provider: 'NumPy.org',
    type: 'Documentation',
    skill: 'NumPy',
    duration: '2 Hours • Free',
    url: 'https://numpy.org/doc/stable/user/quickstart.html',
    verified: true,
    level: 'Beginner'
  },
  {
    id: 'res-6',
    title: 'freeCodeCamp – Scientific Computing & Data Analysis with Python',
    provider: 'freeCodeCamp',
    type: 'Hands-on Curriculum',
    skill: 'Pandas',
    duration: '15 Hours • Free',
    url: 'https://www.freecodecamp.org/learn/',
    verified: true,
    level: 'Intermediate'
  },
  {
    id: 'res-7',
    title: 'PyTorch Official 60-Minute Blitz & Deep Learning Tutorials',
    provider: 'PyTorch.org',
    type: 'Documentation & Labs',
    skill: 'PyTorch',
    duration: '4 Hours • Free',
    url: 'https://pytorch.org/tutorials/',
    verified: true,
    level: 'Intermediate'
  },
  {
    id: 'res-8',
    title: 'Google AI for Developers – Gemini API & Prompt Engineering Guide',
    provider: 'Google AI',
    type: 'Official Guide',
    skill: 'GenAI Engineering',
    duration: '3 Hours • Free',
    url: 'https://ai.google.dev/gemini-api/docs',
    verified: true,
    level: 'Intermediate'
  }
];

const CURATED_PROJECTS = [
  {
    id: 'proj-1',
    title: 'Student Performance & Exam Score Predictor',
    difficulty: 'Beginner',
    category: 'AI & Data Science',
    estimatedTime: '5–7 Days (10–12 hrs)',
    techStack: ['Python', 'NumPy', 'Pandas', 'Scikit-Learn', 'Matplotlib'],
    repoName: 'student-performance-ml-predictor',
    description: 'Build a supervised machine learning model that analyzes study hours, attendance, and past scores to predict student exam outcomes and highlight improvement factors.',
    steps: [
      'Load and inspect a student academic dataset using Pandas.',
      'Perform Exploratory Data Analysis (EDA) and plot correlation heatmaps.',
      'Split data into train/test sets and train Linear Regression & Random Forest models.',
      'Evaluate accuracy using R² and RMSE, and build a simple CLI/web input predictor.'
    ]
  },
  {
    id: 'proj-2',
    title: 'AI-Powered NCERT & Study Companion Chatbot',
    difficulty: 'Beginner',
    category: 'Generative AI',
    estimatedTime: '4–6 Days (8–10 hrs)',
    techStack: ['Python', 'Gemini API', 'Streamlit / React', 'Prompt Engineering'],
    repoName: 'ncert-ai-study-companion',
    description: 'Create an interactive AI tutor that explains Class 11–12 Mathematics and Physics concepts step-by-step, generates practice quizzes, and summarizes notes.',
    steps: [
      'Design structured system instructions for step-by-step pedagogical explanations.',
      'Connect Gemini API to handle multi-turn student Q&A with topic context.',
      'Add a quiz-generator mode that outputs MCQs with instant explanations.',
      'Deploy the app and write a clear GitHub README with screenshots.'
    ]
  },
  {
    id: 'proj-3',
    title: 'Smart Resume & Skill-Gap Analyzer',
    difficulty: 'Intermediate',
    category: 'NLP & CareerTech',
    estimatedTime: '1–2 Weeks (16–20 hrs)',
    techStack: ['Python', 'NLP / TF-IDF', 'Gemini API', 'React / FastAPI'],
    repoName: 'ai-resume-skill-gap-analyzer',
    description: 'Parse student resumes against target internship job descriptions to calculate match scores, extract missing keywords, and suggest bullet-point improvements.',
    steps: [
      'Implement PDF/text extraction for student resumes.',
      'Compute keyword overlap and semantic similarity against target role descriptions.',
      'Use structured LLM output to generate actionable resume bullet rewrites.',
      'Visualize skill match radar/bar breakdown on the frontend.'
    ]
  },
  {
    id: 'proj-4',
    title: 'Personal Student Expense & UPI Budget Tracker',
    difficulty: 'Beginner',
    category: 'Full-Stack & FinTech',
    estimatedTime: '5 Days (8–10 hrs)',
    techStack: ['React', 'Tailwind CSS', 'LocalStorage / Charting', 'CSV Export'],
    repoName: 'student-upi-budget-tracker',
    description: 'A sleek financial dashboard helping college students categorize daily expenses, set monthly savings targets, and visualize spending habits.',
    steps: [
      'Design clean expense entry form with category tags (Food, Books, Travel, Tech).',
      'Compute monthly burn rate, remaining budget, and category percentages.',
      'Add interactive spending charts and CSV export for monthly review.'
    ]
  },
  {
    id: 'proj-5',
    title: 'Multi-Document Research & Notes RAG Engine',
    difficulty: 'Advanced',
    category: 'Deep Learning & LLMs',
    estimatedTime: '2–3 Weeks (25+ hrs)',
    techStack: ['Python', 'Embeddings', 'Vector Search', 'PyTorch / Gemini', 'FastAPI'],
    repoName: 'academic-rag-knowledge-engine',
    description: 'Upload multiple lecture PDFs and research papers, chunk and embed text into a vector index, and query across documents with exact page citations.',
    steps: [
      'Build recursive text chunking with overlap metadata preservation.',
      'Generate dense vector embeddings and implement cosine similarity retrieval.',
      'Synthesize grounded answers with inline source citations to prevent hallucinations.'
    ]
  }
];

const CURATED_OPPORTUNITIES = [
  {
    id: 'opp-1',
    title: 'Smart India Hackathon (SIH) – Junior & Senior Edition',
    organization: 'Ministry of Education Innovation Cell & AICTE',
    type: 'Hackathon',
    mode: 'Hybrid (Online Screening + Offline Finale)',
    location: 'Pan-India Nodal Centers',
    eligibility: 'Class 11–12 (SIH Junior) & UG/PG Students',
    skills: ['Python', 'AI/ML', 'Full-Stack', 'Problem Solving'],
    deadline: 'Annual Cycle (Aug–Sep Registrations)',
    applyUrl: 'https://www.sih.gov.in/',
    description: 'India’s largest open innovation model where student teams solve real-world problem statements from central ministries and industry partners.'
  },
  {
    id: 'opp-2',
    title: 'Kaggle Playground & Featured ML Competitions',
    organization: 'Kaggle (Google)',
    type: 'Coding Competition',
    mode: 'Online',
    location: 'Global / Remote',
    eligibility: 'Open to All Students (Class 10 to Grad)',
    skills: ['Python', 'NumPy', 'Pandas', 'Machine Learning'],
    deadline: 'Rolling Monthly Challenges',
    applyUrl: 'https://www.kaggle.com/competitions',
    description: 'Practice tabular ML, computer vision, and NLP on real datasets, benchmark your models on global leaderboards, and learn from top notebooks.'
  },
  {
    id: 'opp-3',
    title: 'Google Solution Challenge / Developer Student Buildathons',
    organization: 'Google Developer Groups (GDG)',
    type: 'Buildathon',
    mode: 'Online',
    location: 'India & Global',
    eligibility: 'University & College Students',
    skills: ['AI / Gemini API', 'Web / Mobile Dev', 'Product Thinking'],
    deadline: 'Seasonal Cohort (Q1–Q2)',
    applyUrl: 'https://developers.google.com/community',
    description: 'Build scalable technology solutions addressing UN Sustainable Development Goals using Google AI, Cloud, and Web technologies.'
  },
  {
    id: 'opp-4',
    title: 'AICTE Virtual & Industry Internships Portal',
    organization: 'AICTE & Ministry of Education',
    type: 'Internship',
    mode: 'Online / Hybrid',
    location: 'Pan-India',
    eligibility: 'Diploma, B.Tech, B.Sc, B.Com & UG Students',
    skills: ['AI/ML', 'Data Analytics', 'Web Development', 'Cybersecurity'],
    deadline: 'Rolling Deadlines',
    applyUrl: 'https://internship.aicte-india.org/',
    description: 'Government-backed internship portal connecting Indian students with verified industry, smart city, and technology internships.'
  },
  {
    id: 'opp-5',
    title: 'Reliance Foundation Undergraduate Scholarships',
    organization: 'Reliance Foundation',
    type: 'Scholarship',
    mode: 'Online Application',
    location: 'Pan-India',
    eligibility: '1st-Year Undergraduate Students (All Streams)',
    skills: ['Aptitude', 'Academic Merit', 'Leadership'],
    deadline: 'Annual Cycle (Oct Window)',
    applyUrl: 'https://www.scholarships.reliancefoundation.org/',
    description: 'Merit-cum-means scholarship supporting up to 5,000 undergraduate scholars across India with financial grants and leadership development.'
  },
  {
    id: 'opp-6',
    title: 'NPTEL Youth Leadership & Domain Certification Workshops',
    organization: 'IIT Madras & IISc',
    type: 'Workshop',
    mode: 'Online + Exam Centers',
    location: 'Pan-India',
    eligibility: 'Class 11–12, UG, PG & Faculty',
    skills: ['Python', 'Data Science', 'Mathematics', 'Core Engineering'],
    deadline: 'Jan & Jul Semester Cycles',
    applyUrl: 'https://nptel.ac.in/',
    description: 'Learn directly from IIT professors in AI, Python, Calculus, and Management with optional proctored certification exams.'
  }
];

const DEMO_PERSONAS = {
  ananya: {
    name: 'Ananya Sharma',
    educationLevel: 'Class 12 / Intermediate',
    stream: 'MPC (Maths, Physics, Chemistry)',
    interests: ['Artificial Intelligence & ML', 'Mathematics & Logic', 'Problem Solving & Algorithms'],
    strengths: ['Mathematics', 'Basic Python Programming', 'Analytical Thinking'],
    weaknesses: 'Still building confidence in advanced linear algebra and real-world software deployment.',
    workingStyle: 'Structured daily deep-focus blocks with hands-on mini projects.',
    ambition: 'Build impactful AI systems in healthcare and education while earning admission to a top CS/AI program.',
    careerGoalId: 'ai-engineer',
    dailyHours: 2,
    completedMilestones: ['ai-1-3', 'ai-2-1'],
    savedProjectIds: ['proj-1', 'proj-2'],
    completedProjectIds: [],
    bookmarkedOpportunityIds: ['opp-1', 'opp-2'],
    completedWeeklyTasks: ['wt-1', 'wt-2'],
    studyStreak: 6
  },
  rohan: {
    name: 'Rohan Verma',
    educationLevel: 'Class 10',
    stream: 'Other / Exploring',
    interests: ['Mathematics & Logic', 'Software & Web Development', 'Entrepreneurship & Startups'],
    strengths: ['Analytical Thinking', 'Quick Self-Learner'],
    weaknesses: 'Unsure whether to pick MPC or MEC after Class 10 boards.',
    workingStyle: 'Visual learning and interactive experiments.',
    ambition: 'Discover a high-growth tech + business career early and choose the right Class 11 stream.',
    careerGoalId: 'fullstack-dev',
    dailyHours: 1.5,
    completedMilestones: ['fs-1-1'],
    savedProjectIds: ['proj-4'],
    completedProjectIds: [],
    bookmarkedOpportunityIds: ['opp-2', 'opp-6'],
    completedWeeklyTasks: ['wt-1'],
    studyStreak: 3
  },
  priya: {
    name: 'Priya Nair',
    educationLevel: 'Undergraduate (1st–2nd Year)',
    stream: 'B.Tech / B.E. (CSE / AI / IT)',
    interests: ['Software & Web Development', 'Product Design & UI/UX', 'Artificial Intelligence & ML'],
    strengths: ['Basic Python Programming', 'Leadership & Teamwork', 'Visual & Creative Design'],
    weaknesses: 'Needs stronger DSA consistency and full-stack deployment experience for summer internships.',
    workingStyle: 'Collaborative hackathon sprints and building live apps.',
    ambition: 'Land a software engineering internship at a top product company.',
    careerGoalId: 'fullstack-dev',
    dailyHours: 3,
    completedMilestones: ['fs-1-1', 'fs-1-2', 'fs-2-1'],
    savedProjectIds: ['proj-3', 'proj-4'],
    completedProjectIds: ['proj-4'],
    bookmarkedOpportunityIds: ['opp-1', 'opp-3', 'opp-4'],
    completedWeeklyTasks: ['wt-1', 'wt-2', 'wt-3'],
    studyStreak: 11
  },
  arjun: {
    name: 'Arjun Reddy',
    educationLevel: 'Class 12 / Intermediate',
    stream: 'MEC (Maths, Economics, Commerce)',
    interests: ['Finance & FinTech', 'Data Science & Analytics', 'Business Strategy & Management'],
    strengths: ['Business & Numbers', 'Mathematics', 'Communication & Writing'],
    weaknesses: 'Zero prior coding experience; wants to add SQL and Python to commerce background.',
    workingStyle: 'Case-study driven learning with real market examples.',
    ambition: 'Combine Economics and FinTech analytics to build next-gen Indian financial products.',
    careerGoalId: 'fintech-analyst',
    dailyHours: 2,
    completedMilestones: ['ft-1-1'],
    savedProjectIds: ['proj-4'],
    completedProjectIds: [],
    bookmarkedOpportunityIds: ['opp-5', 'opp-6'],
    completedWeeklyTasks: ['wt-1'],
    studyStreak: 4
  }
};

// ============================================================================
// 2. GEMINI API INTEGRATION WITH EXPONENTIAL BACKOFF & INTELLIGENT FALLBACK
// ============================================================================

async function callGeminiAPI({ prompt, systemInstruction, responseSchema, userApiKey = '' }) {
  const apiKey = userApiKey.trim(); // Uses runtime-injected key if empty string, or user-provided key
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    ...(systemInstruction
      ? { systemInstruction: { parts: [{ text: systemInstruction }] } }
      : {}),
    ...(responseSchema
      ? {
          generationConfig: {
            responseMimeType: 'application/json',
            responseSchema
          }
        }
      : {})
  };

  const delays = [1000, 2000, 4000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        if (attempt < delays.length && (response.status === 429 || response.status >= 500)) {
          await new Promise((r) => setTimeout(r, delays[attempt]));
          continue;
        }
        throw new Error(`API status ${response.status}`);
      }

      const result = await response.json();
      const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error('Empty response from Gemini');

      if (responseSchema) {
        return { ok: true, data: JSON.parse(text), source: 'gemini-live' };
      }
      return { ok: true, data: text, source: 'gemini-live' };
    } catch (err) {
      if (attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
      } else {
        return { ok: false, error: err.message };
      }
    }
  }
  return { ok: false, error: 'Request failed' };
}

// ============================================================================
// 3. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Navigation & UI State
  const [activePage, setActivePage] = useState('landing');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [customApiKey, setCustomApiKey] = useState('');
  const [showApiModal, setShowApiModal] = useState(false);

  // Student Profile & Progress State (Initialized with Ananya Demo Journey)
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('careeros_profile_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return DEMO_PERSONAS.ananya;
  });

  // Custom AI-generated roadmaps or assessments cache
  const [customCareers, setCustomCareers] = useState(() => {
    try {
      const saved = localStorage.getItem('careeros_custom_careers_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  });

  const [assessmentResults, setAssessmentResults] = useState(null);
  const [aiProjects, setAiProjects] = useState([]);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('careeros_profile_v1', JSON.stringify(profile));
    } catch (e) {}
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem('careeros_custom_careers_v1', JSON.stringify(customCareers));
    } catch (e) {}
  }, [customCareers]);

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3600);
  };

  // Combined Career Catalog (Built-in + AI-generated)
  const allCareers = useMemo(() => {
    return [...CAREER_CATALOG, ...customCareers];
  }, [customCareers]);

  // Active Career Object
  const activeCareer = useMemo(() => {
    return allCareers.find((c) => c.id === profile.careerGoalId) || allCareers[0];
  }, [allCareers, profile.careerGoalId]);

  // Computed Progress Metrics (Live-synced across entire app)
  const progressStats = useMemo(() => {
    const stages = activeCareer.roadmapStages || [];
    const allMilestones = stages.flatMap((s) => s.milestones);
    const totalMilestones = allMilestones.length || 1;
    const completedSet = new Set(profile.completedMilestones || []);

    const completedInGoal = allMilestones.filter((m) => completedSet.has(m.id));
    const roadmapCompletion = Math.round((completedInGoal.length / totalMilestones) * 100);

    // Skills acquired from completed milestones + profile strengths
    const milestoneSkills = completedInGoal.map((m) => m.skill);
    const profileSkills = (profile.strengths || []).filter((s) =>
      ['Basic Python Programming', 'Mathematics', 'Analytical Thinking', 'Visual & Creative Design'].includes(s)
    );
    const acquiredSkills = Array.from(new Set([...milestoneSkills, ...profileSkills]));

    // Next uncompleted milestone for "Your Next Best Move"
    const nextStage = stages.find((s) => s.milestones.some((m) => !completedSet.has(m.id)));
    const nextMilestone = nextStage
      ? nextStage.milestones.find((m) => !completedSet.has(m.id))
      : null;

    // Career Readiness Score (weighted blend of roadmap, projects, daily consistency, bookmarks)
    const projectScore = Math.min(25, (profile.savedProjectIds?.length || 0) * 6 + (profile.completedProjectIds?.length || 0) * 10);
    const roadmapScore = Math.round(roadmapCompletion * 0.55);
    const habitScore = Math.min(20, (profile.studyStreak || 1) * 2 + (profile.bookmarkedOpportunityIds?.length || 0) * 2);
    const readinessScore = Math.min(100, Math.max(18, roadmapScore + projectScore + habitScore));

    // Dynamic "Your Next Best Move" insight
    const lastCompleted = completedInGoal[completedInGoal.length - 1];
    let nextBestMoveTitle = '';
    let nextBestMoveDetail = '';
    let nextBestMoveActionLabel = 'Go to Roadmap';
    let nextBestMoveTargetPage = 'roadmap';

    if (nextMilestone && nextStage) {
      if (lastCompleted) {
        nextBestMoveTitle = `You completed "${lastCompleted.skill}". Next: ${nextMilestone.skill}`;
        nextBestMoveDetail = `Focus your ${profile.dailyHours} hrs/day on Stage ${nextStage.stage} (${nextStage.title}): ${nextMilestone.text}. Pair this with a hands-on mini project to lock in the concept.`;
      } else {
        nextBestMoveTitle = `Kickstart Stage ${nextStage.stage}: ${nextMilestone.skill}`;
        nextBestMoveDetail = `With ${profile.dailyHours} hrs/day available in ${profile.stream}, begin with "${nextMilestone.text}" to build momentum toward becoming a ${activeCareer.title}.`;
      }
    } else {
      nextBestMoveTitle = `All Roadmap Milestones Complete! Time for Mock Interviews & Applications`;
      nextBestMoveDetail = `You've completed 100% of your ${activeCareer.title} roadmap. Polish your GitHub portfolio and apply to top internships and hackathons.`;
      nextBestMoveActionLabel = 'Explore Opportunities';
      nextBestMoveTargetPage = 'opportunities';
    }

    return {
      totalMilestones,
      completedCount: completedInGoal.length,
      roadmapCompletion,
      acquiredSkills,
      nextStage,
      nextMilestone,
      readinessScore,
      nextBestMoveTitle,
      nextBestMoveDetail,
      nextBestMoveActionLabel,
      nextBestMoveTargetPage
    };
  }, [activeCareer, profile]);

  // Handlers
  const toggleMilestone = (milestoneId) => {
    setProfile((prev) => {
      const exists = prev.completedMilestones.includes(milestoneId);
      const updated = exists
        ? prev.completedMilestones.filter((id) => id !== milestoneId)
        : [...prev.completedMilestones, milestoneId];
      return { ...prev, completedMilestones: updated };
    });
  };

  const toggleSaveProject = (projectId) => {
    setProfile((prev) => {
      const exists = prev.savedProjectIds.includes(projectId);
      const updated = exists
        ? prev.savedProjectIds.filter((id) => id !== projectId)
        : [...prev.savedProjectIds, projectId];
      notify(exists ? 'Project removed from active workspace' : 'Project saved to your active build list!');
      return { ...prev, savedProjectIds: updated };
    });
  };

  const toggleCompleteProject = (projectId) => {
    setProfile((prev) => {
      const exists = prev.completedProjectIds.includes(projectId);
      const updated = exists
        ? prev.completedProjectIds.filter((id) => id !== projectId)
        : [...prev.completedProjectIds, projectId];
      const saved = prev.savedProjectIds.includes(projectId)
        ? prev.savedProjectIds
        : [...prev.savedProjectIds, projectId];
      notify(exists ? 'Marked project as in-progress' : 'Project added to your verified Portfolio Showcase!');
      return { ...prev, completedProjectIds: updated, savedProjectIds: saved };
    });
  };

  const toggleBookmarkOpportunity = (oppId) => {
    setProfile((prev) => {
      const exists = prev.bookmarkedOpportunityIds.includes(oppId);
      const updated = exists
        ? prev.bookmarkedOpportunityIds.filter((id) => id !== oppId)
        : [...prev.bookmarkedOpportunityIds, oppId];
      notify(exists ? 'Bookmark removed' : 'Opportunity bookmarked & tracked on Dashboard!');
      return { ...prev, bookmarkedOpportunityIds: updated };
    });
  };

  const selectCareerGoal = (careerId) => {
    setProfile((prev) => ({ ...prev, careerGoalId: careerId }));
    const target = allCareers.find((c) => c.id === careerId);
    notify(`Career goal updated to ${target?.title || 'new track'}! Roadmap & Dashboard synced.`);
  };

  const loadPersona = (personaKey) => {
    const chosen = DEMO_PERSONAS[personaKey];
    if (chosen) {
      setProfile(chosen);
      setActivePage('dashboard');
      notify(`Loaded ${chosen.name}'s journey (${chosen.educationLevel})!`);
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'agent', label: 'AI Career Agent', icon: Bot, badge: 'AI' },
    { id: 'assessment', label: 'Career Discovery', icon: Sparkles },
    { id: 'explorer', label: 'Career Explorer', icon: Compass },
    { id: 'roadmap', label: 'My Roadmap', icon: Map },
    { id: 'learning', label: 'Learning Hub', icon: BookOpen },
    { id: 'projects', label: 'Project Builder', icon: Code2 },
    { id: 'opportunities', label: 'Opportunity Hub', icon: Trophy },
    { id: 'profile', label: 'Student Profile', icon: User }
  ];

  // If on Landing Page or Onboarding, render full-bleed SaaS view with quick nav bar
  if (activePage === 'landing') {
    return (
      <div className="min-h-screen bg-[#070B14] text-slate-100 selection:bg-purple-500/30">
        {toast && <ToastBanner toast={toast} />}
        <LandingPage
          onStartOnboarding={() => setActivePage('onboarding')}
          onExploreCareers={() => setActivePage('explorer')}
          onLaunchAnanyaDemo={() => loadPersona('ananya')}
          onGoDashboard={() => setActivePage('dashboard')}
        />
      </div>
    );
  }

  if (activePage === 'onboarding') {
    return (
      <div className="min-h-screen bg-[#070B14] text-slate-100 selection:bg-purple-500/30">
        {toast && <ToastBanner toast={toast} />}
        <OnboardingWizard
          initialProfile={profile}
          careers={allCareers}
          onComplete={(newProfile) => {
            setProfile(newProfile);
            setActivePage('dashboard');
            notify(`Welcome to CareerOS, ${newProfile.name}! Your personalized roadmap is ready.`);
          }}
          onCancel={() => setActivePage('landing')}
        />
      </div>
    );
  }

  // Authenticated / Active Workspace Shell (Sidebar + Main View)
  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 flex flex-col lg:flex-row selection:bg-purple-500/30">
      {toast && <ToastBanner toast={toast} />}

      {/* Gemini API Key Config Modal */}
      {showApiModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0E1526] border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <h3 className="font-semibold text-white">Gemini AI Engine Settings</h3>
              </div>
              <button onClick={() => setShowApiModal(false)} className="text-slate-400 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              CareerOS connects automatically to Google Gemini in supported environments and includes a context-aware intelligent fallback engine so every feature works seamlessly out-of-the-box. Optionally enter a personal Gemini API key below for direct browser requests:
            </p>
            <input
              type="password"
              value={customApiKey}
              onChange={(e) => setCustomApiKey(e.target.value)}
              placeholder="Optional: AIzaSy..."
              className="w-full bg-[#070B14] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 mb-4"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setCustomApiKey('');
                  setShowApiModal(false);
                  notify('Using built-in Gemini + Smart Synthesis mode');
                }}
                className="px-4 py-2 rounded-xl text-sm text-slate-300 hover:bg-slate-800"
              >
                Reset
              </button>
              <button
                onClick={() => {
                  setShowApiModal(false);
                  notify('AI configuration saved!');
                }}
                className="px-4 py-2 rounded-xl text-sm font-medium bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:opacity-90"
              >
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-68 lg:flex-col lg:fixed lg:inset-y-0 bg-[#0B1120]/95 border-r border-slate-800/80 z-30">
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <button
            onClick={() => setActivePage('landing')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-transform">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-white block leading-none">
                Career<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">OS</span>
              </span>
              <span className="text-[11px] text-slate-400">AI Career Companion</span>
            </div>
          </button>
        </div>

        {/* Active Student Pill */}
        <div className="px-4 pt-4">
          <div className="p-3 rounded-xl bg-gradient-to-br from-slate-900 to-slate-900/60 border border-slate-800/90">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-purple-400 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-400" /> {profile.studyStreak}d streak
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20">
                {profile.educationLevel.split(' ')[0]} {profile.educationLevel.split(' ')[1] || ''}
              </span>
            </div>
            <p className="text-sm font-semibold text-white truncate">{profile.name}</p>
            <p className="text-xs text-slate-400 truncate">{activeCareer.title}</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-purple-600/20 to-blue-600/20 text-white border border-purple-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${active ? 'text-purple-400' : 'text-slate-400'}`} />
                  {item.label}
                </span>
                {item.badge && (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Demo & AI Config Footer */}
        <div className="p-4 border-t border-slate-800/80 space-y-2">
          <button
            onClick={() => setShowApiModal(true)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-slate-400 hover:text-white bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition"
          >
            <span className="flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-emerald-400" />
              <span>Gemini AI Engine</span>
            </span>
            <span className="text-emerald-400 font-medium">Active</span>
          </button>
          <button
            onClick={() => setActivePage('onboarding')}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-slate-800/60 hover:bg-slate-800 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Re-run Onboarding Wizard
          </button>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-30 bg-[#0B1120]/95 backdrop-blur-md border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <button onClick={() => setActivePage('landing')} className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
            <Compass className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white">
            Career<span className="text-purple-400">OS</span>
          </span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActivePage('agent')}
            className="px-2.5 py-1.5 rounded-lg bg-purple-600/20 border border-purple-500/30 text-purple-300 text-xs font-medium flex items-center gap-1"
          >
            <Bot className="w-3.5 h-3.5" /> AI Agent
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-800/80 text-slate-200"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-14 z-40 bg-[#070B14]/98 backdrop-blur-lg p-4 overflow-y-auto">
          <div className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActivePage(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium ${
                    active
                      ? 'bg-gradient-to-r from-purple-600/25 to-blue-600/25 text-white border border-purple-500/30'
                      : 'text-slate-300 hover:bg-slate-800/60'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-purple-400" />
                    {item.label}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 lg:pl-68 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {activePage === 'dashboard' && (
            <StudentDashboard
              profile={profile}
              activeCareer={activeCareer}
              stats={progressStats}
              opportunities={CURATED_OPPORTUNITIES}
              projects={[...CURATED_PROJECTS, ...aiProjects]}
              onNavigate={setActivePage}
              onLoadPersona={loadPersona}
            />
          )}

          {activePage === 'assessment' && (
            <CareerAssessmentModule
              profile={profile}
              careers={allCareers}
              results={assessmentResults}
              setResults={setAssessmentResults}
              customApiKey={customApiKey}
              onSelectCareer={(careerId) => {
                selectCareerGoal(careerId);
                setActivePage('roadmap');
              }}
              notify={notify}
            />
          )}

          {activePage === 'explorer' && (
            <CareerExplorerModule
              profile={profile}
              careers={allCareers}
              activeCareerId={activeCareer.id}
              onSelectCareer={(careerId) => {
                selectCareerGoal(careerId);
                setActivePage('roadmap');
              }}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'roadmap' && (
            <CareerRoadmapModule
              profile={profile}
              activeCareer={activeCareer}
              allCareers={allCareers}
              stats={progressStats}
              customApiKey={customApiKey}
              onToggleMilestone={toggleMilestone}
              onSelectCareerGoal={selectCareerGoal}
              onAddCustomCareer={(newCareer) => {
                setCustomCareers((prev) => [...prev, newCareer]);
                setProfile((prev) => ({ ...prev, careerGoalId: newCareer.id }));
                notify(`Generated custom AI roadmap for ${newCareer.title}!`);
              }}
              notify={notify}
            />
          )}

          {activePage === 'learning' && (
            <LearningHubModule
              profile={profile}
              activeCareer={activeCareer}
              stats={progressStats}
              resources={CURATED_RESOURCES}
              customApiKey={customApiKey}
              onToggleWeeklyTask={(taskId) => {
                setProfile((prev) => {
                  const exists = prev.completedWeeklyTasks.includes(taskId);
                  return {
                    ...prev,
                    completedWeeklyTasks: exists
                      ? prev.completedWeeklyTasks.filter((t) => t !== taskId)
                      : [...prev.completedWeeklyTasks, taskId]
                  };
                });
              }}
              notify={notify}
            />
          )}

          {activePage === 'projects' && (
            <ProjectBuilderModule
              profile={profile}
              activeCareer={activeCareer}
              projects={[...CURATED_PROJECTS, ...aiProjects]}
              customApiKey={customApiKey}
              onAddAiProject={(proj) => {
                setAiProjects((prev) => [proj, ...prev]);
                notify(`Generated custom project blueprint: ${proj.title}`);
              }}
              onToggleSave={toggleSaveProject}
              onToggleComplete={toggleCompleteProject}
              notify={notify}
            />
          )}

          {activePage === 'opportunities' && (
            <OpportunityHubModule
              profile={profile}
              activeCareer={activeCareer}
              opportunities={CURATED_OPPORTUNITIES}
              onToggleBookmark={toggleBookmarkOpportunity}
            />
          )}

          {activePage === 'agent' && (
            <AICareerAgentModule
              profile={profile}
              activeCareer={activeCareer}
              stats={progressStats}
              projects={[...CURATED_PROJECTS, ...aiProjects]}
              opportunities={CURATED_OPPORTUNITIES}
              customApiKey={customApiKey}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'profile' && (
            <StudentProfileModule
              profile={profile}
              careers={allCareers}
              onUpdateProfile={(updated) => {
                setProfile(updated);
                notify('Student profile updated & synced across all modules!');
              }}
              onLoadPersona={loadPersona}
            />
          )}
        </div>
      </main>
    </div>
  );
}

// ============================================================================
// 4. TOAST NOTIFICATION BANNER
// ============================================================================

function ToastBanner({ toast }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#0F172A] border border-purple-500/40 text-white px-4 py-3 rounded-2xl shadow-2xl shadow-purple-950/50 flex items-center gap-3 animate-fade-in">
      <div className="w-7 h-7 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
        <Sparkles className="w-4 h-4 text-purple-400" />
      </div>
      <p className="text-sm font-medium leading-snug">{toast.message}</p>
    </div>
  );
}

// ============================================================================
// 5. LANDING PAGE
// ============================================================================

function LandingPage({ onStartOnboarding, onExploreCareers, onLaunchAnanyaDemo, onGoDashboard }) {
  const modules = [
    {
      icon: Sparkles,
      title: '1. AI Career Discovery',
      desc: 'Exploratory aptitude & interest matching across Indian streams (MPC, BiPC, MEC, CEC, B.Tech, B.Sc, BBA).'
    },
    {
      icon: Map,
      title: '2. Personalized AI Roadmap',
      desc: 'Dynamic 10-stage step-by-step milestone roadmaps from Class 10 foundations to your first tech or business offer.'
    },
    {
      icon: BookOpen,
      title: '3. AI Learning Assistant',
      desc: 'Skill-gap analysis, daily study schedules tailored to your free hours, and verified NPTEL, Kaggle & official docs.'
    },
    {
      icon: Code2,
      title: '4. Project Builder',
      desc: 'Turn theory into GitHub-ready projects with step-by-step build checklists, tech stacks, and portfolio tracking.'
    },
    {
      icon: Trophy,
      title: '5. Opportunity Hub',
      desc: 'Discover Smart India Hackathon, Kaggle, AICTE internships, scholarships, and buildathons with deadline tracking.'
    },
    {
      icon: Bot,
      title: '6. Personal AI Career Agent',
      desc: 'Context-aware companion that knows your completed milestones and answers: "What should I do NEXT?"'
    }
  ];

  const journeySteps = [
    { stage: 'Class 10', label: 'Stream Clarity', detail: 'Compare MPC, BiPC, MEC, CEC & Diploma pathways with clarity.' },
    { stage: 'Class 12', label: 'Foundation & Coding', detail: 'Build core math/subject mastery + foundational Python & logic.' },
    { stage: 'UG Years 1–2', label: 'Skills & Projects', detail: 'Master frameworks, build 3+ portfolio projects & join hackathons.' },
    { stage: 'Final Year', label: 'Internships & Placements', detail: 'Crack summer internships, mock interviews & land your dream offer.' }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-tr from-purple-600/20 via-blue-600/15 to-transparent blur-3xl rounded-full" />

      {/* Top Navbar */}
      <header className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between border-b border-slate-800/60">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/25">
            <Compass className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-bold text-xl tracking-tight text-white">
              Career<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">OS</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onExploreCareers}
            className="hidden sm:inline-flex text-sm text-slate-300 hover:text-white px-3 py-2 transition"
          >
            Career Paths
          </button>
          <button
            onClick={onGoDashboard}
            className="text-sm font-medium text-slate-200 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 px-4 py-2 rounded-xl transition"
          >
            Open Workspace
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-medium mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Your Dreams. Your Roadmap. Your Future. • Built for Indian Students</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.12]">
          Your Career Has No Roadmap?{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-blue-400">
            We&apos;ll Build One.
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Meet your personal AI career companion. Discover your potential, learn the right skills, build real projects, find opportunities, and turn your ambitions into achievements.
        </p>

        {/* Primary & Secondary CTAs + Live Demo Launcher */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onStartOnboarding}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 shadow-lg shadow-purple-600/25 flex items-center justify-center gap-2 transition-all"
          >
            <span>Build My Career Roadmap</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onExploreCareers}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 flex items-center justify-center gap-2 transition"
          >
            <Compass className="w-4 h-4 text-blue-400" />
            <span>Explore Career Paths</span>
          </button>
        </div>

        {/* Instant Hackathon Demo Banner */}
        <div className="mt-8 inline-flex flex-col sm:flex-row items-center gap-3 p-2.5 pl-4 rounded-2xl bg-[#0D1425]/90 border border-slate-800 shadow-xl">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>
              <strong>Live Demo Journey:</strong> Ananya (Class 12 MPC • Basic Python → AI Engineer)
            </span>
          </div>
          <button
            onClick={onLaunchAnanyaDemo}
            className="px-4 py-1.5 rounded-xl text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25 flex items-center gap-1.5 transition"
          >
            <Play className="w-3.5 h-3.5" /> Launch Ananya&apos;s Workspace
          </button>
        </div>
      </section>

      {/* Class 10 to First Job Journey Visualization */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-slate-800/70">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            One Connected Journey: Class 10 to Your First Job
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl mx-auto">
            Instead of scattered advice across dozens of websites, CareerOS adapts to your exact stage and progress.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {journeySteps.map((step, idx) => (
            <div
              key={step.stage}
              className="relative p-5 rounded-2xl bg-[#0B1120] border border-slate-800/90 hover:border-purple-500/40 transition"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-purple-500/15 text-purple-300 border border-purple-500/25">
                  {step.stage}
                </span>
                <span className="text-xs text-slate-500 font-mono">0{idx + 1}</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-1.5">{step.label}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6 Core Modules Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-slate-800/70">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Six Interconnected AI Modules
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl mx-auto">
            Every milestone you check off updates your readiness score, skill gaps, project recommendations, and AI Career Agent context.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.title}
                className="p-6 rounded-2xl bg-[#0B1120]/90 border border-slate-800/90 hover:border-blue-500/40 transition group"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/30 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{mod.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{mod.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Final CTA Box */}
        <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-purple-900/30 via-[#0F172A] to-blue-900/30 border border-purple-500/30 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            Ready to build your personalized career operating system?
          </h3>
          <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-xl mx-auto">
            Takes 60 seconds. Get your tailored roadmap, daily study plan, project ideas, and AI career companion immediately.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={onStartOnboarding}
              className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-95 transition"
            >
              Start 7-Step Onboarding
            </button>
            <button
              onClick={onLaunchAnanyaDemo}
              className="px-6 py-3 rounded-xl font-semibold text-slate-200 bg-slate-900 border border-slate-700 hover:bg-slate-800 transition"
            >
              Try Demo Journey First
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 6. 7-STEP STUDENT ONBOARDING WIZARD
// ============================================================================

function OnboardingWizard({ initialProfile, careers, onComplete, onCancel }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: initialProfile.name || '',
    educationLevel: initialProfile.educationLevel || 'Class 12 / Intermediate',
    stream: initialProfile.stream || 'MPC (Maths, Physics, Chemistry)',
    interests: initialProfile.interests || ['Artificial Intelligence & ML'],
    strengths: initialProfile.strengths || ['Mathematics'],
    careerGoalId: initialProfile.careerGoalId || 'ai-engineer',
    dailyHours: initialProfile.dailyHours || 2
  });

  const toggleChip = (field, val) => {
    setForm((prev) => {
      const list = prev[field];
      const exists = list.includes(val);
      return {
        ...prev,
        [field]: exists ? list.filter((i) => i !== val) : [...list, val]
      };
    });
  };

  const handleFinish = () => {
    const chosenCareer = careers.find((c) => c.id === form.careerGoalId) || careers[0];
    onComplete({
      ...initialProfile,
      name: form.name.trim() || 'Student',
      educationLevel: form.educationLevel,
      stream: form.stream,
      interests: form.interests.length ? form.interests : ['Problem Solving & Algorithms'],
      strengths: form.strengths.length ? form.strengths : ['Analytical Thinking'],
      careerGoalId: chosenCareer.id,
      dailyHours: Number(form.dailyHours) || 2,
      completedMilestones: [],
      savedProjectIds: ['proj-1'],
      completedProjectIds: [],
      bookmarkedOpportunityIds: ['opp-1', 'opp-2'],
      completedWeeklyTasks: [],
      studyStreak: 1
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-2xl w-full bg-[#0B1120] border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
        {/* Top Progress Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
              <Compass className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white">CareerOS Setup</span>
          </div>
          <button onClick={onCancel} className="text-xs text-slate-400 hover:text-white">
            Back to Home
          </button>
        </div>

        {/* 7-Step Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-xs text-slate-400 mb-2">
            <span>Step {step} of 7</span>
            <span>{Math.round((step / 7) * 100)}% Complete</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-300"
              style={{ width: `${(step / 7) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-2xl font-bold text-white">Welcome! Let&apos;s start with your name & education stage.</h2>
              <p className="text-sm text-slate-400 mt-1">CareerOS tailors guidance from Class 10 boards to final-year placements.</p>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Your Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Ananya Sharma"
                className="w-full bg-[#070B14] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">Current Education Level</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {EDUCATION_LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setForm({ ...form, educationLevel: lvl })}
                    className={`p-3.5 rounded-xl text-left text-sm font-medium border transition ${
                      form.educationLevel === lvl
                        ? 'bg-purple-600/20 border-purple-500 text-white'
                        : 'bg-[#070B14] border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-2xl font-bold text-white">Select your Stream or Degree Pathway</h2>
              <p className="text-sm text-slate-400 mt-1">Supports Indian Junior College (MPC/BiPC/MEC/CEC), Diploma, and Undergraduate tracks.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {STREAMS_COURSES.map((st) => (
                <button
                  key={st}
                  onClick={() => setForm({ ...form, stream: st })}
                  className={`p-3.5 rounded-xl text-left text-sm font-medium border transition ${
                    form.stream === st
                      ? 'bg-blue-600/20 border-blue-500 text-white'
                      : 'bg-[#070B14] border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-2xl font-bold text-white">What topics excite your curiosity?</h2>
              <p className="text-sm text-slate-400 mt-1">Select 1 to 4 areas you enjoy exploring.</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {INTEREST_OPTIONS.map((item) => {
                const selected = form.interests.includes(item);
                return (
                  <button
                    key={item}
                    onClick={() => toggleChip('interests', item)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition ${
                      selected
                        ? 'bg-purple-600/25 border-purple-500 text-white'
                        : 'bg-[#070B14] border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-2xl font-bold text-white">What are your current strengths & skills?</h2>
              <p className="text-sm text-slate-400 mt-1">We use this to calculate your skill gaps and skip topics you already know.</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {STRENGTH_OPTIONS.map((item) => {
                const selected = form.strengths.includes(item);
                return (
                  <button
                    key={item}
                    onClick={() => toggleChip('strengths', item)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition ${
                      selected
                        ? 'bg-emerald-600/20 border-emerald-500 text-emerald-200'
                        : 'bg-[#070B14] border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-2xl font-bold text-white">Choose your Target Career Goal</h2>
              <p className="text-sm text-slate-400 mt-1">Undecided? Pick the closest match—you can take our AI Career Assessment anytime.</p>
            </div>
            <div className="space-y-2.5">
              {careers.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setForm({ ...form, careerGoalId: c.id })}
                  className={`w-full p-4 rounded-xl text-left border transition flex items-center justify-between ${
                    form.careerGoalId === c.id
                      ? 'bg-gradient-to-r from-purple-600/20 to-blue-600/20 border-purple-500 text-white'
                      : 'bg-[#070B14] border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="font-semibold text-sm sm:text-base">{c.title}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{c.salaryRange} • {c.category}</div>
                  </div>
                  {form.careerGoalId === c.id && <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white">How many hours can you dedicate daily?</h2>
              <p className="text-sm text-slate-400 mt-1">Your daily study planner and weekly targets will adapt to this exact schedule.</p>
            </div>
            <div className="p-6 rounded-2xl bg-[#070B14] border border-slate-800 text-center">
              <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                {form.dailyHours} Hours / Day
              </div>
              <p className="text-xs text-slate-400 mt-1">
                ≈ {Math.round(form.dailyHours * 7)} hours of focused career growth every week
              </p>
              <input
                type="range"
                min="1"
                max="6"
                step="0.5"
                value={form.dailyHours}
                onChange={(e) => setForm({ ...form, dailyHours: parseFloat(e.target.value) })}
                className="w-full mt-6 accent-purple-500 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-2">
                <span>1 hr (Board Exam Pace)</span>
                <span>2–3 hrs (Balanced)</span>
                <span>6 hrs (Intensive Sprint)</span>
              </div>
            </div>
          </div>
        )}

        {step === 7 && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Your CareerOS Profile is Ready!</h2>
                <p className="text-sm text-slate-400">Review your personalized configuration before launching your dashboard.</p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#070B14] border border-slate-800 space-y-3 text-sm">
              <div className="flex justify-between py-1 border-b border-slate-800/80">
                <span className="text-slate-400">Student Name</span>
                <span className="font-semibold text-white">{form.name || 'Student'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/80">
                <span className="text-slate-400">Education & Stream</span>
                <span className="font-semibold text-white">{form.educationLevel} • {form.stream.split(' ')[0]}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/80">
                <span className="text-slate-400">Target Career</span>
                <span className="font-semibold text-purple-400">
                  {careers.find((c) => c.id === form.careerGoalId)?.title}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Daily Commitment</span>
                <span className="font-semibold text-emerald-400">{form.dailyHours} hrs / day</span>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-8 flex items-center justify-between pt-5 border-t border-slate-800">
          <button
            onClick={() => (step > 1 ? setStep(step - 1) : onCancel())}
            className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 flex items-center gap-1.5"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{step === 1 ? 'Cancel' : 'Previous'}</span>
          </button>

          {step < 7 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-95 flex items-center gap-1.5"
            >
              <span>Continue</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-emerald-500 to-blue-600 hover:opacity-95 flex items-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              <Sparkles className="w-4 h-4" />
              <span>Launch My Dashboard</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 7. STUDENT DASHBOARD
// ============================================================================

function StudentDashboard({ profile, activeCareer, stats, opportunities, projects, onNavigate, onLoadPersona }) {
  const savedProjects = projects.filter((p) => profile.savedProjectIds?.includes(p.id));
  const trackedOpps = opportunities.filter((o) => profile.bookmarkedOpportunityIds?.includes(o.id));

  // Weekly Learning Activity Data (Dynamic based on dailyHours & streak)
  const weeklyBars = [
    { day: 'Mon', hrs: Number((profile.dailyHours * 0.9).toFixed(1)) },
    { day: 'Tue', hrs: Number((profile.dailyHours * 1.1).toFixed(1)) },
    { day: 'Wed', hrs: Number((profile.dailyHours * 0.8).toFixed(1)) },
    { day: 'Thu', hrs: Number((profile.dailyHours * 1.0).toFixed(1)) },
    { day: 'Fri', hrs: Number((profile.dailyHours * 1.15).toFixed(1)) },
    { day: 'Sat', hrs: Number((profile.dailyHours * 1.25).toFixed(1)) },
    { day: 'Sun', hrs: Number((profile.dailyHours * 0.5).toFixed(1)) }
  ];
  const maxBar = Math.max(...weeklyBars.map((b) => b.hrs), 3);

  return (
    <div className="space-y-6">
      {/* Top Welcome Header + Persona Quick Switcher */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 bg-[#0B1120] border border-slate-800/90 rounded-2xl p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-500/15 text-purple-300 border border-purple-500/30">
              {profile.educationLevel} • {profile.stream.split(' ')[0]}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/15 text-blue-300 border border-blue-500/30">
              Goal: {activeCareer.title}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Welcome back, {profile.name.split(' ')[0]}!
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Daily target: <span className="text-slate-200 font-medium">{profile.dailyHours} hrs/day</span> • {stats.completedCount} of {stats.totalMilestones} roadmap milestones completed.
          </p>
        </div>

        {/* Live Hackathon Persona Switcher */}
        <div className="flex flex-col sm:items-end gap-2">
          <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
            Demo Student Journeys
          </span>
          <div className="flex flex-wrap gap-1.5">
            {[
              { key: 'ananya', label: 'Ananya (12th MPC)' },
              { key: 'rohan', label: 'Rohan (Class 10)' },
              { key: 'priya', label: 'Priya (B.Tech)' },
              { key: 'arjun', label: 'Arjun (12th MEC)' }
            ].map((p) => (
              <button
                key={p.key}
                onClick={() => onLoadPersona(p.key)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
                  profile.name.toLowerCase().startsWith(p.key)
                    ? 'bg-purple-600/25 border-purple-500 text-white'
                    : 'bg-[#070B14] border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* HERO DIFFERENTIATOR CARD: "YOUR NEXT BEST MOVE" */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-900/40 via-[#0F172A] to-blue-900/40 border border-purple-500/40 p-6 shadow-xl shadow-purple-950/20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-200 text-xs font-semibold">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>YOUR NEXT BEST MOVE • Progress-Aware AI Guidance</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              {stats.nextBestMoveTitle}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {stats.nextBestMoveDetail}
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap gap-3 shrink-0">
            <button
              onClick={() => onNavigate(stats.nextBestMoveTargetPage)}
              className="px-5 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-95 flex items-center gap-2 shadow-lg shadow-purple-600/25 transition"
            >
              <span>{stats.nextBestMoveActionLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('agent')}
              className="px-4 py-3 rounded-xl font-semibold text-sm text-slate-200 bg-slate-900/90 border border-slate-700 hover:bg-slate-800 flex items-center gap-2 transition"
            >
              <Bot className="w-4 h-4 text-purple-400" />
              <span>Ask AI Agent</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#0B1120] border border-slate-800/90">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
            <span>CAREER READINESS SCORE</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">{stats.readinessScore}</span>
            <span className="text-xs text-slate-400">/ 100</span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full mt-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-blue-500"
              style={{ width: `${stats.readinessScore}%` }}
            />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0B1120] border border-slate-800/90">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
            <span>ROADMAP COMPLETION</span>
            <Map className="w-4 h-4 text-purple-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">{stats.roadmapCompletion}%</span>
            <span className="text-xs text-slate-400">
              ({stats.completedCount}/{stats.totalMilestones} steps)
            </span>
          </div>
          <div className="w-full h-1.5 bg-slate-800 rounded-full mt-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
              style={{ width: `${stats.roadmapCompletion}%` }}
            />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#0B1120] border border-slate-800/90">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
            <span>SKILLS ACQUIRED</span>
            <Award className="w-4 h-4 text-blue-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white">{stats.acquiredSkills.length}</span>
            <span className="text-xs text-slate-400">verified milestones</span>
          </div>
          <p className="text-xs text-slate-400 mt-3 truncate">
            {stats.acquiredSkills.slice(0, 3).join(', ') || 'Start Stage 1 to unlock'}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0B1120] border border-slate-800/90">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
            <span>ACTIVE PROJECTS & OPPS</span>
            <Code2 className="w-4 h-4 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-white">{savedProjects.length}</span>
            <span className="text-xs text-slate-400">projects • {trackedOpps.length} bookmarked</span>
          </div>
          <button
            onClick={() => onNavigate('projects')}
            className="text-xs text-purple-400 hover:text-purple-300 mt-3 inline-flex items-center gap-1"
          >
            <span>Open Project Workspace</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Middle Row: Weekly Learning Progress Chart + Skills Acquired */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Learning Progress Chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-[#0B1120] border border-slate-800/90">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white">Weekly Learning Momentum</h3>
              <p className="text-xs text-slate-400">
                Target: {profile.dailyHours} hrs/day ({(profile.dailyHours * 7).toFixed(1)} hrs/week)
              </p>
            </div>
            <button
              onClick={() => onNavigate('learning')}
              className="text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
            >
              Daily Study Plan →
            </button>
          </div>

          <div className="grid grid-cols-7 gap-3 items-end h-44 pt-4">
            {weeklyBars.map((bar) => {
              const heightPct = Math.round((bar.hrs / maxBar) * 100);
              return (
                <div key={bar.day} className="flex flex-col items-center h-full justify-end gap-2">
                  <span className="text-[11px] font-medium text-slate-300">{bar.hrs}h</span>
                  <div className="w-full max-w-[38px] bg-slate-800/70 rounded-t-xl h-32 flex items-end overflow-hidden">
                    <div
                      className="w-full bg-gradient-to-t from-purple-600 to-blue-500 rounded-t-xl transition-all duration-500"
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-400">{bar.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Skills Acquired & Target Gap */}
        <div className="p-6 rounded-2xl bg-[#0B1120] border border-slate-800/90 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white mb-1">Skills Snapshot</h3>
            <p className="text-xs text-slate-400 mb-4">Acquired vs. Target {activeCareer.title} Stack</p>

            <div className="mb-4">
              <span className="text-[11px] uppercase tracking-wider text-emerald-400 font-semibold block mb-2">
                Unlocked ({stats.acquiredSkills.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {stats.acquiredSkills.map((sk) => (
                  <span
                    key={sk}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                  >
                    ✓ {sk}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block mb-2">
                Up Next in Target Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeCareer.coreSkills
                  .filter((cs) => !stats.acquiredSkills.some((a) => a.toLowerCase().includes(cs.toLowerCase().split(' ')[0])))
                  .slice(0, 4)
                  .map((sk) => (
                    <span
                      key={sk}
                      className="px-2.5 py-1 rounded-lg text-xs bg-slate-800/90 text-slate-300 border border-slate-700"
                    >
                      {sk}
                    </span>
                  ))}
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('learning')}
            className="mt-5 w-full py-2.5 rounded-xl text-xs font-semibold text-purple-300 bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/20 transition"
          >
            Analyze Full Skill Gap
          </button>
        </div>
      </div>

      {/* Bottom Row: Active Projects + Upcoming Bookmarked Opportunities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-[#0B1120] border border-slate-800/90">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Active & Saved Projects</h3>
            <button onClick={() => onNavigate('projects')} className="text-xs text-purple-400 hover:underline">
              View All
            </button>
          </div>
          {savedProjects.length === 0 ? (
            <p className="text-sm text-slate-400">No saved projects yet. Explore Project Builder to start building!</p>
          ) : (
            <div className="space-y-3">
              {savedProjects.map((proj) => {
                const isDone = profile.completedProjectIds?.includes(proj.id);
                return (
                  <div
                    key={proj.id}
                    className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm text-white">{proj.title}</span>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full ${
                            isDone
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-amber-500/15 text-amber-300'
                          }`}
                        >
                          {isDone ? 'Portfolio Ready' : proj.difficulty}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{proj.techStack.join(' • ')}</p>
                    </div>
                    <button
                      onClick={() => onNavigate('projects')}
                      className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="p-6 rounded-2xl bg-[#0B1120] border border-slate-800/90">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Tracked Opportunities</h3>
            <button onClick={() => onNavigate('opportunities')} className="text-xs text-blue-400 hover:underline">
              Discover More
            </button>
          </div>
          {trackedOpps.length === 0 ? (
            <p className="text-sm text-slate-400">Bookmark hackathons or internships in Opportunity Hub to track deadlines here.</p>
          ) : (
            <div className="space-y-3">
              {trackedOpps.map((opp) => (
                <div
                  key={opp.id}
                  className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm text-white">{opp.title}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300">
                        {opp.type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      {opp.organization} • <span className="text-amber-300">{opp.deadline}</span>
                    </p>
                  </div>
                  <a
                    href={opp.applyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300"
                    title="Official Portal"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 8. MODULE 1 (PART A): INTERACTIVE AI CAREER DISCOVERY & ASSESSMENT
// ============================================================================

function CareerAssessmentModule({ profile, careers, results, setResults, customApiKey, onSelectCareer, notify }) {
  const [answers, setAnswers] = useState({
    favoriteSubjects: profile.stream.includes('BiPC')
      ? 'Biology & Chemistry'
      : profile.stream.includes('MEC')
      ? 'Mathematics & Economics'
      : 'Mathematics & Computer Science',
    interests: profile.interests.join(', '),
    strengths: profile.strengths.join(', '),
    weaknesses: profile.weaknesses || 'Public speaking & large system architecture',
    hobbies: 'Solving logic puzzles, exploring new apps, reading tech/science stories',
    personality: 'Analytical, curious, and builder-minded',
    workingStyle: profile.workingStyle || 'Deep-focus problem solving + collaborative hackathons',
    ambitions: profile.ambition || 'Build high-impact technology solutions and achieve financial independence'
  });

  const [loading, setLoading] = useState(false);

  const runDiscovery = async () => {
    setLoading(true);
    const prompt = `Analyze this Indian student's profile and assessment responses to recommend their Top 5 exploratory career paths:
Education: ${profile.educationLevel}, Stream: ${profile.stream}
Favorite Subjects: ${answers.favoriteSubjects}
Interests: ${answers.interests}
Strengths: ${answers.strengths}
Weaknesses: ${answers.weaknesses}
Hobbies: ${answers.hobbies}
Personality: ${answers.personality}
Working Style: ${answers.workingStyle}
Career Ambitions: ${answers.ambitions}

Map recommendations where possible to these catalog IDs: ai-engineer, fullstack-dev, data-scientist, fintech-analyst, biotech-computational, product-ux-designer.`;

    const schema = {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          catalogId: { type: 'STRING' },
          title: { type: 'STRING' },
          suitabilityScore: { type: 'NUMBER' },
          whyItMatches: { type: 'STRING' },
          requiredQualifications: { type: 'STRING' },
          expectedSkills: { type: 'ARRAY', items: { type: 'STRING' } },
          futureOpportunities: { type: 'STRING' },
          alternatives: { type: 'ARRAY', items: { type: 'STRING' } }
        },
        required: [
          'catalogId',
          'title',
          'suitabilityScore',
          'whyItMatches',
          'requiredQualifications',
          'expectedSkills',
          'futureOpportunities',
          'alternatives'
        ]
      }
    };

    const res = await callGeminiAPI({
      prompt,
      systemInstruction:
        'You are an empathetic, deeply knowledgeable Indian academic and career counselor. Provide realistic, exploratory career guidance tailored to Indian entrance exams, streams, and industry demand. Never claim this is a clinical psychometric test.',
      responseSchema: schema,
      userApiKey: customApiKey
    });

    if (res.ok && Array.isArray(res.data) && res.data.length > 0) {
      setResults(res.data.slice(0, 5));
      notify('AI Career Discovery analysis complete!');
    } else {
      // Intelligent deterministic scoring fallback based on student's actual inputs
      const textBlob = `${profile.stream} ${answers.favoriteSubjects} ${answers.interests} ${answers.strengths} ${answers.ambitions}`.toLowerCase();
      const scored = careers.map((c) => {
        let score = 68;
        if (c.streams.includes(profile.stream)) score += 12;
        if (textBlob.includes('ai') || textBlob.includes('math') || textBlob.includes('python')) {
          if (c.id === 'ai-engineer') score += 16;
          if (c.id === 'data-scientist') score += 12;
        }
        if (textBlob.includes('web') || textBlob.includes('software') || textBlob.includes('app')) {
          if (c.id === 'fullstack-dev') score += 15;
        }
        if (textBlob.includes('finance') || textBlob.includes('economics') || textBlob.includes('commerce') || textBlob.includes('mec')) {
          if (c.id === 'fintech-analyst') score += 18;
        }
        if (textBlob.includes('bio') || textBlob.includes('health') || textBlob.includes('bipc')) {
          if (c.id === 'biotech-computational') score += 19;
        }
        if (textBlob.includes('design') || textBlob.includes('creative') || textBlob.includes('ui')) {
          if (c.id === 'product-ux-designer') score += 16;
        }
        score = Math.min(97, score);

        return {
          catalogId: c.id,
          title: c.title,
          suitabilityScore: score,
          whyItMatches: `Matches your ${profile.stream.split(' ')[0]} foundation, strengths in ${answers.strengths}, and ${answers.workingStyle.toLowerCase()} style.`,
          requiredQualifications: c.examsAndDegrees,
          expectedSkills: c.coreSkills,
          futureOpportunities: c.futureOpportunities,
          alternatives: c.alternatives
        };
      });

      scored.sort((a, b) => b.suitabilityScore - a.suitabilityScore);
      setResults(scored.slice(0, 5));
      notify('Generated Top 5 Career Matches based on your profile!');
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">AI Career Discovery & Assessment</h1>
        <p className="text-sm text-slate-400 mt-1">
          Answer 8 holistic prompts about your subjects, personality, and working style to uncover your Top 5 career matches.
        </p>
      </div>

      {/* Mandatory Exploratory Disclaimer Banner */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-amber-200/90 leading-relaxed">
          <strong>Exploratory AI Guidance Notice:</strong> Recommendations generated by CareerOS are exploratory insights designed to help you research pathways and build skills—they are not a scientifically validated clinical psychometric test.
        </p>
      </div>

      {/* Interactive Assessment Form */}
      <div className="p-6 rounded-2xl bg-[#0B1120] border border-slate-800/90 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { key: 'favoriteSubjects', label: '1. Favorite Academic Subjects' },
            { key: 'interests', label: '2. Core Interests & Curiosity Areas' },
            { key: 'strengths', label: '3. Key Strengths & Existing Skills' },
            { key: 'weaknesses', label: '4. Areas You Want to Improve (Weaknesses)' },
            { key: 'hobbies', label: '5. Hobbies & Free-Time Activities' },
            { key: 'personality', label: '6. Personality Traits' },
            { key: 'workingStyle', label: '7. Preferred Working & Learning Style' },
            { key: 'ambitions', label: '8. Long-Term Career Ambitions' }
          ].map((field) => (
            <div key={field.key}>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">{field.label}</label>
              <input
                type="text"
                value={answers[field.key]}
                onChange={(e) => setAnswers({ ...answers, [field.key]: e.target.value })}
                className="w-full bg-[#070B14] border border-slate-700/90 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={runDiscovery}
            disabled={loading}
            className="px-6 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-95 disabled:opacity-60 flex items-center gap-2 shadow-lg shadow-purple-600/20"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>{loading ? 'Analyzing Your Profile...' : 'Generate Top 5 Career Matches'}</span>
          </button>
        </div>
      </div>

      {/* Top 5 Results Dashboard */}
      {results && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white">Your Top 5 Recommended Career Paths</h2>
          <div className="grid grid-cols-1 gap-4">
            {results.map((item, idx) => (
              <div
                key={item.title + idx}
                className="p-6 rounded-2xl bg-[#0B1120] border border-slate-800 hover:border-purple-500/40 transition"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  <div className="space-y-2 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-purple-600/20 text-purple-300 border border-purple-500/30">
                        #{idx + 1} Match
                      </span>
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        {item.suitabilityScore}% Suitability Score
                      </span>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed">{item.whyItMatches}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                      <div className="p-3 rounded-xl bg-[#070B14] border border-slate-800">
                        <span className="text-slate-400 font-semibold block mb-1">Indian Education Pathway</span>
                        <span className="text-slate-200">{item.requiredQualifications}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-[#070B14] border border-slate-800">
                        <span className="text-slate-400 font-semibold block mb-1">Future Opportunities</span>
                        <span className="text-slate-200">{item.futureOpportunities}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pt-2">
                      <span className="text-xs text-slate-400 mr-1">Expected Skills:</span>
                      {item.expectedSkills.map((sk) => (
                        <span key={sk} className="px-2.5 py-0.5 rounded-md text-xs bg-slate-800 text-slate-200">
                          {sk}
                        </span>
                      ))}
                    </div>

                    {item.alternatives?.length > 0 && (
                      <p className="text-xs text-slate-400 pt-1">
                        <strong>Alternative Options:</strong> {item.alternatives.join(' • ')}
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => onSelectCareer(item.catalogId || 'ai-engineer')}
                    className="shrink-0 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-95 flex items-center gap-2"
                  >
                    <span>Adopt This Roadmap</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 9. MODULE 1 (PART B): CAREER EXPLORER
// ============================================================================

function CareerExplorerModule({ profile, careers, activeCareerId, onSelectCareer, onNavigate }) {
  const [streamFilter, setStreamFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCareers = useMemo(() => {
    return careers.filter((c) => {
      const matchesStream =
        streamFilter === 'All' ||
        (streamFilter === 'My Stream' && c.streams.includes(profile.stream)) ||
        c.streams.some((s) => s.toLowerCase().includes(streamFilter.toLowerCase()));
      const matchesSearch =
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.coreSkills.some((sk) => sk.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesStream && matchesSearch;
    });
  }, [careers, streamFilter, searchQuery, profile.stream]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Career Explorer</h1>
          <p className="text-sm text-slate-400 mt-1">
            Explore high-growth careers mapped to Indian streams (MPC, BiPC, MEC, CEC, B.Tech, B.Sc, BBA).
          </p>
        </div>
        <button
          onClick={() => onNavigate('assessment')}
          className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-purple-600/20 text-purple-300 border border-purple-500/30 hover:bg-purple-600/30 flex items-center gap-2 self-start"
        >
          <Sparkles className="w-4 h-4" /> Take AI Discovery Quiz
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search career roles, Python, FinTech, Biotech..."
            className="w-full bg-[#0B1120] border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['All', 'My Stream', 'MPC', 'BiPC', 'MEC', 'B.Tech'].map((tab) => (
            <button
              key={tab}
              onClick={() => setStreamFilter(tab)}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition ${
                streamFilter === tab
                  ? 'bg-purple-600/25 border-purple-500 text-white'
                  : 'bg-[#0B1120] border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Career Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredCareers.map((c) => {
          const isCurrent = c.id === activeCareerId;
          return (
            <div
              key={c.id}
              className={`p-6 rounded-2xl bg-[#0B1120] border transition flex flex-col justify-between ${
                isCurrent ? 'border-purple-500/60 shadow-lg shadow-purple-950/20' : 'border-slate-800/90 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <span className="text-xs font-medium text-blue-400">{c.category}</span>
                    <h3 className="text-xl font-bold text-white mt-0.5">{c.title}</h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shrink-0">
                    {c.salaryRange}
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed mt-2">{c.description}</p>

                <div className="mt-4 p-3 rounded-xl bg-[#070B14] border border-slate-800 text-xs text-slate-300">
                  <span className="text-slate-400 font-semibold block mb-1">Recommended Indian Pathway:</span>
                  {c.examsAndDegrees}
                </div>

                <div className="mt-4">
                  <span className="text-xs text-slate-400 block mb-1.5">Core Skills Stack:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {c.coreSkills.map((sk) => (
                      <span key={sk} className="px-2.5 py-1 rounded-lg text-xs bg-slate-800/80 text-slate-200">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">{c.roadmapStages?.length || 4} Roadmap Stages</span>
                <button
                  onClick={() => onSelectCareer(c.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                    isCurrent
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:opacity-95'
                  }`}
                >
                  {isCurrent ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> Active Career Goal
                    </>
                  ) : (
                    <>
                      <span>Set Goal & View Roadmap</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 10. MODULE 2: PERSONALIZED AI CAREER ROADMAP
// ============================================================================

function CareerRoadmapModule({
  profile,
  activeCareer,
  allCareers,
  stats,
  customApiKey,
  onToggleMilestone,
  onSelectCareerGoal,
  onAddCustomCareer,
  notify
}) {
  const [showAltPaths, setShowAltPaths] = useState(true);
  const [customGoalInput, setCustomGoalInput] = useState('');
  const [generating, setGenerating] = useState(false);

  const handleGenerateCustomRoadmap = async (e) => {
    e.preventDefault();
    if (!customGoalInput.trim()) return;
    setGenerating(true);

    const prompt = `Generate a personalized 6-stage career roadmap for an Indian student (${profile.educationLevel}, ${profile.stream}) whose goal is: "${customGoalInput}". Include estimated durations, alternative paths, next steps, and 2-3 concrete milestones per stage.`;

    const schema = {
      type: 'OBJECT',
      properties: {
        title: { type: 'STRING' },
        category: { type: 'STRING' },
        salaryRange: { type: 'STRING' },
        examsAndDegrees: { type: 'STRING' },
        description: { type: 'STRING' },
        coreSkills: { type: 'ARRAY', items: { type: 'STRING' } },
        roadmapStages: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              stage: { type: 'NUMBER' },
              title: { type: 'STRING' },
              duration: { type: 'STRING' },
              altPath: { type: 'STRING' },
              nextStep: { type: 'STRING' },
              milestones: {
                type: 'ARRAY',
                items: {
                  type: 'OBJECT',
                  properties: {
                    id: { type: 'STRING' },
                    text: { type: 'STRING' },
                    skill: { type: 'STRING' }
                  },
                  required: ['id', 'text', 'skill']
                }
              }
            },
            required: ['stage', 'title', 'duration', 'altPath', 'nextStep', 'milestones']
          }
        }
      },
      required: ['title', 'category', 'salaryRange', 'examsAndDegrees', 'description', 'coreSkills', 'roadmapStages']
    };

    const res = await callGeminiAPI({
      prompt,
      systemInstruction: 'Create an actionable, realistic Indian student career roadmap in JSON.',
      responseSchema: schema,
      userApiKey: customApiKey
    });

    const slug = `custom-${Date.now()}`;
    if (res.ok && res.data?.roadmapStages?.length) {
      onAddCustomCareer({
        id: slug,
        streams: [profile.stream],
        demand: 'High',
        futureOpportunities: `Senior roles and specialization in ${res.data.title}`,
        alternatives: ['Product Manager', 'Domain Specialist'],
        ...res.data
      });
    } else {
      // Structured instant fallback if offline
      onAddCustomCareer({
        id: slug,
        title: customGoalInput.trim(),
        category: 'Custom Career Track',
        streams: [profile.stream],
        salaryRange: '₹6 LPA – ₹25+ LPA',
        demand: 'Growing',
        examsAndDegrees: `${profile.stream} → Relevant Bachelor's / Specialization + Portfolio`,
        description: `Tailored step-by-step career execution roadmap for ${customGoalInput.trim()}.`,
        coreSkills: ['Domain Foundations', 'Core Tools & Software', 'Real-World Projects', 'Portfolio & Networking', 'Interview Mastery'],
        futureOpportunities: `Leadership, consulting, and specialist roles in ${customGoalInput.trim()}.`,
        alternatives: ['Product Analyst', 'Domain Consultant'],
        roadmapStages: [
          {
            stage: 1,
            title: 'Core Foundations & Industry Literacy',
            duration: '3 Weeks',
            altPath: 'Audit free NPTEL / university foundational courses.',
            nextStep: 'Master core terminology, tools, and fundamentals.',
            milestones: [
              { id: `${slug}-1-1`, text: `Master fundamental concepts of ${customGoalInput.trim()}`, skill: 'Domain Foundations' },
              { id: `${slug}-1-2`, text: 'Set up essential industry tools and workspace', skill: 'Core Tooling' }
            ]
          },
          {
            stage: 2,
            title: 'Practical Skill Application & Mini-Builds',
            duration: '4 Weeks',
            altPath: 'Document weekly progress publicly on LinkedIn/GitHub.',
            nextStep: 'Build 2 hands-on case studies or prototypes.',
            milestones: [
              { id: `${slug}-2-1`, text: 'Complete first hands-on mini project / case study', skill: 'Applied Execution' },
              { id: `${slug}-2-2`, text: 'Complete intermediate capstone project', skill: 'Capstone Portfolio' }
            ]
          },
          {
            stage: 3,
            title: 'Internships, Competitions & Placement Prep',
            duration: '5 Weeks',
            altPath: 'Participate in national competitions on Unstop/SIH.',
            nextStep: 'Apply to internships with your verified portfolio.',
            milestones: [
              { id: `${slug}-3-1`, text: 'Build ATS-ready 1-page resume & portfolio showcase', skill: 'Career Branding' },
              { id: `${slug}-3-2`, text: 'Complete 5 mock interviews & apply to target roles', skill: 'Interview Readiness' }
            ]
          }
        ]
      });
    }
    setCustomGoalInput('');
    setGenerating(false);
  };

  return (
    <div className="space-y-6">
      {/* Header & Goal Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-[#0B1120] border border-slate-800/90 rounded-2xl p-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">
            Interactive Career Roadmap
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-0.5">{activeCareer.title}</h1>
          <p className="text-sm text-slate-400 mt-1">{activeCareer.examsAndDegrees}</p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <select
            value={activeCareer.id}
            onChange={(e) => onSelectCareerGoal(e.target.value)}
            className="bg-[#070B14] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
          >
            {allCareers.map((c) => (
              <option key={c.id} value={c.id}>
                Goal: {c.title}
              </option>
            ))}
          </select>

          <button
            onClick={() => setShowAltPaths(!showAltPaths)}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-medium border transition ${
              showAltPaths
                ? 'bg-blue-500/15 border-blue-500/40 text-blue-300'
                : 'bg-[#070B14] border-slate-800 text-slate-400'
            }`}
          >
            {showAltPaths ? '✓ Alt Paths Shown' : 'Show Alt Paths'}
          </button>
        </div>
      </div>

      {/* Custom Goal AI Generator Bar */}
      <form
        onSubmit={handleGenerateCustomRoadmap}
        className="p-4 rounded-2xl bg-[#0B1120] border border-slate-800/90 flex flex-col sm:flex-row gap-3"
      >
        <input
          type="text"
          value={customGoalInput}
          onChange={(e) => setCustomGoalInput(e.target.value)}
          placeholder="Want a different career? Enter any goal (e.g., Robotics Engineer, Chartered Accountant, Cloud Architect)..."
          className="flex-1 bg-[#070B14] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
        />
        <button
          type="submit"
          disabled={generating || !customGoalInput.trim()}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-95 disabled:opacity-50 flex items-center justify-center gap-2 shrink-0"
        >
          {generating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          <span>{generating ? 'Building Roadmap...' : 'Generate AI Roadmap'}</span>
        </button>
      </form>

      {/* Overall Progress Bar */}
      <div className="p-5 rounded-2xl bg-[#0B1120] border border-slate-800/90">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="font-semibold text-white">
            Overall Roadmap Progress ({stats.completedCount} / {stats.totalMilestones} Milestones)
          </span>
          <span className="font-bold text-purple-400">{stats.roadmapCompletion}%</span>
        </div>
        <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 transition-all duration-300"
            style={{ width: `${stats.roadmapCompletion}%` }}
          />
        </div>
      </div>

      {/* Interactive Vertical Stage Timeline */}
      <div className="space-y-4">
        {activeCareer.roadmapStages.map((stage) => {
          const completedInStage = stage.milestones.filter((m) =>
            profile.completedMilestones.includes(m.id)
          ).length;
          const isStageDone = completedInStage === stage.milestones.length && stage.milestones.length > 0;

          return (
            <div
              key={stage.stage}
              className={`p-6 rounded-2xl bg-[#0B1120] border transition ${
                isStageDone ? 'border-emerald-500/40' : 'border-slate-800/90'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${
                      isStageDone
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-purple-600/20 text-purple-300 border border-purple-500/30'
                    }`}
                  >
                    {isStageDone ? <Check className="w-5 h-5" /> : `0${stage.stage}`}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{stage.title}</h3>
                    <span className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-blue-400" /> Estimated: {stage.duration}
                    </span>
                  </div>
                </div>

                <span className="text-xs font-medium px-3 py-1 rounded-full bg-slate-800 text-slate-300 self-start sm:self-auto">
                  {completedInStage}/{stage.milestones.length} Completed
                </span>
              </div>

              {/* Interactive Milestones */}
              <div className="space-y-2.5 mb-4">
                {stage.milestones.map((m) => {
                  const checked = profile.completedMilestones.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      onClick={() => onToggleMilestone(m.id)}
                      className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition ${
                        checked
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-slate-200'
                          : 'bg-[#070B14] border-slate-800 hover:border-slate-700 text-slate-200'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        {checked ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                        ) : (
                          <Circle className="w-5 h-5 text-slate-500 shrink-0" />
                        )}
                        <span className={`text-sm ${checked ? 'line-through text-slate-400' : ''}`}>
                          {m.text}
                        </span>
                      </span>
                      <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-slate-800 text-purple-300 shrink-0">
                        +{m.skill}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* AI Next Step & Alternative Learning Path */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-200">
                  <strong className="block text-purple-300 mb-0.5">AI Actionable Next Step:</strong>
                  {stage.nextStep}
                </div>
                {showAltPaths && (
                  <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-200">
                    <strong className="block text-blue-300 mb-0.5">Alternative Indian Learning Path:</strong>
                    {stage.altPath}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 11. MODULE 3: AI LEARNING ASSISTANT & SKILL-GAP HUB
// ============================================================================

function LearningHubModule({ profile, activeCareer, stats, resources, customApiKey, onToggleWeeklyTask, notify }) {
  const [resourceFilter, setResourceFilter] = useState('All');
  const [customPlan, setCustomPlan] = useState(null);
  const [loadingPlan, setLoadingPlan] = useState(false);

  const minsTotal = Math.round(profile.dailyHours * 60);
  const block1 = Math.round(minsTotal * 0.45);
  const block2 = Math.round(minsTotal * 0.35);
  const block3 = minsTotal - block1 - block2;

  const missingSkills = activeCareer.coreSkills.filter(
    (cs) => !stats.acquiredSkills.some((a) => a.toLowerCase().includes(cs.toLowerCase().split(' ')[0]))
  );

  const weeklyTargets = [
    {
      id: 'wt-1',
      title: `Complete 2 milestones in "${stats.nextStage?.title || activeCareer.title}"`,
      tag: 'Roadmap Focus'
    },
    {
      id: 'wt-2',
      title: `Practice 10 coding / analytical problems in ${missingSkills[0] || 'Python'}`,
      tag: 'Skill Gap'
    },
    {
      id: 'wt-3',
      title: 'Spend 45 mins building or documenting your active GitHub project',
      tag: 'Portfolio Build'
    },
    {
      id: 'wt-4',
      title: 'Review 1 upcoming hackathon or scholarship deadline in Opportunity Hub',
      tag: 'Career Readiness'
    }
  ];

  const generateAiStudyPlan = async () => {
    setLoadingPlan(true);
    const prompt = `Create a hyper-personalized daily study breakdown for ${profile.name} (${profile.educationLevel}, ${profile.stream}), aiming for ${activeCareer.title}, with ${profile.dailyHours} hours/day available. Already knows: ${stats.acquiredSkills.join(', ')}. Next target milestone: ${stats.nextMilestone?.text || 'Capstone Project'}. Keep it concise in 3 time-boxed blocks.`;

    const res = await callGeminiAPI({
      prompt,
      systemInstruction: 'You are an expert study coach for Indian students balancing board/college exams with career skill building.',
      userApiKey: customApiKey
    });

    if (res.ok) {
      setCustomPlan(res.data);
      notify('Generated personalized AI study plan!');
    } else {
      setCustomPlan(
        `Block 1 (${block1} mins – Core Concept): Focus on ${stats.nextMilestone?.skill || missingSkills[0]} using official documentation or NPTEL lecture notes.\n` +
          `Block 2 (${block2} mins – Hands-On Coding/Practice): Apply today's concept in a Jupyter notebook or VS Code mini-exercise without copy-pasting.\n` +
          `Block 3 (${block3} mins – Active Recall & GitHub Log): Summarize 3 key takeaways in your notes and push your daily progress.`
      );
      notify('Generated tailored time-boxed study plan!');
    }
    setLoadingPlan(false);
  };

  const filteredResources = resources.filter(
    (r) => resourceFilter === 'All' || r.level === resourceFilter || r.type.includes(resourceFilter)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">AI Learning Assistant & Skill-Gap Hub</h1>
          <p className="text-sm text-slate-400 mt-1">
            Tailored to your <strong className="text-slate-200">{profile.dailyHours} hrs/day</strong> schedule and current skill gaps.
          </p>
        </div>
        <button
          onClick={generateAiStudyPlan}
          disabled={loadingPlan}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-95 flex items-center gap-2 self-start"
        >
          {loadingPlan ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          <span>Regenerate Daily Study Plan</span>
        </button>
      </div>

      {/* Skill-Gap Analysis Card */}
      <div className="p-6 rounded-2xl bg-[#0B1120] border border-slate-800/90">
        <h2 className="text-lg font-bold text-white mb-3">Skill-Gap Analysis for {activeCareer.title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block mb-2">
              Current Strengths & Completed Skills
            </span>
            <div className="flex flex-wrap gap-2">
              {stats.acquiredSkills.map((sk) => (
                <span key={sk} className="px-3 py-1 rounded-lg text-xs font-medium bg-emerald-500/20 text-emerald-200">
                  ✓ {sk}
                </span>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-2">
              Priority Missing Skills to Learn Next
            </span>
            <div className="flex flex-wrap gap-2">
              {missingSkills.length > 0 ? (
                missingSkills.map((sk) => (
                  <span key={sk} className="px-3 py-1 rounded-lg text-xs font-medium bg-amber-500/20 text-amber-200">
                    + {sk}
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-300">All core stack skills covered! Focus on advanced projects.</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Daily Study Plan + Weekly Learning Targets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Plan */}
        <div className="p-6 rounded-2xl bg-[#0B1120] border border-slate-800/90 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Today&apos;s {profile.dailyHours}-Hour Study Blueprint</h3>
            <span className="text-xs px-2.5 py-1 rounded-lg bg-purple-500/15 text-purple-300">{minsTotal} Mins Total</span>
          </div>

          {customPlan ? (
            <div className="p-4 rounded-xl bg-[#070B14] border border-purple-500/30 text-sm text-slate-200 whitespace-pre-line leading-relaxed">
              {customPlan}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800">
                <div className="flex justify-between text-xs font-semibold text-purple-400 mb-1">
                  <span>BLOCK 1 • CONCEPT & THEORY</span>
                  <span>{block1} Mins</span>
                </div>
                <p className="text-sm text-slate-200">
                  Study <strong>{stats.nextMilestone?.skill || missingSkills[0]}</strong> via official documentation or NPTEL video lecture.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800">
                <div className="flex justify-between text-xs font-semibold text-blue-400 mb-1">
                  <span>BLOCK 2 • HANDS-ON PRACTICE</span>
                  <span>{block2} Mins</span>
                </div>
                <p className="text-sm text-slate-200">
                  Write code or build a mini-notebook applying today&apos;s topic to your active project.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800">
                <div className="flex justify-between text-xs font-semibold text-emerald-400 mb-1">
                  <span>BLOCK 3 • REVISION & NOTES</span>
                  <span>{block3} Mins</span>
                </div>
                <p className="text-sm text-slate-200">
                  Summarize key formulas/syntax and check off completed milestones on CareerOS.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Weekly Targets */}
        <div className="p-6 rounded-2xl bg-[#0B1120] border border-slate-800/90 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Weekly Learning Targets</h3>
            <span className="text-xs text-slate-400">
              {profile.completedWeeklyTasks?.length || 0}/{weeklyTargets.length} Done
            </span>
          </div>

          <div className="space-y-2.5">
            {weeklyTargets.map((wt) => {
              const done = profile.completedWeeklyTasks?.includes(wt.id);
              return (
                <button
                  key={wt.id}
                  onClick={() => onToggleWeeklyTask(wt.id)}
                  className={`w-full p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition ${
                    done
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-slate-400 line-through'
                      : 'bg-[#070B14] border-slate-800 hover:border-slate-700 text-slate-200'
                  }`}
                >
                  <span className="flex items-center gap-3 text-sm">
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-500 shrink-0" />
                    )}
                    <span>{wt.title}</span>
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 shrink-0">
                    {wt.tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Verified Free Learning Resources */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white">Verified Free Learning Resources</h2>
            <p className="text-xs text-slate-400">
              Curated official documentation, NPTEL, Kaggle, and freeCodeCamp links—zero paywalls.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['All', 'Beginner', 'Intermediate', 'Documentation'].map((f) => (
              <button
                key={f}
                onClick={() => setResourceFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                  resourceFilter === f
                    ? 'bg-purple-600/25 border-purple-500 text-white'
                    : 'bg-[#0B1120] border-slate-800 text-slate-400'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredResources.map((res) => (
            <a
              key={res.id}
              href={res.url}
              target="_blank"
              rel="noreferrer"
              className="p-5 rounded-2xl bg-[#0B1120] border border-slate-800/90 hover:border-blue-500/40 transition flex items-start justify-between gap-4 group"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-blue-500/15 text-blue-300">
                    {res.provider}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    {res.level}
                  </span>
                  <span className="text-[11px] text-emerald-400 font-medium">✓ Verified Link</span>
                </div>
                <h4 className="font-semibold text-white group-hover:text-blue-300 transition">{res.title}</h4>
                <p className="text-xs text-slate-400 mt-1">
                  Skill: <span className="text-slate-300">{res.skill}</span> • {res.duration}
                </p>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white shrink-0 mt-1" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 12. MODULE 4: PROJECT BUILDER & PORTFOLIO SHOWCASE
// ============================================================================

function ProjectBuilderModule({ profile, activeCareer, projects, customApiKey, onAddAiProject, onToggleSave, onToggleComplete }) {
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [expandedProjectId, setExpandedProjectId] = useState(projects[0]?.id || null);
  const [generating, setGenerating] = useState(false);

  const handleGenerateProject = async () => {
    setGenerating(true);
    const prompt = `Suggest 1 practical, portfolio-worthy project idea for ${profile.name} (${profile.educationLevel}, ${profile.stream}) targeting ${activeCareer.title}. Include title, difficulty (Beginner or Intermediate), category, estimatedTime, techStack array, repoName, description, and 4 implementation steps.`;

    const schema = {
      type: 'OBJECT',
      properties: {
        title: { type: 'STRING' },
        difficulty: { type: 'STRING' },
        category: { type: 'STRING' },
        estimatedTime: { type: 'STRING' },
        techStack: { type: 'ARRAY', items: { type: 'STRING' } },
        repoName: { type: 'STRING' },
        description: { type: 'STRING' },
        steps: { type: 'ARRAY', items: { type: 'STRING' } }
      },
      required: ['title', 'difficulty', 'category', 'estimatedTime', 'techStack', 'repoName', 'description', 'steps']
    };

    const res = await callGeminiAPI({
      prompt,
      systemInstruction: 'Design a practical, resume-worthy software/AI/data project tailored to an Indian student.',
      responseSchema: schema,
      userApiKey: customApiKey
    });

    const newId = `ai-proj-${Date.now()}`;
    if (res.ok && res.data?.title) {
      onAddAiProject({ id: newId, ...res.data });
      setExpandedProjectId(newId);
    } else {
      const fallback = {
        id: newId,
        title: `AI Exam Question Paper & Formula Explainer (${activeCareer.title} Track)`,
        difficulty: 'Beginner',
        category: 'AI & EdTech',
        estimatedTime: '6 Days (10–12 hrs)',
        techStack: ['Python', 'Gemini API', 'JSON Schema', 'Markdown'],
        repoName: 'exam-formula-ai-explainer',
        description:
          'Build a tool where students paste tough Class 12 / UG problems and receive step-by-step intuition, underlying formulas, and 2 similar practice variations.',
        steps: [
          'Create structured prompt templates for step-by-step math/coding breakdowns.',
          'Validate JSON output containing intuition, formula, and practice problems.',
          'Add session history export to Markdown for revision notes.',
          'Publish repository with clear sample inputs and outputs.'
        ]
      };
      onAddAiProject(fallback);
      setExpandedProjectId(newId);
    }
    setGenerating(false);
  };

  const filtered = projects.filter(
    (p) => difficultyFilter === 'All' || p.difficulty.toLowerCase() === difficultyFilter.toLowerCase()
  );

  const portfolioProjects = projects.filter((p) => profile.completedProjectIds?.includes(p.id));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">AI Project Builder & Portfolio Lab</h1>
          <p className="text-sm text-slate-400 mt-1">
            Convert theoretical concepts into real GitHub repositories with step-by-step implementation plans.
          </p>
        </div>

        <button
          onClick={handleGenerateProject}
          disabled={generating}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-95 flex items-center gap-2 self-start"
        >
          {generating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          <span>Generate Custom AI Project Idea</span>
        </button>
      </div>

      {/* Portfolio Showcase Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-[#0B1120] to-blue-950/30 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0">
            <FolderGit2 className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h3 className="font-bold text-white text-sm sm:text-base">
              Verified GitHub Portfolio Showcase ({portfolioProjects.length} Completed)
            </h3>
            <p className="text-xs text-slate-400">
              {portfolioProjects.length > 0
                ? `Completed: ${portfolioProjects.map((p) => p.title).join(', ')}`
                : 'Complete any project below and mark it "Portfolio Ready" to showcase it on your profile.'}
            </p>
          </div>
        </div>
      </div>

      {/* Difficulty Filters */}
      <div className="flex flex-wrap gap-2">
        {['All', 'Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
          <button
            key={lvl}
            onClick={() => setDifficultyFilter(lvl)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
              difficultyFilter === lvl
                ? 'bg-purple-600/25 border-purple-500 text-white'
                : 'bg-[#0B1120] border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      {/* Project Blueprint Cards */}
      <div className="space-y-4">
        {filtered.map((proj) => {
          const isSaved = profile.savedProjectIds?.includes(proj.id);
          const isCompleted = profile.completedProjectIds?.includes(proj.id);
          const isExpanded = expandedProjectId === proj.id;

          return (
            <div
              key={proj.id}
              className={`p-6 rounded-2xl bg-[#0B1120] border transition ${
                isCompleted ? 'border-emerald-500/40' : 'border-slate-800/90'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="space-y-2 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                        proj.difficulty === 'Beginner'
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : proj.difficulty === 'Intermediate'
                          ? 'bg-blue-500/15 text-blue-300'
                          : 'bg-purple-500/15 text-purple-300'
                      }`}
                    >
                      {proj.difficulty}
                    </span>
                    <span className="text-xs text-slate-400">{proj.category}</span>
                    <span className="text-xs text-slate-500">• Est: {proj.estimatedTime}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white">{proj.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{proj.description}</p>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {proj.techStack.map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-lg text-xs bg-slate-800 text-slate-200">
                        {t}
                      </span>
                    ))}
                    <span className="text-xs text-slate-400 flex items-center gap-1 ml-1">
                      <GitBranch className="w-3.5 h-3.5 text-purple-400" /> github.com/you/{proj.repoName}
                    </span>
                  </div>
                </div>

                {/* Action Controls */}
                <div className="flex flex-wrap sm:flex-nowrap lg:flex-col gap-2 shrink-0">
                  <button
                    onClick={() => onToggleSave(proj.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border transition flex items-center justify-center gap-1.5 ${
                      isSaved
                        ? 'bg-purple-600/20 border-purple-500 text-purple-200'
                        : 'bg-[#070B14] border-slate-700 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>{isSaved ? 'Saved in Workspace' : 'Save Project'}</span>
                  </button>

                  <button
                    onClick={() => onToggleComplete(proj.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border transition flex items-center justify-center gap-1.5 ${
                      isCompleted
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                        : 'bg-[#070B14] border-slate-700 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isCompleted ? 'Portfolio Ready ✓' : 'Mark Completed'}</span>
                  </button>

                  <button
                    onClick={() => setExpandedProjectId(isExpanded ? null : proj.id)}
                    className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white bg-slate-900"
                  >
                    {isExpanded ? 'Hide Build Steps' : 'View Step-by-Step Plan'}
                  </button>
                </div>
              </div>

              {/* Step-by-Step Implementation Plan */}
              {isExpanded && (
                <div className="mt-5 pt-4 border-t border-slate-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-purple-400 block mb-3">
                    Step-by-Step Implementation Plan
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {proj.steps.map((st, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-[#070B14] border border-slate-800 text-xs text-slate-200 flex items-start gap-2.5"
                      >
                        <span className="w-5 h-5 rounded-full bg-purple-600/25 text-purple-300 font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{st}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 13. MODULE 5: OPPORTUNITY DISCOVERY HUB
// ============================================================================

function OpportunityHubModule({ profile, opportunities, onToggleBookmark }) {
  const [typeFilter, setTypeFilter] = useState('All');
  const [modeFilter, setModeFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOpps = opportunities.filter((opp) => {
    const matchesType = typeFilter === 'All' || opp.type === typeFilter;
    const matchesMode =
      modeFilter === 'All' || opp.mode.toLowerCase().includes(modeFilter.toLowerCase());
    const matchesSearch =
      opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      opp.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesMode && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Opportunity Discovery Hub</h1>
        <p className="text-sm text-slate-400 mt-1">
          Hackathons, internships, coding challenges, scholarships, and buildathons for Indian students.
        </p>
      </div>

      {/* Clear Demonstration / Verification Banner */}
      <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-blue-200/90 leading-relaxed">
          <strong>Curated Demonstration Catalog:</strong> Below are flagship recurring national and global student programs with official portal links. Always check official websites for exact current-year registration windows.
        </p>
      </div>

      {/* Search & Multi-Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by skill, title, or org..."
            className="w-full bg-[#0B1120] border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
          />
        </div>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="bg-[#0B1120] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
        >
          <option value="All">All Opportunity Types</option>
          <option value="Hackathon">Hackathons</option>
          <option value="Internship">Internships</option>
          <option value="Coding Competition">Coding Competitions</option>
          <option value="Buildathon">Buildathons</option>
          <option value="Scholarship">Scholarships</option>
          <option value="Workshop">Workshops</option>
        </select>

        <select
          value={modeFilter}
          onChange={(e) => setModeFilter(e.target.value)}
          className="bg-[#0B1120] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
        >
          <option value="All">All Modes (Online / Hybrid)</option>
          <option value="Online">Online / Remote</option>
          <option value="Hybrid">Hybrid / Pan-India</option>
        </select>
      </div>

      {/* Opportunity Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredOpps.map((opp) => {
          const isBookmarked = profile.bookmarkedOpportunityIds?.includes(opp.id);
          return (
            <div
              key={opp.id}
              className="p-6 rounded-2xl bg-[#0B1120] border border-slate-800/90 hover:border-purple-500/40 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-500/15 text-purple-300 border border-purple-500/30">
                      {opp.type}
                    </span>
                    <span className="text-xs text-slate-400">{opp.mode}</span>
                  </div>

                  <button
                    onClick={() => onToggleBookmark(opp.id)}
                    className={`p-2 rounded-xl border transition ${
                      isBookmarked
                        ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                        : 'bg-[#070B14] border-slate-800 text-slate-400 hover:text-white'
                    }`}
                    title="Bookmark & Track Deadline"
                  >
                    {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                  </button>
                </div>

                <h3 className="text-lg font-bold text-white">{opp.title}</h3>
                <p className="text-xs font-medium text-blue-400 mt-0.5">{opp.organization}</p>
                <p className="text-sm text-slate-300 mt-3 leading-relaxed">{opp.description}</p>

                <div className="mt-4 space-y-1.5 text-xs text-slate-400">
                  <div>
                    <strong className="text-slate-300">Eligibility:</strong> {opp.eligibility}
                  </div>
                  <div>
                    <strong className="text-slate-300">Location:</strong> {opp.location}
                  </div>
                  <div>
                    <strong className="text-amber-300">Timeline / Deadline:</strong> {opp.deadline}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {opp.skills.map((sk) => (
                    <span key={sk} className="px-2.5 py-0.5 rounded-md text-xs bg-slate-800 text-slate-200">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  {isBookmarked ? '✓ Tracked on Dashboard' : 'Bookmark to track'}
                </span>
                <a
                  href={opp.applyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-95 flex items-center gap-1.5"
                >
                  <span>Official Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 14. MODULE 6: PERSONAL AI CAREER AGENT (FLAGSHIP CONTEXT-AWARE COMPANION)
// ============================================================================

function AICareerAgentModule({ profile, activeCareer, stats, projects, opportunities, customApiKey, onNavigate }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: `Hi ${profile.name.split(' ')[0]}! I'm your Personal AI Career Agent. I have full context of your **${profile.educationLevel} (${profile.stream.split(' ')[0]})** background, your **${activeCareer.title}** roadmap (**${stats.roadmapCompletion}% complete**), and your **${profile.dailyHours} hrs/day** schedule.\n\nRight now, your next best move is **${stats.nextMilestone?.skill || 'building your capstone project'}**. What would you like to plan or tackle next?`
    }
  ]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  const quickPrompts = [
    'What career suits me?',
    'What should I learn today?',
    'Which skills am I missing?',
    'Suggest a project for my current level.',
    'Find suitable hackathons.',
    'Help me prepare for an internship.',
    'Am I on track to achieve my goal?',
    'Generate my weekly action plan'
  ];

  // Context-rich local synthesis engine when Gemini API is offline or rate-limited
  const generateContextAwareFallback = (query) => {
    const q = query.toLowerCase();
    const firstName = profile.name.split(' ')[0];
    const missing = activeCareer.coreSkills.filter(
      (cs) => !stats.acquiredSkills.some((a) => a.toLowerCase().includes(cs.toLowerCase().split(' ')[0]))
    );
    const savedProjs = projects.filter((p) => profile.savedProjectIds?.includes(p.id));
    const topOpp = opportunities[0];

    if (q.includes('learn today') || q.includes('study')) {
      const mins = Math.round(profile.dailyHours * 60);
      return (
        `Here is your personalized **${profile.dailyHours}-hour (${mins} min) study plan** for today, ${firstName}:\n\n` +
        `1. **First ${Math.round(mins * 0.5)} mins (Core Focus):** Dive into **${stats.nextMilestone?.skill || missing[0]}** (${stats.nextMilestone?.text || 'core concepts'}). Since you already know ${stats.acquiredSkills.slice(0, 2).join(' & ')}, focus directly on practical exercises.\n` +
        `2. **Next ${Math.round(mins * 0.35)} mins (Hands-On Build):** Apply what you learned to **${savedProjs[0]?.title || 'Student Performance Predictor'}**.\n` +
        `3. **Final ${mins - Math.round(mins * 0.5) - Math.round(mins * 0.35)} mins (Active Recall):** Write 3 bullet notes of what clicked today and mark your milestone on CareerOS.`
      );
    }

    if (q.includes('missing') || q.includes('skill')) {
      return (
        `Based on your **${activeCareer.title}** goal and the **${stats.acquiredSkills.length} skills** you've already unlocked (${stats.acquiredSkills.join(', ')}), here are your priority skill gaps:\n\n` +
        missing.map((m, i) => `• **Priority ${i + 1}: ${m}**`).join('\n') +
        `\n\n**Recommended Immediate Step:** Tackle **${stats.nextMilestone?.skill || missing[0]}** first—it unlocks Stage ${stats.nextStage?.stage || 2} of your roadmap.`
      );
    }

    if (q.includes('project')) {
      const suggested = projects.find((p) => p.difficulty === 'Beginner') || projects[0];
      return (
        `Considering you're in **${profile.educationLevel}** with skills in **${stats.acquiredSkills.slice(0, 3).join(', ')}**, I recommend building:\n\n` +
        `🚀 **${suggested.title}** (${suggested.difficulty} • ${suggested.estimatedTime})\n` +
        `• **Tech Stack:** ${suggested.techStack.join(', ')}\n` +
        `• **Why it fits you:** ${suggested.description}\n` +
        `• **First Step:** ${suggested.steps[0]}\n\n` +
        `Head over to the **Project Builder** module to save it and check off the 4 build steps!`
      );
    }

    if (q.includes('hackathon') || q.includes('opportunit')) {
      return (
        `For your **${profile.educationLevel} (${profile.stream.split(' ')[0]})** profile, these opportunities are high-leverage right now:\n\n` +
        `1. **${topOpp.title}** (${topOpp.organization}) — Great for building a team prototype in ${activeCareer.category}.\n` +
        `2. **Kaggle Playground ML Competitions** — Ideal for practicing ${stats.nextMilestone?.skill || 'Python & data modeling'} on real datasets.\n` +
        `3. **NPTEL IIT Certification Courses** — Adds verified academic credibility alongside your school/college coursework.`
      );
    }

    if (q.includes('internship') || q.includes('prepare')) {
      return (
        `Here is your 4-step **Internship Readiness Playbook** tailored to your current **${stats.readinessScore}/100** readiness score:\n\n` +
        `1. **Finish 2 Deployed Projects:** Complete **${savedProjs[0]?.title || 'Student Performance Predictor'}** and push clean code + screenshots to GitHub.\n` +
        `2. **Bridge Your Next Skill Gap:** Complete **${stats.nextMilestone?.skill || missing[0]}** so you can answer technical fundamentals confidently.\n` +
        `3. **1-Page Resume:** Highlight measurable outcomes (e.g., model accuracy, API latency, or problem solved) rather than generic coursework.\n` +
        `4. **Targeted Applications:** Apply via AICTE Internship Portal, Internshala, and cold-email startup founders with your live project link.`
      );
    }

    if (q.includes('track') || q.includes('progress')) {
      return (
        `Yes, ${firstName}—you are building solid momentum! Here is your honest status check:\n\n` +
        `• **Roadmap Completion:** **${stats.roadmapCompletion}%** (${stats.completedCount}/${stats.totalMilestones} milestones done)\n` +
        `• **Career Readiness Score:** **${stats.readinessScore}/100**\n` +
        `• **Weekly Pace:** At **${profile.dailyHours} hrs/day** (~${(profile.dailyHours * 7).toFixed(1)} hrs/week), you will finish Stage ${stats.nextStage?.stage || 2} within the next 2–3 weeks.\n\n` +
        `**To stay ahead:** Focus this week on completing **"${stats.nextMilestone?.text || 'your next project milestone'}"**.`
      );
    }

    if (q.includes('weekly') || q.includes('plan')) {
      return (
        `Here is your **Personalized 7-Day Action Plan** (${profile.dailyHours} hrs/day) for **${activeCareer.title}**:\n\n` +
        `• **Mon–Tue:** Complete "${stats.nextMilestone?.text || missing[0]}" + take structured notes.\n` +
        `• **Wed–Thu:** Write hands-on code exercises and push progress to GitHub.\n` +
        `• **Fri–Sat:** Build 2 core steps of **${savedProjs[0]?.title || 'your active project'}**.\n` +
        `• **Sunday:** Review weekly progress, update your CareerOS checklist, and explore 1 opportunity.`
      );
    }

    return (
      `Considering your **${profile.educationLevel} (${profile.stream.split(' ')[0]})** background, interests in **${profile.interests.slice(0, 2).join(' & ')}**, and current progress (**${stats.roadmapCompletion}%** through **${activeCareer.title}**):\n\n` +
      `• **Why ${activeCareer.title} fits you:** It directly leverages your strengths in **${profile.strengths.slice(0, 2).join(' and ')}**.\n` +
      `• **Your Next Best Move:** ${stats.nextBestMoveDetail}\n` +
      `• **Alternative Paths to Keep Open:** ${activeCareer.alternatives.join(', ')}.`
    );
  };

  const handleSend = async (promptText) => {
    const query = (promptText || input).trim();
    if (!query || thinking) return;

    setMessages((prev) => [...prev, { role: 'user', text: query }]);
    setInput('');
    setThinking(true);

    const systemContext = `You are CareerOS's Personal AI Career Agent for Indian students.
NEVER give generic boilerplate advice. Always reference the student's exact live state below:
- Name: ${profile.name}
- Education: ${profile.educationLevel}, Stream: ${profile.stream}
- Interests: ${profile.interests.join(', ')}
- Strengths / Acquired Skills: ${stats.acquiredSkills.join(', ')}
- Target Career Goal: ${activeCareer.title}
- Daily Study Availability: ${profile.dailyHours} hours/day
- Roadmap Progress: ${stats.roadmapCompletion}% (${stats.completedCount}/${stats.totalMilestones} milestones completed)
- Career Readiness Score: ${stats.readinessScore}/100
- Immediate Next Milestone: ${stats.nextMilestone ? `${stats.nextMilestone.text} (Skill: ${stats.nextMilestone.skill})` : 'All milestones complete'}
- Active Saved Projects: ${projects.filter((p) => profile.savedProjectIds?.includes(p.id)).map((p) => p.title).join(', ') || 'None yet'}
- Bookmarked Opportunities: ${opportunities.filter((o) => profile.bookmarkedOpportunityIds?.includes(o.id)).map((o) => o.title).join(', ') || 'None yet'}

Answer clearly, encouragingly, and concretely with bullet points and bold highlights. Tailor advice to Indian students (Class 10/12, JEE/CUET/NPTEL/SIH/internships).`;

    const res = await callGeminiAPI({
      prompt: query,
      systemInstruction: systemContext,
      userApiKey: customApiKey
    });

    const reply = res.ok && res.data ? res.data : generateContextAwareFallback(query);
    setMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    setThinking(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-[calc(100vh-8rem)]">
      {/* Left Context Memory Sidebar */}
      <div className="lg:col-span-1 p-5 rounded-2xl bg-[#0B1120] border border-slate-800/90 space-y-4 h-fit">
        <div className="flex items-center gap-2 text-purple-400 font-semibold text-sm">
          <Brain className="w-4 h-4" />
          <span>Agent Live Memory</span>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Your AI Career Agent automatically reads your live progress across all 6 CareerOS modules:
        </p>

        <div className="space-y-2.5 text-xs">
          <div className="p-3 rounded-xl bg-[#070B14] border border-slate-800">
            <span className="text-slate-400 block">Student & Stream</span>
            <span className="text-white font-semibold">{profile.name} • {profile.stream.split(' ')[0]}</span>
          </div>
          <div className="p-3 rounded-xl bg-[#070B14] border border-slate-800">
            <span className="text-slate-400 block">Target Goal & Progress</span>
            <span className="text-purple-300 font-semibold">{activeCareer.title} ({stats.roadmapCompletion}%)</span>
          </div>
          <div className="p-3 rounded-xl bg-[#070B14] border border-slate-800">
            <span className="text-slate-400 block">Next Uncompleted Step</span>
            <span className="text-emerald-300 font-semibold">
              {stats.nextMilestone?.skill || 'Portfolio & Interviews'}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-[#070B14] border border-slate-800">
            <span className="text-slate-400 block">Daily Study Capacity</span>
            <span className="text-white font-semibold">{profile.dailyHours} hrs/day</span>
          </div>
        </div>

        <button
          onClick={() => onNavigate('roadmap')}
          className="w-full py-2 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
        >
          Update Roadmap Milestones
        </button>
      </div>

      {/* Right Chat Workspace */}
      <div className="lg:col-span-3 flex flex-col rounded-2xl bg-[#0B1120] border border-slate-800/90 overflow-hidden">
        {/* Chat Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-[#0D1426]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-white text-base sm:text-lg">Personal AI Career Agent</h1>
              <p className="text-xs text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Context-Synced with {profile.name}&apos;s Roadmap & Skills
              </p>
            </div>
          </div>
          <button
            onClick={() =>
              setMessages([
                {
                  role: 'assistant',
                  text: `Conversation cleared! I'm still synced with your **${activeCareer.title}** roadmap (${stats.roadmapCompletion}% complete). Ask me anything!`
                }
              ])
            }
            className="text-xs text-slate-400 hover:text-white px-3 py-1.5 rounded-lg bg-slate-800/70"
          >
            Clear Chat
          </button>
        </div>

        {/* Messages Feed */}
        <div className="flex-1 p-4 sm:p-6 space-y-4 overflow-y-auto max-h-[500px]">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[88%] sm:max-w-[80%] rounded-2xl px-4 py-3.5 text-sm leading-relaxed whitespace-pre-line ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                    : 'bg-[#070B14] border border-slate-800 text-slate-200'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {thinking && (
            <div className="flex justify-start">
              <div className="rounded-2xl px-4 py-3 bg-[#070B14] border border-slate-800 text-xs text-purple-300 flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Analyzing your roadmap, skills, and goals...</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Example Smart Prompt Chips */}
        <div className="px-4 pt-3 pb-2 border-t border-slate-800/80 bg-[#090E1B]">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 block mb-2">
            One-Click Context Prompts
          </span>
          <div className="flex flex-wrap gap-1.5">
            {quickPrompts.map((qp) => (
              <button
                key={qp}
                onClick={() => handleSend(qp)}
                disabled={thinking}
                className="px-3 py-1.5 rounded-xl text-xs bg-slate-900 hover:bg-purple-600/20 text-slate-300 hover:text-purple-200 border border-slate-800 hover:border-purple-500/40 transition"
              >
                {qp}
              </button>
            ))}
          </div>
        </div>

        {/* Input Box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-4 border-t border-slate-800 bg-[#0B1120] flex gap-2.5"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask anything about your ${activeCareer.title} journey...`}
            className="flex-1 bg-[#070B14] border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500"
          />
          <button
            type="submit"
            disabled={!input.trim() || thinking}
            className="px-5 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-95 disabled:opacity-50 flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 15. STUDENT PROFILE & DEMO PERSONA SWITCHER
// ============================================================================

function StudentProfileModule({ profile, careers, onUpdateProfile, onLoadPersona }) {
  const [form, setForm] = useState({ ...profile });

  useEffect(() => {
    setForm({ ...profile });
  }, [profile]);

  const toggleItem = (field, item) => {
    const list = form[field] || [];
    const exists = list.includes(item);
    setForm({
      ...form,
      [field]: exists ? list.filter((i) => i !== item) : [...list, item]
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateProfile(form);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Student Profile & Preferences</h1>
        <p className="text-sm text-slate-400 mt-1">
          Update your stream, daily hours, or career ambition. Changes dynamically update your roadmap and AI Career Agent.
        </p>
      </div>

      {/* Quick Demo Persona Loader */}
      <div className="p-5 rounded-2xl bg-[#0B1120] border border-purple-500/30 space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-purple-300">
          <Sparkles className="w-4 h-4" />
          <span>Hackathon Demo Persona Switcher</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {[
            { key: 'ananya', title: 'Ananya Sharma (Default Demo)', sub: 'Class 12 MPC • Basic Python • 2 hrs/day → AI Engineer' },
            { key: 'rohan', title: 'Rohan Verma', sub: 'Class 10 • Exploring Streams • 1.5 hrs/day → Software Dev' },
            { key: 'priya', title: 'Priya Nair', sub: 'B.Tech CSE 2nd Year • React/Python • 3 hrs/day → Full-Stack' },
            { key: 'arjun', title: 'Arjun Reddy', sub: 'Class 12 MEC • Economics/Maths • 2 hrs/day → FinTech Analyst' }
          ].map((p) => (
            <button
              key={p.key}
              onClick={() => onLoadPersona(p.key)}
              className="p-3.5 rounded-xl bg-[#070B14] border border-slate-800 hover:border-purple-500/50 text-left transition"
            >
              <div className="font-semibold text-sm text-white">{p.title}</div>
              <div className="text-xs text-slate-400 mt-0.5">{p.sub}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Editable Profile Form */}
      <form onSubmit={handleSave} className="p-6 rounded-2xl bg-[#0B1120] border border-slate-800/90 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-[#070B14] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Education Level</label>
            <select
              value={form.educationLevel}
              onChange={(e) => setForm({ ...form, educationLevel: e.target.value })}
              className="w-full bg-[#070B14] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white"
            >
              {EDUCATION_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Stream / Course</label>
            <select
              value={form.stream}
              onChange={(e) => setForm({ ...form, stream: e.target.value })}
              className="w-full bg-[#070B14] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white"
            >
              {STREAMS_COURSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Target Career Goal</label>
            <select
              value={form.careerGoalId}
              onChange={(e) => setForm({ ...form, careerGoalId: e.target.value })}
              className="w-full bg-[#070B14] border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white"
            >
              {careers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Daily Learning Commitment: <span className="text-purple-400">{form.dailyHours} Hours / Day</span>
          </label>
          <input
            type="range"
            min="1"
            max="6"
            step="0.5"
            value={form.dailyHours}
            onChange={(e) => setForm({ ...form, dailyHours: parseFloat(e.target.value) })}
            className="w-full accent-purple-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2">Interests</label>
          <div className="flex flex-wrap gap-2">
            {INTEREST_OPTIONS.map((item) => {
              const active = (form.interests || []).includes(item);
              return (
                <button
                  type="button"
                  key={item}
                  onClick={() => toggleItem('interests', item)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                    active
                      ? 'bg-purple-600/25 border-purple-500 text-white'
                      : 'bg-[#070B14] border-slate-800 text-slate-400'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2">Strengths & Current Skills</label>
          <div className="flex flex-wrap gap-2">
            {STRENGTH_OPTIONS.map((item) => {
              const active = (form.strengths || []).includes(item);
              return (
                <button
                  type="button"
                  key={item}
                  onClick={() => toggleItem('strengths', item)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                    active
                      ? 'bg-emerald-600/20 border-emerald-500 text-emerald-200'
                      : 'bg-[#070B14] border-slate-800 text-slate-400'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-95 shadow-lg shadow-purple-600/20"
          >
            Save & Sync Profile
          </button>
        </div>
      </form>
    </div>
  );
}