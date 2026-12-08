// import portfolioPic from "./portfolioPic.png"
// import ripplePic from "./ripplePic.png"
// import scrabblePic from "./scrabblePic.png"
// import josephPic from "./josephPic.png"
// import baleinegrisPic from "./baleinegrisPic.png"
import floodFillPic from "./flood-fill-img.png"
// import integralParser from "./integral-parser-pic.png"
import TheBookOfWhy from "/books/BookOfWhy.jpg"
import HowNotToBeWrong from "/books/HowNotToBeWrong.jpg"
import TheEthicalAlgorithm from "/books/TheEthicalAlgorithm.jpg"
import WhoWeAre from "/books/WhoWeAre.jpg"

interface ContentWithLinks {
  text: string;
  links?: {
    [key: string]: LinkPlaceholder;
  };
}

interface LinkPlaceholder {
  text: string;
  url: string;
}

export const IntroBlurb: ContentWithLinks = {
  text: "This is a simple blog I've written to hold project write-ups/devlogs as well as some fun opinions or occasional posts.",
}

export const ProjectsBlurb: ContentWithLinks = {
  text: "Here are the write-ups for my projects. I wanted a place to nerd out about things like the architecture, the tech stack, and the deployment process. It turns out people aren't very interested in hearing about it, so I figured I would write it on the internet. These serve as devlogs of sorts, longer than a README, and talk about the process of building and deploying these projects, as well as thoughts and things I learned."
  ,
  links: {
  }
}

export const jobs = [
  {
    company: "University of Toronto",
    title: "Computational Biology Researcher (Professor Artem Babaian)",
    dates: "Sept 2026 - Present",
    img: `${import.meta.env.BASE_URL}uoft.jpg`,
    blurb: "Working with Professor Artem Babaian on mining planetary-scale metagenomic data for scientifically interesting findings. ",
  },
  {
    company: "University of Toronto",
    title: "Teaching Assistant (STA130)",
    dates: "Sept 2026 - Present",
    img: `${import.meta.env.BASE_URL}uoft.jpg`,
    blurb: "TA for STA130, a first-year intro to data science course. I Lead tutorials, host office hours, grade assignments, and invigilate exams.",
  },
  {
    company: "University of Toronto",
    title: "Research Assistant (Professor Rohan Alexander)",
    dates: "May 2026 - Present",
    img: `${import.meta.env.BASE_URL}uoft.jpg`,
    blurb: `Authored two papers over the summer of 2026:

    - *Correcting Mode Collapse in Silicon Sampling with Semantic Similarity Rating*: A paper on improving the diversity of LLM-generated political science data, in review at Political Analysis.
    - *GardenBench: A lightweight, daily evaluation of LLM capabilities*: A paper on a new benchmark for frontier LLMs, ran daily to measure variance and degradation of performance.
    
    Working on an additional paper studying *in silico* survey design, seeing whether we can use LLM data to improve surveys before sending them out.
    `,
  },
  {
    company: "iGEM Toronto",
    title: "Dry Lab Researcher",
    dates: "March 2026 - Present",
    img: `${import.meta.env.BASE_URL}igem.png`,
    blurb: `Working on the dry lab team for iGEM Toronto 2026, using computational methods to find ultra-efficient plastic-degrading enzymes.
  
    - Embedded ~60K protein sequences using the ESMC Protein Language Model, UMAPed to 2D to build an interactive map of protein space, and study clustering by CATH domains.
    - Created a poster and represented the team at the UofT Microplastics Conference, presenting our work to visiting microplastics researchers, and winning the Best Poster Overall award. `,
  },
  {
    company: "Investigative Journalism Foundation",
    title: "R&D Associate",
    dates: "May 2026 - Aug 2026",
    img: `${import.meta.env.BASE_URL}ijf.png`,
    blurb: `Led the development of a deep learning Entity Resolution pipeline to create the new **Paper Trail** IJF Database (https://theijf.org/paper-trail)
    
    - Combinined a fine-tuned BERT classifier with frontier LLMs to match entities pairwise, then used graph-based clustering to resolve entities into unique IDs. 
    - Automated the pipeline to process new incoming data daily using AWS Batch, running across ~3 million records.
    - Built a web interface to allow human reviewers to validate and correct the entity resolution results.`,
  },
  {
    company: "University of Toronto",
    title: "Research Assistant (Professor Alice Gao)",
    dates: "May 2025 - Feb 2026",
    img: `${import.meta.env.BASE_URL}uoft.jpg`,
    blurb: `Research assistantship under Professor Alice Gao. Worked on 2 projects:
    
    - Developed an ML pipeline for the UofT Spaces and Experiences team to screen room booking requests and flag ones requiring manual review. Selected as a Top Presenter at the 2025 Computer Science Undergraduate Summer Research Posters Showcase, and presented at ARIA 2025. 
    - Co-authored a systematic literature review on academic procrastination interventions in computing higher education. Screened 300+ papers following PRISMA guidelines.`,
  },
  {
    company: "Taja Health Technologies",
    title: "Software Engineer Intern",
    dates: "May 2025 - Aug 2025",
    img: `${import.meta.env.BASE_URL}taja.jpg`,
    blurb: `Contributed to the development of a web application for Taja Health Technologies, an AI-first health tech startup treating patients with depression. 
    
    - Built a retrieval-augmented generation (RAG) pipeline using a vector database to store long-term memory
    - Stored short-term memory and data streams in Redis
    - Orchestrated asynchronous control flow using Kafka and Temporal
    `,
  },
]

