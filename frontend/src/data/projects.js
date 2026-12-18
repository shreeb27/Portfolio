// EDIT ME: to add a project, copy one object below and fill it in.
//  - image:  optional screenshot path, e.g. '/projects/my-app.png' (put the file in frontend/public/projects/).
//            Without it, a styled placeholder is shown.
//  - github / demo: leave '' to hide/disable the button.
// Synced with Shree_Resume_.pdf
export const projects = [
  {
    id: 'ai-interview-assistant',
    title: 'AI Interview Assistant',
    description:
      'An AI-powered interview platform that generates skill-based technical questions, evaluates candidate responses and produces AI-generated performance summaries.',
    features: [
      'Skill-based technical question generation and evaluation of candidate responses',
      'Resume parsing and voice-based interaction',
      'Answer recording for automated interview assessments',
      'Interviewer dashboard with AI-generated performance summaries and candidate assessment analytics',
    ],
    tech: ['Python'],
    image: '',
    github: '',
    demo: '',
  },
  {
    id: 'emotion-detection',
    title: 'Real Time Emotion Detection',
    description:
      'A real-time emotion detection system built with Python and OpenCV that analyses live webcam video and shows the detected emotion instantly.',
    features: [
      'Webcam-based face detection and emotion classification',
      'Detects happy, sad, angry, neutral and surprised expressions',
      'Live visual feedback on the video feed',
    ],
    tech: ['Python', 'OpenCV'],
    image: '',
    github: '',
    demo: '',
  },
  {
    id: 'ai-chatbot-langchain',
    title: 'AI Chatbot Using LangChain',
    description:
      'An AI-powered chatbot built with Python and LangChain, using LLM API integration to generate intelligent, context-aware responses.',
    features: [
      'LLM API integration for context-aware responses',
      'Conversational memory',
      'Document-based question answering using FAISS / Chroma for efficient information retrieval',
    ],
    tech: ['Python', 'LangChain', 'FAISS', 'Chroma'],
    image: '',
    github: '',
    demo: '',
  },
];
