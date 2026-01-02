
import { Service } from './types';

export const SERVICES: Service[] = [
  {
    id: 'netflix',
    name: 'Netflix',
    category: 'Streaming',
    icon: 'fa-solid fa-play',
    color: '#E50914',
    description: 'Premium 4K UHD with HDR support.',
    benefits: ['4 screens at once', 'Unlimited downloads', 'Ad-free']
  },
  {
    id: 'disney',
    name: 'Disney Plus',
    category: 'Streaming',
    icon: 'fa-solid fa-wand-magic-sparkles',
    color: '#006E99',
    description: 'The home of Disney, Pixar, Marvel, and Star Wars.',
    benefits: ['GroupWatch', 'IMAX Enhanced', 'Family sharing']
  },
  {
    id: 'hbo',
    name: 'HBO Max',
    category: 'Streaming',
    icon: 'fa-solid fa-tv',
    color: '#991BFA',
    description: 'Iconic movies and series from Warner Bros.',
    benefits: ['Offline viewing', 'Multiple profiles', 'Original series']
  },
  {
    id: 'prime',
    name: 'Prime Video',
    category: 'Streaming',
    icon: 'fa-brands fa-amazon',
    color: '#00A8E1',
    description: 'Amazon Originals and exclusive sports content.',
    benefits: ['X-Ray details', 'Twitch Prime', 'Cloud storage']
  },
  {
    id: 'paramount',
    name: 'Paramount Plus',
    category: 'Streaming',
    icon: 'fa-solid fa-mountain',
    color: '#0064FF',
    description: 'Live sports and breaking news plus hit series.',
    benefits: ['Live TV', 'NFL integration', 'CBS originals']
  },
  {
    id: 'globoplay',
    name: 'Globoplay',
    category: 'Streaming',
    icon: 'fa-solid fa-globe',
    color: '#EE1C25',
    description: 'O melhor do entretenimento brasileiro.',
    benefits: ['Novelas clássicas', 'Canais ao vivo', 'Premiere access']
  },
  {
    id: 'telecine',
    name: 'Telecine',
    category: 'Media',
    icon: 'fa-solid fa-film',
    color: '#FF0000',
    description: 'O melhor do cinema direto na sua tela.',
    benefits: ['Canais exclusivos', 'Estreias semanais', 'VOD Library']
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT Pro',
    category: 'AI',
    icon: 'fa-solid fa-robot',
    color: '#10A37F',
    description: 'Advanced GPT-4 model with priority access.',
    benefits: ['Faster responses', 'Early features', 'DALL-E 3 access']
  },
  {
    id: 'gemini',
    name: 'Gemini Ultra',
    category: 'AI',
    icon: 'fa-solid fa-brain',
    color: '#4285F4',
    description: 'Google most capable AI for complex tasks.',
    benefits: ['Context window 2M', 'Native multimodal', 'Workspace integration']
  }
];
