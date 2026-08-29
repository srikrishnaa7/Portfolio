export const portfolioData = {
  profile: {
    name: "Sri Krishnaa T",
    titles: [
      "AI & Data Science Undergraduate",
      "Machine Learning Engineer",
      "Full Stack Developer"
    ],
    tagline: "AI & Data Science Undergraduate passionate about building intelligent applications using Machine Learning, NLP, Computer Vision, and Full-Stack Development.",
    location: "Coimbatore, India",
    email: "srikrishnaat@gmail.com",
    linkedin: "https://www.linkedin.com/in/sri-krishnaa-t-672713258/",
    github: "https://github.com/srikrishnaa7",
    leetcode: "https://leetcode.com/srikrishnaa7",
    hackerrank: "https://www.hackerrank.com/profile/srikrishnaat",
    formspreeId: "mnjenkvn", // Active Formspree form ID
    resumeUrl: "https://drive.google.com/file/d/1kwD4py6P2ik8z5vc7b0jlY3zedDefixt/view?usp=drive_link",
    stats: [
      { label: "AI/ML Projects", value: "5+" },
      { label: "Internship", value: "1" },
      { label: "Certifications", value: "6" },
      { label: "CGPA", value: "7.75" }
    ]
  },
  about: {
    bio: "I'm an Artificial Intelligence and Data Science undergraduate passionate about developing AI-powered solutions that solve real-world problems. My interests include Machine Learning, NLP, Computer Vision, and Full Stack Development. I enjoy transforming ideas into scalable, production-ready applications using Python, Java, Spring Boot, REST APIs, FastAPI, React, and modern AI technologies. I enjoy collaborating in Agile development environments and continuously learning emerging AI technologies."
  },
  skills: [
    {
      category: "Programming",
      items: [
        { name: "Python", level: 85 }, // Proficient
        { name: "Java", level: 90 },   // Advanced
        { name: "JavaScript", level: 75 }, // Intermediate
        { name: "SQL", level: 80 },
        { name: "C", level: 75 }
      ]
    },
    {
      category: "AI & ML",
      items: [
        { name: "Machine Learning", level: 90 },
        { name: "NLP", level: 85 },
        { name: "Computer Vision", level: 75 }, // Intermediate
        { name: "Time Series Forecasting", level: 85 },
        { name: "Data Visualization", level: 85 }
      ]
    },
    {
      category: "Frameworks & Web",
      items: [
        { name: "Spring Boot", level: 85 },
        { name: "REST API", level: 85 },
        { name: "FastAPI", level: 85 },
        { name: "React", level: 75 }, // Intermediate
        { name: "HTML5", level: 90 },
        { name: "CSS3", level: 85 }
      ]
    },
    {
      category: "Databases",
      items: [
        { name: "MySQL", level: 85 },
        { name: "MongoDB", level: 80 }
      ]
    },
    {
      category: "Tools",
      items: [
        { name: "Git & GitHub", level: 90 },
        { name: "VS Code", level: 95 },
        { name: "Hugging Face", level: 80 },
        { name: "Netlify", level: 85 } // Removed Vercel
      ]
    }
  ],
  projects: [
    {
      id: "pharma-sales-forecasting",
      title: "Pharma Sales Forecasting",
      category: "AI/ML",
      tech: ["Python", "FastAPI", "React", "Prophet", "Random Forest", "Gemini API"],
      description: "A hybrid forecasting model that predicts pharmaceutical sales trends with high accuracy and generates AI-driven business reports using Gemini.",
      points: [
        "Developed a hybrid Prophet & Random Forest forecasting engine to manage market volatility.",
        "Integrated Gemini API to generate real-time automated business insights and sales reports.",
        "Built a responsive React interactive dashboard visualization for pharmacy owners."
      ],
      github: "https://github.com/srikrishnaa7/Pharma-Sales-Forecasting",
      demo: "https://github.com/srikrishnaa7/Pharma-Sales-Forecasting",
      image: "/images/pharma_sales.webp"
    },
    {
      id: "medical-recommendation-system",
      title: "Medical Recommendation System",
      category: "AI/ML",
      tech: ["Python", "Flask", "NLP", "Speech Recognition", "Machine Learning"],
      description: "A multilingual health assistant utilizing Natural Language Processing and speech commands to provide smart personalized medical recommendations.",
      points: [
        "Implemented real-time speech recognition for multilingual medical symptom queries.",
        "Engineered NLP tokenization pipelines to match symptoms with personalized recommendations.",
        "Generates dynamic, downloadable PDF health reports mapping symptoms and advice."
      ],
      github: "https://github.com/srikrishnaa7/Medical-Recommendation-System",
      demo: "https://github.com/srikrishnaa7/Medical-Recommendation-System",
      image: "/images/medical_rec.webp"
    },
    {
      id: "virtual-mouse",
      title: "Virtual Mouse",
      category: "AI/ML",
      tech: ["Python", "OpenCV", "MediaPipe"],
      description: "An AI-powered computer interaction tool enabling gesture recognition to trigger cursor controls, mouse clicking, and keyboard shortcuts.",
      points: [
        "Utilized OpenCV and Google MediaPipe for high-accuracy real-time hand landmark tracking.",
        "Created gesture mappings for drag-and-drop, double click, scrolling, and system shortcuts.",
        "Optimized processing pipeline to operate smoothly on low-spec integrated webcams."
      ],
      github: "https://github.com/srikrishnaa7/Virtual-Mouse-with-Hand-Gesture-Recognition",
      demo: "https://github.com/srikrishnaa7/Virtual-Mouse-with-Hand-Gesture-Recognition",
      image: "/images/virtual_mouse.webp"
    },
    {
      id: "mentor-mentee-system",
      title: "Mentor-Mentee Management System",
      category: "Full Stack / Web",
      tech: ["PHP", "JavaScript", "HTML5", "CSS3", "MySQL"],
      description: "A robust academic management portal for universities to coordinate mentor allocation, monitor mentee goal tracking, and log feedback reports.",
      points: [
        "Designed automated student-mentor allocation algorithms based on specialized streams.",
        "Created role-based panels for administrators, mentors, and mentees.",
        "Implemented goals and task checklist system with dynamic feedback forms."
      ],
      github: "https://github.com/srikrishnaa7/Mentor_Mentee_System",
      demo: "https://github.com/srikrishnaa7/Mentor_Mentee_System",
      image: "/images/mentor_mentee.webp"
    },
    {
      id: "e-commerce-website",
      title: "E-Commerce Website",
      category: "Full Stack / Web",
      tech: ["Python", "Flask", "MongoDB", "Tailwind CSS"],
      description: "A sleek consumer shopping storefront featuring customer authentication, session-based cart management, and order transaction flows.",
      points: [
        "Implemented secure user authentication with password hashing.",
        "Engineered MongoDB collections for product catalogs and transactional orders.",
        "Responsive, modern checkout UI built with Tailwind CSS."
      ],
      github: "https://github.com/srikrishnaa7/E-Commerce-Website",
      demo: "https://github.com/srikrishnaa7/E-Commerce-Website",
      image: "/images/ecommerce.webp"
    }
  ],
  experience: [
    {
      role: "AI Intern",
      company: "CAP Digisoft Solutions",
      period: "June 2024 – July 2024",
      highlights: [
        "Developed and optimized an AI-based Book Recommendation System using collaborative and content-based filtering.",
        "Collaborated in a fast-paced Agile team environment, participating in daily standups and sprint planning.",
        "Delivered project presentations and comprehensive software testing sessions to team leads."
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor of Technology (B.Tech.)",
      major: "Artificial Intelligence and Data Science",
      institution: "Sri Ramakrishna Engineering College",
      location: "Coimbatore, Tamil Nadu",
      period: "May 2026",
      details: [
        "CGPA: 7.75",
        "Key coursework: Machine Learning, Deep Learning, Natural Language Processing, Computer Vision, Data Structures & Algorithms, Database Management Systems."
      ]
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      major: "Computer Science Stream",
      institution: "Suguna RIP V School",
      location: "Coimbatore, Tamil Nadu",
      period: "2022",
      details: [
        "Score: 86%"
      ]
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      major: "General Education",
      institution: "Suguna RIP V School",
      location: "Coimbatore, Tamil Nadu",
      period: "2020",
      details: [
        "Score: 77.4%"
      ]
    }
  ],
  certifications: [
    {
      title: "AWS Academy Graduate – Cloud Foundations",
      issuer: "AWS Academy",
      date: "2024",
      link: "https://www.credly.com/users/sri-krishnaa-t-ai-ds/badges/credly"
    },
    {
      title: "Building RAG Apps Using MongoDB",
      issuer: "MongoDB",
      date: "2024",
      link: "https://www.credly.com/users/sri-krishnaa-t-ai-ds/badges/credly"
    },
    {
      title: "Building AI-Powered Search with MongoDB Vector Search",
      issuer: "MongoDB",
      date: "2024",
      link: "https://www.credly.com/users/sri-krishnaa-t-ai-ds/badges/credly"
    },
    {
      title: "MongoDB Basics for Students",
      issuer: "MongoDB",
      date: "2024",
      link: "https://www.credly.com/users/sri-krishnaa-t-ai-ds/badges/credly"
    },
    {
      title: "Foundation of Machine Learning",
      issuer: "NPTEL",
      date: "2023",
      link: "https://www.credly.com/users/sri-krishnaa-t-ai-ds/badges/credly"
    },
    {
      title: "Introduction to Natural Language Processing",
      issuer: "NPTEL",
      date: "2023",
      link: "https://www.credly.com/users/sri-krishnaa-t-ai-ds/badges/credly"
    }
  ]
};
