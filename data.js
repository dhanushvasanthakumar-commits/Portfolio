window.PROFILE = {
  "projects": [
    {
      "id": "finsage",
      "title": "FinSage",
      "sub": "LLM-based financial intelligence",
      "category": "AI / ML",
      "date": "2026 · independent prototype",
      "status": "Baseline tested",
      "visual": "finance",
      "description": "Combines market anomaly detection with financial news sentiment and evidence-grounded language generation.",
      "stack": [
        "Python",
        "FLAN-T5",
        "FinBERT",
        "FAISS",
        "RAG",
        "PyTorch",
        "Streamlit",
        "PostgreSQL",
        "Scikit-learn"
      ],
      "repo": "https://github.com/dhanushvasanthakumar-commits/FinSage",
      "problem": "Financial anomalies are difficult to investigate when price movements and news are analyzed separately.",
      "approach": "Rolling Z-score and Isolation Forest identify abnormal movements. The architecture combines FinBERT sentiment, MiniLM embeddings, FAISS retrieval and FLAN-T5 report generation.",
      "flow": [
        "Market + news data",
        "Anomaly + sentiment",
        "Evidence retrieval",
        "Grounded brief"
      ],
      "contribution": "Independent prototype combining AI, retrieval and statistical analytics.",
      "result": "Offline synthetic baseline: 46 observations, 25 evaluated, one injected −8.50% anomaly; 0 false positives and 0 false negatives. Nine baseline tests reported passing.",
      "limit": "Pretrained model inference, FAISS retrieval, dashboard and PostgreSQL integration still require runtime validation. Synthetic results do not establish real-market performance."
    },
    {
      "id": "deepfake",
      "title": "Real-Time Deepfake Disruption",
      "sub": "Adversarial ML · computer vision",
      "category": "AI / ML",
      "date": "2023–24 · final-year project",
      "status": "Academic + extension",
      "visual": "vision",
      "description": "Proactive image protection that explores adversarial perturbations against GAN-based facial manipulation.",
      "stack": [
        "Python",
        "PyTorch",
        "StarGAN",
        "GANs",
        "FGSM",
        "PGD",
        "AdaGrad",
        "EOT",
        "BPDA"
      ],
      "repo": "https://github.com/dhanushvasanthakumar-commits/DeepFake-Disruption",
      "problem": "Unauthorized facial manipulation can compromise privacy and media authenticity.",
      "approach": "The original four-member project explored gradient-based protective perturbations against StarGAN using CelebA. A later reconstructed implementation adds EOT and BPDA.",
      "flow": [
        "Source image",
        "Bounded perturbation",
        "GAN translation",
        "Output comparison"
      ],
      "contribution": "Academic team project under Dr. M. Sangeetha; individual implementation ownership is not specified.",
      "result": "The 2026 reconstructed repository includes perturbation methods and unit tests. Original quantitative results are not established.",
      "limit": "Full pretrained GAN experiments, transformation robustness and real-time AR/webcam integration are unverified."
    },
    {
      "id": "queue",
      "title": "QueueOps / Job Scheduler",
      "sub": "Concurrency · full-stack systems",
      "category": "Systems",
      "date": "Individual · one month; 2026 extension",
      "status": "Core tests passed",
      "visual": "queue",
      "description": "Multithreaded job execution, priority scheduling, retries, persistent logs and asynchronous CSV imports.",
      "stack": [
        "C++",
        "STL",
        "PostgreSQL",
        "React",
        "Vite",
        "JavaScript",
        "Node.js",
        "Docker",
        "OpenAI API"
      ],
      "repo": "https://github.com/dhanushvasanthakumar-commits/Multithreaded-Job-Queue-Scheduler",
      "problem": "Manual processing and tracking of background jobs creates operational overhead.",
      "approach": "C++ workers execute queued tasks with priority and retry logic. PostgreSQL persists execution logs and React displays job status. The reconstructed extension adds a REST API and optional AI diagnostics.",
      "flow": [
        "Job submission",
        "Priority queue",
        "Worker pool",
        "Logs + dashboard"
      ],
      "contribution": "Individual project, originally developed over one month; later reconstructed and extended with AI diagnostics.",
      "result": "C++ compilation, CSV and backoff tests, and mocked API tests were reported passing.",
      "limit": "Live PostgreSQL, complete Docker deployment, production frontend build and live LLM integration still require validation."
    },
    {
      "id": "compression",
      "title": "Hybrid Lossless Image Compression",
      "sub": "Algorithms · image processing",
      "category": "Systems",
      "date": "2023 · college hackathon",
      "status": "College-level winner",
      "visual": "pixels",
      "description": "PNG/QOI-inspired design combining vertical pixel similarity with Huffman-coded operation tags.",
      "stack": [
        "Python",
        "Huffman Coding",
        "QOI",
        "PNG",
        "Run-length Encoding"
      ],
      "repo": "https://github.com/dhanushvasanthakumar-commits/Lossless-Image-Compression",
      "problem": "High-resolution images require efficient storage while retaining exact pixel values.",
      "approach": "The original design separated operation tags from compressed data and exploited vertical repetition. The reconstructed LIC format adds horizontal prediction, caching and run-length encoding.",
      "flow": [
        "Pixel matrix",
        "Prediction + tags",
        "Huffman encoding",
        "Exact reconstruction"
      ],
      "contribution": "Team leader of six members; college-level internal SIH 2023 hackathon winner, problem statement SH1000.",
      "result": "Reconstructed demo: 12,288 raw bytes to 766 compressed bytes (16.04×) with exact pixel recovery for a synthetic RGB image.",
      "limit": "PNG was smaller on that test. No universal superiority claimed; original file metadata is not preserved."
    },
    {
      "id": "botnet",
      "title": "IoT Botnet Prevention",
      "sub": "Networking · security automation",
      "category": "Security",
      "date": "2023 · academic project",
      "status": "Academic project",
      "visual": "network",
      "description": "Lightweight network-monitoring and malicious-IP identification framework for resource-constrained IoT devices.",
      "stack": [
        "Python",
        "TCP/IP",
        "Network Security",
        "Cron",
        "Automation"
      ],
      "repo": "https://github.com/dhanushvasanthakumar-commits/Botnet-Prevention",
      "problem": "Compromised IoT devices can participate in botnets and distributed denial-of-service activity.",
      "approach": "Monitor connections, match known malicious IP addresses, apply blacklisting and provide vulnerability alerts.",
      "flow": [
        "Network connections",
        "IP identification",
        "Policy check",
        "Alerts + blocking"
      ],
      "contribution": "Technical lead in the academic project; specific individual modules not established.",
      "result": "Project documentation and a public reconstructed implementation are available.",
      "limit": "Original effectiveness and production deployment metrics are not established."
    },
    {
      "id": "consumption",
      "title": "MCP Consumption AI Analyzer",
      "sub": "Enterprise analytics · anomaly detection",
      "category": "AI / ML",
      "date": "2024–25 · Unisys LEAP 2.0",
      "status": "SHINE Award",
      "visual": "metrics",
      "description": "Team-built desktop analytics prototype supporting investigations of unusual system consumption patterns.",
      "stack": [
        "Python",
        "DCALGOL",
        "WMI",
        "SQL",
        "PyQt5",
        "NumPy",
        "Matplotlib",
        "ReportLab"
      ],
      "repo": "",
      "problem": "Manual investigation of unusual enterprise system consumption can be time-consuming.",
      "approach": "At a public-summary level, the team used rolling-window statistical analysis and graphical reporting.",
      "flow": [
        "System metrics",
        "Statistical analysis",
        "Anomaly review",
        "Reports"
      ],
      "contribution": "Personally developed programmatic retrieval of system configuration settings without third-party tools. Six-member team; received SHINE recognition for the hackathon win.",
      "result": "Hackathon-winning team project, as reported by Dhanush.",
      "limit": "Employer-confidential implementation, architecture, source and slides are intentionally not published."
    }
  ],
  "experience": [
    {
      "title": "Engineer",
      "company": "Unisys",
      "date": "Jul 2026 – Present",
      "place": "Bengaluru · hybrid",
      "body": "Enterprise security software development in the MCP Security Center product, covering feature design, client/server development, testing and delivery.",
      "tags": [
        "C++",
        "ALGOL",
        "Cryptography",
        "SDLC"
      ]
    },
    {
      "title": "Associate Software Engineer",
      "company": "Unisys",
      "date": "Aug 2024 – Jun 2026",
      "place": "Enterprise Computing Solutions",
      "body": "Contributed to AES symmetric key lifecycle support, key management API integration, migration to 64-bit architecture and priority defect resolution.",
      "tags": [
        "C++",
        "ALGOL",
        "AES",
        "Jenkins"
      ]
    },
    {
      "title": "Student Intern · Conversational AI",
      "company": "purpleSlate",
      "date": "Jul 2022 · 1 month",
      "place": "Chennai · on-site",
      "body": "Contributed to a custom Alexa voice application using Alexa Skills Kit, intent handling and voice interaction design.",
      "tags": [
        "NLP",
        "Alexa Skills Kit"
      ]
    }
  ],
  "skills": [
    [
      "languages",
      "Languages",
      [
        "C++",
        "C#",
        "ALGOL",
        "DCALGOL",
        "COBOL",
        "Python",
        "Java",
        "JavaScript",
        "SQL",
        "C",
        "PowerShell",
        "HTML/CSS"
      ]
    ],
    [
      "intelligence",
      "AI / ML",
      [
        "PyTorch",
        "TensorFlow",
        "StarGAN",
        "GANs",
        "NLP",
        "Hugging Face",
        "LLMs",
        "AI Agents",
        "FLAN-T5",
        "FinBERT",
        "RAG",
        "FAISS",
        "FGSM",
        "PGD",
        "EOT",
        "BPDA",
        "AdaGrad",
        "NumPy",
        "pandas",
        "Matplotlib",
        "Scikit-learn"
      ]
    ],
    [
      "systems",
      "Systems / security",
      [
        "MCP",
        "Libra",
        "STL",
        ".NET",
        "Concurrency",
        "TCP/IP",
        "Named Pipes",
        "FTP",
        "SNMP",
        "AES",
        "RSA",
        "ECC",
        "SHA",
        "PKCS",
        "WMI",
        "Huffman Coding",
        "QOI",
        "PNG",
        "Network Security",
        "Automation",
        "Cron",
        "Run-length Encoding"
      ]
    ],
    [
      "delivery",
      "Application & delivery",
      [
        "React",
        "Vite",
        "Node.js",
        "PostgreSQL",
        "Streamlit",
        "PyQt5",
        "ReportLab",
        "Alexa Skills Kit",
        "Docker",
        "AWS",
        "Git",
        "GitHub",
        "SVN",
        "Bitbucket",
        "Jenkins",
        "Nexus",
        "Visual Studio",
        "JIRA",
        "Agile / Scrum",
        "OpenAI API"
      ]
    ]
  ],
  "additional": {
    "AI foundations": [
      "Transformers",
      "Prompt Engineering",
      "Model Fine-tuning",
      "Linear / Logistic Regression",
      "Decision Trees",
      "Random Forest",
      "SVM",
      "KNN",
      "K-Means",
      "Naive Bayes",
      "CNN",
      "RNN",
      "Jupyter",
      "Google Colab"
    ],
    "Cloud / infrastructure": [
      "EC2",
      "S3",
      "Lambda",
      "IAM",
      "API Gateway",
      "RDS",
      "DynamoDB",
      "CloudWatch",
      "CloudFormation",
      "Kubernetes",
      "Azure",
      "Google Cloud",
      "Linux",
      "GitHub Actions"
    ],
    "Backend / databases": [
      "REST APIs",
      "Flask",
      "FastAPI",
      "Django",
      "Express.js",
      "ASP.NET",
      "JSON",
      "XML",
      "Postman",
      "MySQL",
      "SQL Server",
      "Oracle",
      "SQLite",
      "MongoDB",
      "Redis"
    ],
    "Engineering / security": [
      "Distributed Systems",
      "System Design",
      "Data Structures & Algorithms",
      "SSL/TLS",
      "HTTPS",
      "SSH",
      "IPsec",
      "Wireshark",
      "Digital Signatures",
      "PKI"
    ]
  },
  "certs": [
    {
      "title": "AWS Certified Developer – Associate",
      "org": "Amazon Web Services",
      "date": "Aug 2026 – Aug 2029",
      "url": "https://www.credly.com/badges/033b6951-1677-4831-a53c-5de0613b981a/linked_in_profile",
      "symbol": "AWS",
      "provider": "Credly"
    },
    {
      "title": "Google Project Management Specialization",
      "org": "Google · Coursera",
      "date": "Completed 26 Jan 2026",
      "url": "https://www.coursera.org/account/accomplishments/professional-cert/KAL9CGZ75GAN",
      "symbol": "G",
      "provider": "Coursera"
    }
  ],
  "leadership": [
    [
      "Secretary",
      "Good Samaritan Club (NGO)",
      "2020 – Present",
      "Educational welfare sessions, guidance and support for people in need."
    ],
    [
      "Placement Coordinator",
      "Coimbatore Institute of Technology",
      "Mar 2023 – Apr 2024",
      "Campus recruitment coordination, company outreach and mock interview workshops."
    ],
    [
      "Volunteer",
      "National Service Scheme",
      "Oct 2020 – Apr 2024",
      "Environmental conservation, rural education, skill development and community outreach."
    ],
    [
      "Event Manager",
      "CELESTRA · CIT",
      "Undergraduate years",
      "Event coordination, IT department association and college club participation."
    ],
    [
      "Divisional-level sports",
      "Athletics & football",
      "Participation",
      "100-metre sprint, 4 × 100-metre relay and football."
    ]
  ],
  "contrib": [
    [
      "AES Symmetric Key Implementation",
      "Jan – Jul 2025",
      "Extended key lifecycle functionality to support AES symmetric keys. Owned two features from specification through implementation, testing and delivery.",
      "SHINE Award"
    ],
    [
      "Key Management API integration",
      "Nov 2025 – Nov 2026",
      "Contributed to API-driven integration and handled approximately 25 key management APIs across C++ and ALGOL components.",
      "SHINE Award"
    ],
    [
      "Legacy modernization",
      "Unisys",
      "Migrated 32-bit executables to 64-bit across 12 components; contributed to Java store cleanup and priority bug resolution.",
      "12 components"
    ]
  ]
};
