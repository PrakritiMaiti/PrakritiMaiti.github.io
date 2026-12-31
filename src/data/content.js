/**
 * Single source of truth for every piece of copy on the site.
 * Edit this file to update the portfolio -- components read from here.
 */

export const profile = {
  name: 'Prakriti Maiti',
  firstName: 'Prakriti',
  title: 'AI Software Engineer',
  company: 'Amdocs',
  location: 'Gurugram, India',
  photo: './prakriti.jpg',
  tagline: ['Python', 'Data & ETL', 'GenAI', 'Automation'],
  heroIntro:
    'I work on enterprise systems at Amdocs, mostly building large-scale ETL pipelines and the automation around them. Lately a lot of my time goes into figuring out where GenAI actually helps day-to-day engineering, and where it just gets in the way.',
  // Leave as an empty string to hide the email card in the Contact section.
  email: ''
}

export const socials = {
  linkedin: 'https://www.linkedin.com/in/prakriti-maiti/',
  github: 'https://github.com/PrakritiMaiti',
  leetcode: 'https://leetcode.com/u/PrakritiMaiti/',
  geeksforgeeks: 'https://www.geeksforgeeks.org/profile/prakritimaiti',
  x: 'https://x.com/PrakritiMaiti',
  whatsapp: 'https://wa.me/qr/G4UQUJ7X7E2KB1'
}

/**
 * Visitor counter. `startAt` is the number shown for the first visit.
 * Change `key` if you ever want to reset the live count.
 * The counter hides itself if the service is unreachable.
 */
export const visitorCounter = {
  enabled: true,
  namespace: 'prakritimaiti-portfolio',
  key: 'visits-2026',
  startAt: 2026
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'timeline', label: 'Journey' },
  { id: 'contact', label: 'Contact' }
]

export const about = {
  paragraphs: [
    'I am an AI Software Engineer at Amdocs, based in Gurugram. I got here by moving up from Associate Software Developer through Software Developer and Advanced Software Developer. Most of what I do sits close to data: designing and building end-to-end ETL processes that move and reshape large volumes of it for telecom and business support platforms, then keeping those pipelines fast and predictable once they are carrying real production load.',
    'I started here as an Associate Software Developer, and a fair bit of what I know came from being on support rotations and debugging things that broke at inconvenient hours. That experience shaped how I build now. I would rather spend an extra day on error handling and observability than explain a silent data mismatch three weeks later.',
    'The newer thread in my work is applied AI. I have been using GenAI and agentic tooling inside our development workflow, and I am genuinely interested in it, but I try to stay practical about it. It is useful when it removes repetitive work and gives you something you can verify. Outside of that, I am usually reading up on data engineering or chipping away at a side project.'
  ],
  focusAreas: [
    'Large-Scale ETL',
    'Data Engineering',
    'Generative AI',
    'Agentic AI Systems',
    'Python',
    'Process Automation'
  ],
  quickFacts: [
    { label: 'Currently', value: 'AI Software Engineer at Amdocs' },
    { label: 'Based in', value: 'Gurugram, India' },
    { label: 'Working on', value: 'Large-scale ETL pipelines and applied AI' },
    { label: 'Coding practice', value: '1,755+ days solving daily, still going' }
  ]
}

export const experience = [
  {
    role: 'AI Software Engineer',
    company: 'Amdocs',
    period: 'Oct 2026 - Present',
    current: true,
    summary:
      'Moved into a role focused on applying AI and agentic tooling to enterprise software delivery, building on the data pipeline work from the previous roles.',
    points: [
      'Apply GenAI and agentic AI to real engineering workflows, measuring what actually saves time and keeping outputs verifiable.',
      'Continue to own large-scale ETL and data pipeline work, bringing AI-assisted development into that delivery.',
      'Share practical AI tooling and lessons with the team, so others can get useful results out of it.'
    ],
    tech: ['Python', 'GenAI', 'Agentic AI', 'ETL', 'Automation']
  },
  {
    role: 'Advanced Software Developer',
    company: 'Amdocs',
    period: 'Jan 2026 - Oct 2026',
    summary:
      'Leading the design of large-scale data pipelines and pushing AI and automation into how the team actually works.',
    points: [
      'Own the design and delivery of end-to-end ETL processes that handle high-volume data across enterprise platforms, from source ingestion through transformation to downstream consumption.',
      'Rework existing pipelines that had outgrown their original design, focusing on throughput, restartability and making failures obvious instead of silent.',
      'Drive AI and automation initiatives on the team, including agentic tooling in the development workflow, and help other engineers get useful results out of it.',
      'Work with globally distributed teams across time zones, which mostly means writing things down clearly and being reachable when it matters.',
      'Review code and mentor junior engineers, particularly around data correctness and debugging production issues.'
    ],
    tech: ['Python', 'ETL', 'SQL', 'GenAI', 'Automation', 'CI/CD']
  },
  {
    role: 'Software Developer',
    company: 'Amdocs',
    period: 'Feb 2024 - Dec 2025',
    summary:
      'Built and owned ETL pipelines and product features end to end, across the full development lifecycle.',
    points: [
      'Built end-to-end ETL processes for large-scale data movement, covering extraction from multiple upstream sources, transformation logic, validation and scheduled loading.',
      'Took features from technical design through deployment and post-release support, rather than handing them off midway.',
      'Tracked down and fixed performance bottlenecks in data-heavy workflows, cutting processing time on jobs that had become a recurring problem.',
      'Added validation and reconciliation steps to catch data quality issues early, before they reached downstream consumers.',
      'Handled code review, testing and release activities as part of regular delivery.'
    ],
    tech: ['Python', 'ETL', 'SQL', 'REST APIs', 'Git', 'Linux']
  },
  {
    role: 'Associate Software Developer',
    company: 'Amdocs',
    // TODO: fill in the exact start month/year for this role.
    period: 'Previous Role',
    summary:
      'Where I learned how enterprise systems actually behave, mostly by maintaining them and supporting them in production.',
    points: [
      'Built and maintained software modules and integrations inside a large, long-lived enterprise codebase.',
      'Took part in production support rotations for live customer environments, which meant debugging real issues under real time pressure.',
      'Got comfortable reading unfamiliar code and tracing problems across system boundaries.',
      'Picked up the team standards and engineering practices by working closely with senior engineers on reviews and design discussions.'
    ],
    tech: ['Python', 'SQL', 'Shell', 'Debugging', 'Agile']
  }
]

