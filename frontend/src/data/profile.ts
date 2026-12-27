// All site content lives here. Edit this file when the resume changes.
export const profile = {
  email: 'aravindeslavath04@gmail.com',
  phone: '+91 9347268583',
  phoneHref: 'tel:+919347268583',
  whatsapp: 'https://wa.me/919347268583',
  linkedin: 'https://www.linkedin.com/in/aravind-eslavath-9aa64a30a',
  github: 'https://github.com/eslavatharavind',
  resume: '/ARAVIND-ESLAVATH-RESUME.pdf',
};

export const projects: {
  name: string; tagline: string; image: string;
  live: string; code: string; stack: string[]; points: string[];
}[] = [
  {
    name: 'InfluencEra',
    tagline: 'Comment and DM automation for Instagram, YouTube and Facebook',
    image: '/projects/dmflow.webp',
    live: 'https://dm-flow-ai.vercel.app/',
    code: 'https://github.com/eslavatharavind/DM-FLOW-AI',
    stack: ['React.js', 'FastAPI', 'PostgreSQL', 'Meta Graph API', 'YouTube Data API', 'Groq'],
    points: [
      'Processes comment-triggered workflows with Meta Webhooks, the YouTube Data API and FastAPI to send automated replies and DMs, deliver resources and collect leads.',
      'Visual drag-and-drop workflow builder with multi-keyword matching, conditional follow verification and automated routing.',
      'AI-powered reply generation using Groq, with PostgreSQL-based analytics.',
    ],
  },
  {
    name: 'LogicBuilder',
    tagline: 'AI logical thinking trainer',
    image: '/projects/logic.webp',
    live: 'https://logic-builder-tau.vercel.app/',
    code: 'https://github.com/eslavatharavind/Logic-Builder',
    stack: ['React.js', 'FastAPI', 'Gemini API', 'ChromaDB', 'SentenceTransformers', 'Supabase'],
    points: [
      'Guides beginners through a structured problem-solving process before they write any code.',
      'An AI Logic Coach built on Google Gemini evaluates reasoning, finds gaps and gives step-by-step guidance instead of the solution.',
      'RAG retrieval with ChromaDB and SentenceTransformers supplies relevant algorithmic context, with Supabase authentication and SQLite attempt tracking.',
    ],
  },
  {
    name: 'VocMate',
    tagline: 'AI-powered language tutor',
    image: '/projects/vocmate.webp',
    live: 'https://vocmate-ai-tutor.vercel.app/',
    code: 'https://github.com/eslavatharavind/VOCMATE-AI-TUTOR',
    stack: ['Deepgram', 'ElevenLabs', 'LLMs', 'React.js', 'Flask', 'Supabase'],
    points: [
      'Practice English speaking through real-time voice interactions and topic-based learning.',
      'Deepgram handles live speech-to-text and ElevenLabs speaks the replies, with context management for coherent multi-turn conversations.',
      'Topic-based prompts guide each conversation and keep the speaking practice relevant.',
    ],
  },
];

export const experience: {
  role: string; company: string; place: string; dates: string; certificate?: string; points: string[];
}[] = [
  {
    role: 'AI Engineer Intern',
    company: 'Altoks AI',
    place: 'Hyderabad, India',
    dates: 'August 2026 – Present',
    points: [
      'Worked on a real-time voice AI application integrating LLM APIs, Deepgram for speech-to-text and ElevenLabs for text-to-speech.',
      'Integrated speech and language AI services to support real-time user interactions.',
      'Developed and integrated frontend and backend components using React and Flask, with Supabase for data and authentication.',
    ],
  },
  {
    role: 'Python Development Intern',
    company: 'Cognifyz Technologies',
    place: 'Remote',
    dates: 'May 2024 – June 2024',
    certificate: '/results/cognifyz-certificate.jpg',
    points: [
      'Built computer vision pipelines using Python and OpenCV.',
      'Worked with pre-trained CV models and performed dataset collection, cleaning and augmentation.',
      'Contributed to building and testing RESTful APIs, and wrote database queries for CRUD operations.',
    ],
  },
];

export const skills = [
  { group: 'LLM & AI', items: ['LLM APIs', 'OpenAI (GPT)', 'LLaMA', 'Groq API', 'Gemini API'] },
  { group: 'RAG & AI frameworks', items: ['LangChain', 'RAG', 'Agents', 'Tool Calling', 'Embeddings', 'Semantic Search', 'Document Chunking & Retrieval', 'FAISS', 'ChromaDB'] },
  { group: 'Vision & multimodal', items: ['OpenCV', 'TensorFlow', 'Hugging Face'] },
  { group: 'Speech & voice AI', items: ['Deepgram (Live STT)', 'ElevenLabs (TTS)', 'Whisper (STT)', 'gTTS (TTS)'] },
  { group: 'Programming & backend', items: ['Python', 'FastAPI', 'Flask', 'REST APIs', 'SQL', 'React.js', 'JavaScript'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'Supabase', 'SQLite'] },
  { group: 'Tools & deployment', items: ['GitHub', 'Git', 'Vercel', 'Render', 'Postman', 'VS Code', 'Streamlit'] },
];