export const papers = [
  {
    name: "GardenBench: A lightweight, daily evaluation of LLM capabilities",
    authors: ["Benedict Cummins-Mburu", "Mariana Garcia Mejia", "Oscar Heath", "Sabrina Kreyzerman", "Ellie Murray", "Arusan Surendiran", "Rohan Alexander"],
    img: `${import.meta.env.BASE_URL}papers/gardenbench.png`,
    link: "https://arxiv.org/abs/2610.23866",
  },
  {
    name: "Correcting Mode Collapse in Silicon Sampling with Semantic Similarity Rating",
    authors: ["Oscar Heath", "Rohan Alexander"],
    img: `${import.meta.env.BASE_URL}papers/silicon-sampling.png`,
    link: "https://arxiv.org/abs/2607.28550",
  },
  {
    name: "Systematic Review of Academic Procrastination Interventions in Computing Higher Education",
    authors: ["Daniel Cheng", "Oscar Heath", "Daniyaal Farooqi", "Evelyn Chou", "Alice Gao", "Jonathan Calver"],
    img: `${import.meta.env.BASE_URL}papers/systematic-lit.png`,
    link: "https://arxiv.org/abs/2604.03248",
  },
]

export const projects = [
    {
      name: "Guardin",
      img: `${import.meta.env.BASE_URL}guardin.png`,
      description: "Federated Learning platform for healthcare professionals to collaboratively train AI models on sensitive data. First place winner of Toronto Bioinformatics Hackathon 2025.",
      link: "/projects/guardin",
      technologies: ["Flower", "PyTorch", "Docker", "Kubernetes"]
    },
    {
      name: "Room Booking Escalation",
      img: `${import.meta.env.BASE_URL}room-booking-predictor.png`,
      description: "Research project for automating room booking escalation using Natural Language Inference",
      link: "/projects/room-booking",
      technologies: ["HuggingFace", "PyTorch", "Jupyter Notebook"]
    },
    {
      name: "Chat CS Agent",
      img: `${import.meta.env.BASE_URL}chat-cs-logo.png`,
      description: "A Web Crawler which vector embeds chunks from the UofT Department of Computer Science website, used as a knowledge database for a RAG Chatbot.",
      link: "/projects/chat-cs",
      technologies: ["Go", "Qdrant", "React", "LangChain"],
    },
    {
      name: "Rocinante",
      img: `${import.meta.env.BASE_URL}Rocinante.png`,
      description: "My Raspberry Pi 4 web server, running Docker, Nginx, and Let's Encrypt SSL certificates. It hosts all of my projects, including this blog!",
      link: "/projects/rocinante",
      technologies: ["Raspberry Pi", "Nginx", "Docker"]
    },
    {
        name: "Flood Fill",
        img: floodFillPic,
        description: "Web App that uses a custom trained Neural Net to make predictions on flood risks for users to invest confidently. 2nd Place Winner of NewHacks 2024.",
        link: "/projects/flood-fill",
        technologies: ["TensorFlow", "React", "Tailwind", "Python"],
    },
]
//     {
//         name: "Integral Parser",
//         img: integralParser,
//         description: "Chrome Extension that parses raw images of integrals using OpenAI GPT-4o mini and generates a link to the Wolfram Alpha page of this integral.",
//         link: "https://github.com/baleinegris/Integral-Parser-Extension",
//         technologies: ["React", "OpenAI"],
//     },
//     {
//         name: "Portfolio",
//         img: portfolioPic,
//         description: "This website! Built with React, Tailwind CSS, and Three.js.",
//         link: "",
//         technologies: ["React", "Tailwind", "Three.js"],
//     }, 
//     {
//         name: "Scrabble",
//         img: scrabblePic,
//         description: "Online Multiplayer Scrabble web application that allows users to create games, join games, and play against each other in real-time.",
//         link: "https://withcomment.github.io/scrabble/",
//         technologies: ["React", "Java"],