export const skills = [
  {
    category: 'Languages',
    items: ['Python', 'C#', '.NET Core', 'C++', 'SQL', 'Shell Scripting']
  },
  {
    category: 'Data & Streaming',
    items: [
      'ETL',
      'Data Pipelines',
      'Apache Kafka',
      'Apache Spark',
      'ZooKeeper',
      'Data Engineering',
      'Data Analytics',
      'Data Validation'
    ]
  },
  {
    category: 'Databases',
    items: ['MySQL', 'Cassandra', 'Neo4j', 'Citus']
  },
  {
    category: 'AI & GenAI',
    items: [
      'Generative AI',
      'Agentic AI',
      'LLM Integration',
      'Prompt Engineering',
      'AI-Assisted SDLC'
    ]
  },
  {
    category: 'Cloud & DevOps',
    items: ['CI/CD Pipelines', 'Git & Version Control', 'Linux', 'Containers']
  },
  {
    category: 'Engineering Practice',
    items: [
      'Enterprise Application Development',
      'Process Automation',
      'Performance Tuning',
      'Production Support',
      'Agile Delivery'
    ]
  }
]

export const projects = [
  {
    title: 'Large-Scale ETL Pipeline Platform',
    org: 'Amdocs',
    private: true,
    featured: true,
    description:
      'The work I have spent the most time on: end-to-end ETL processes moving high volumes of data between enterprise systems. Built the extraction layer across several upstream sources, the transformation logic that reconciles their differing formats, and the scheduled load into downstream platforms.',
    highlights: [
      'Designed for restartability, so a mid-run failure does not mean reprocessing everything',
      'Added validation and reconciliation checkpoints to catch mismatches before downstream systems see them',
      'Tuned throughput on jobs that had outgrown their original design'
    ],
    tech: ['Python', 'SQL', 'ETL', 'Scheduling', 'Linux'],
    note: 'Source hosted in a private enterprise repository.'
  },
  {
    title: 'Enterprise BSS Feature Delivery',
    org: 'Amdocs',
    private: true,
    featured: true,
    description:
      'Feature development across business support systems used by large telecom operators. These are long-lived platforms with a lot of history, so the interesting part is usually understanding the existing behaviour well enough to change it safely.',
    highlights: [
      'Took features from technical design through deployment and post-release support',
      'Worked within a large legacy codebase where backwards compatibility is non-negotiable',
      'Handled production issues on live customer environments'
    ],
    tech: ['Python', 'C#', 'SQL', 'REST APIs'],
    note: 'Source hosted in a private enterprise repository.'
  },
  {
    title: 'Automation & Agentic SDLC Tooling',
    org: 'Amdocs',
    private: true,
    featured: true,
    description:
      'Internal work replacing repetitive engineering and support tasks with scripted, repeatable pipelines, and more recently bringing GenAI and agentic tooling into the development workflow to shorten feedback loops on review and documentation.',
    highlights: [
      'Automated routine operational tasks that were previously manual and error-prone',
      'Explored LLM-assisted development, review and documentation with the team',
      'Focused on the cases where output can actually be verified'
    ],
    tech: ['Python', 'Shell', 'GenAI', 'Agentic AI', 'CI/CD'],
    note: 'Source hosted in a private enterprise repository.'
  },
  {
    title: 'Race Studio',
    org: 'Personal Project',
    comingSoon: true,
    description:
      'A browser-based data storytelling platform that turns spreadsheets and public datasets into branded animated race charts. You can style the output, add music and captions, export it as video, or embed it on a page, and all of it runs client-side without a rendering backend.',
    highlights: [
      'Four animated chart families plus choropleth and bubble map modes',
      'One deterministic frame engine drives preview, embed and export, so they never drift apart',
      'Client-side video export via MediaRecorder, with WebM as the reliable default',
      'Aspect-aware layouts for 16:9, 9:16 and 1:1, with label truncation and collision handling',
      'Open data integration with Our World in Data, including attribution and licensing metadata'
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Canvas API', 'D3 Geo', 'MediaRecorder', 'Web Audio API']
  },
  {
    title: 'Voice Studio',
    org: 'Personal Project',
    comingSoon: true,
    description:
      'An offline voice studio for zero-shot cloning and multilingual voiceovers. Record or upload a five to ten second reference, paste a script, and get back WAV or MP3. Nothing leaves the machine, which was the whole point: no per-minute API cost and no reference audio sent to a cloud vendor.',
    highlights: [
      '23 languages across two Chatterbox models, routed automatically based on the script',
      'FastAPI job pipeline that chunks long scripts on sentence boundaries and crossfades them back together',
      'Hardware cascade from CUDA through Intel XPU and OpenVINO down to CPU, using the real detected thread count',
      'Air-gapped install path: models and wheels packed on a connected machine, installed from disk on a CPU-only Linux server',
      'Localhost-only API with optional token auth and safe file-path validation'
    ],
    tech: ['Python', 'FastAPI', 'PyTorch', 'Chatterbox TTS', 'ffmpeg', 'OpenVINO', 'Linux']
  },
  {
    title: 'Accident Identification System',
    org: 'Personal Project',
    description:
      'A detection system that flags road accident events from input footage. I built this to get hands-on with computer vision beyond tutorials, and to understand how detection confidence translates into a real alerting decision.',
    highlights: [
      'Frame-level detection pipeline with alerting logic on top',
      'Built while learning computer vision fundamentals'
    ],
    tech: ['Python', 'Computer Vision', 'Detection'],
    link: 'https://github.com/PrakritiMaiti/Accident-Identification-System'
  },
  {
    title: 'Vehicle Number Plate Detection',
    org: 'Academic Project',
    description:
      'Automatic number plate recognition using classical image processing. No deep learning here, which made it a genuinely useful exercise in localisation, segmentation and character extraction from the ground up.',
    highlights: [
      'Plate localisation and character segmentation from vehicle images',
      'Built entirely with classical image processing techniques'
    ],
    tech: ['MATLAB', 'Image Processing', 'OCR'],
    link: 'https://github.com/PrakritiMaiti/Vehicle-Number-Plate-Detection-Using-Matlab'
  }
]

export const certifications = [
  {
    title: 'Agentic SDLC Foundation Badge',
    issuer: 'Amdocs',
    description:
      'Recognised for applying agentic AI practices across the software development lifecycle, and for bringing that tooling into how the team actually builds.'
  },
  {
    title: '1,755+ Days of Continuous Coding',
    issuer: 'LeetCode & GeeksforGeeks',
    description:
      'An unbroken daily problem-solving streak across LeetCode and GeeksforGeeks, including each platform\u2019s Problem of the Day. Still running today, and the part I am most consistent about outside of work.'
  },
  {
    title: 'Promoted to Advanced Software Developer',
    issuer: 'Amdocs',
    description:
      'Three promotions within the engineering track, from Associate Software Developer through Advanced Software Developer to AI Software Engineer.'
  },
  {
    title: 'Ongoing Learning in AI, Data & Cloud',
    issuer: 'Continuous',
    description:
      'Currently working through generative AI, data engineering and cloud material. Mostly self-directed, mostly applied to something I am building.'
  }
]

export const timeline = [
  {
    year: '2021',
    title: 'Started building in the open',
    detail:
      'First public repositories: computer vision experiments, C++ fundamentals and a daily coding habit.'
  },
  {
    year: 'Early career',
    title: 'Associate Software Developer, Amdocs',
    detail:
      'Joined enterprise software delivery. Learned the systems by maintaining them and supporting them in production.'
  },
  {
    year: 'Ongoing',
    title: '1,755+ day coding streak',
    detail:
      'Still solving problems daily across LeetCode and GeeksforGeeks, including each platform\u2019s Problem of the Day. Unbroken to date.'
  },
  {
    year: 'Feb 2024',
    title: 'Promoted to Software Developer',
    detail:
      'Started building end-to-end ETL processes for large-scale data movement, and owning features through to production.'
  },
  {
    year: 'Jan 2026',
    title: 'Promoted to Advanced Software Developer',
    detail:
      'Now leading pipeline design at scale and driving AI and automation adoption across the team.'
  },
  {
    year: 'Oct 2026',
    title: 'Promoted to AI Software Engineer',
    detail:
      'Moved into a role focused on applying GenAI and agentic AI to enterprise software delivery.'
  },
  {
    year: 'Now',
    title: 'Going deeper on data and applied AI',
    detail:
      'Focused on large-scale data engineering and finding the places where agentic AI genuinely earns its keep.'
  }
]
