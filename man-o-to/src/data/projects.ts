export interface ProjectStack {
  frontend?: string[]
  backend?: string[]
  infra?: string[]
}

export interface Project {
  id: string
  title: string
  description: string
  stack: ProjectStack
  date: string // ISO date, used for sorting
  repoUrl?: string
  demoUrl?: string
}

export function flattenStack(stack: ProjectStack): string[] {
  return [...(stack.frontend ?? []), ...(stack.backend ?? []), ...(stack.infra ?? [])]
}

export const projects: Project[] = [
  {
    id: 'truffle-mcp',
    title: 'Truffle MCP',
    description:
      "Model Context Protocol server exposing Truffle's finance data as agent tools across 13 domains — accounts, cash flow, paper trading via Alpaca, portfolio analytics, tax-lot computation, and report generation.",
    stack: {
      backend: ['Python', 'MCP', 'Alpaca API', 'pytest'],
    },
    date: '2026-08-02',
  },
  {
    id: 'truffle',
    title: 'Truffle',
    description:
      'Personal finance dashboard built with one other contributor, who made the drag-and-drop widget grid. My part: a Claude-powered insight agent whose proposed actions always need user approval, AI chat, Plaid bank and Alpaca brokerage integrations, Google sign-in, and encryption of tokens at rest.',
    stack: {
      frontend: ['React', 'Next.js'],
      backend: ['Prisma', 'NextAuth', 'Anthropic SDK'],
      infra: ['PostgreSQL'],
    },
    date: '2026-05-01',
  },
  {
    id: 'swipebox',
    title: 'Swipebox',
    description:
      'Pinterest-inspired content discovery app with board organization, saved-item collections, and a trending feed, backed by Firebase authentication.',
    stack: {
      frontend: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
      backend: ['Firebase Auth'],
    },
    date: '2025-03-01',
  },
  {
    id: 'morphe',
    title: 'Morphe',
    description:
      "Customized fork of Gestalt, Pinterest's open-source React design system, for Swipebox — new color tokens, a new default theme, and 15 redrawn icon pairs, while tracking upstream Gestalt releases; published on npm as @swipebox/morphe, @swipebox/morphe-charts, and @swipebox/morphe-datepicker.",
    stack: {
      frontend: ['React', 'TypeScript', 'Gestalt (Pinterest)', 'CSS'],
      infra: ['npm'],
    },
    date: '2026-01-20',
    repoUrl: 'https://github.com/man-o-to/morphe',
  },
  {
    id: 'pitchpal',
    title: 'PitchPAL',
    description:
      'Web app for voice-to-voice AI interactions to improve cold calling and objection handling skills.',
    stack: {
      frontend: ['React', 'Next.js'],
      backend: ['OpenAI', 'RickyVAD'],
      infra: ['Convex'],
    },
    date: '2025-11-01',
    repoUrl: 'https://github.com/man-o-to/PitchPAL',
  },
  {
    id: 'gpt-dev',
    title: 'GPT-DEV',
    description:
      'Reconstructed a character-level language model inspired by "Attention Is All You Need" and OpenAI\'s GPT-2/GPT-3.',
    stack: {
      backend: ['Python', 'PyTorch', 'LLMs', 'GPTs', 'N-gram models'],
    },
    date: '2024-03-01',
    repoUrl: 'https://github.com/man-o-to/GPT-DEV',
  },
]