//     },
//     {
//         name: "Ripple: AI Playlist Extender",
//         img: ripplePic,
//         description: "Web application that allows users to sign into their Spotify account and extend their playlists by using Suno AI to AI generate brand new music that matches the feel of the playlist.",
//         link: "https://baleinegris.github.io/suno-extender/",
//         technologies: ["React", "Python", "Firebase"],

//     }, 
//     {
//         name: "Joseph Heath Website",
//         img: josephPic,
//         description: "Personal website created for Professor Joseph Heath at the University of Toronto.",
//         link: "http://individual.utoronto.ca/jheath/",
//         technologies: ["React"],
//     },
//     {
//         name: "Personal Website",
//         img: baleinegrisPic,
//         description: "My first website created. Personal website for blogging and updates. Includes a working Tetris game!",
//         link: "https://baleinegris.github.io/",
//         technologies: ["HTML", "CSS", "JavaScript"],
//     }
// ]

export const technologyColors = {
    "React": "bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent",
    "JavaScript": "bg-gradient-to-r from-yellow-500 to-yellow-600 bg-clip-text text-transparent",
    "TypeScript": "bg-clip-text text-transparent",
    "Python": "bg-gradient-to-r from-yellow-300 from-50% to-blue-600 bg-clip-text text-transparent",
    "Java": "bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent",
    "HTML": "bg-gradient-to-r from-orange-500 to-orange-400 bg-clip-text text-transparent",
    "CSS": "bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent",
    "GitHub": "#181717 bg-clip-text text-transparent",
    "SQL": "#4479A1 bg-clip-text text-transparent",
    "GCP": "#4285F4 bg-clip-text text-transparent",
    "Firebase": "bg-gradient-to-r from-orange-500 to-yellow-300 bg-clip-text text-transparent",
    "Three.js": "bg-gradient-to-r to-black from-slate-900 bg-clip-text text-transparent",
    "Tailwind": "bg-cyan-300 bg-clip-text text-transparent",
    "OpenAI": "bg-gradient-to-r from-green-500 to-white bg-clip-text text-transparent",
    "Raspberry Pi": "bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent",
    "Nginx": "bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent",
    "Docker": "bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent",
    "TensorFlow": "bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent",
    "Go": "bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent",
    "Qdrant": "bg-gradient-to-r from-blue-500 to-red-600 bg-clip-text text-transparent",
    "LangChain": "bg-gradient-to-r from-green-500 to-green-600 bg-clip-text text-transparent",
    "HuggingFace": "bg-gradient-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent",
    "Jupyter Notebook": "bg-gradient-to-r from-yellow-500 to-yellow-600 bg-clip-text text-transparent",
    "Flower": "bg-gradient-to-r from-white to-yellow-600 bg-clip-text text-transparent",
    "PyTorch": "bg-gradient-to-r from-yellow-500 to-yellow-600 bg-clip-text text-transparent",
    "Kubernetes": "bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent",
  }

export const postBanners = [
  {
    title: "Welcome to the Blog!",
    content: "I just started this new blog! It's a work in progress, but working on it's a nice distraction from work and research. It'll probably be pretty quiet during the school year, but this summer I'll write a few posts about projects or books I'm reading. Stay tuned!",
    date: "July 12, 2025",
    href: "/posts/welcome"
  },
]

export const BooksTierListRaw = [
  {
    content : {
      title: "The Book of Why",
      author: "Judea Pearl",
      img: TheBookOfWhy,
    },
    tier: "A"
  },
  {
    content: {
      title: "How Not to Be Wrong",
      author: "Jordan Ellenberg",
      img: HowNotToBeWrong,
    },
    tier: "A"
  },
  {
    content: {
      title: "The Ethical Algorithm",
      author: "Michael Kearns and Aaron Roth",
      img: TheEthicalAlgorithm,
    },
    tier: "S"
  },
  {
    content: {
      title: "Who We Are and How We Got Here",
      author: "David Christian",
      img: WhoWeAre,
    },
    tier: "Not Done"
  }
]