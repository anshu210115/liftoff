import { videos } from '../assets'

// `reverse` rows put the card first on desktop, matching `.feature-wrap._02`.
export const features = [
  {
    title: 'AI Workflow Automation for Modern SaaS Teams',
    summary: 'Automate repetitive tasks, manage operations and save hours every week with intelligent workflow tools.',
    items: ['Al workflow automation platform', 'Drive performance with smart automation', 'Run faster with automated precision'],
    video: videos.motion4,
  },
  {
    title: 'Real-Time Analytics for Faster Business Decisions',
    summary: 'Track growth, monitor performance and make smarter decisions using advanced real-time insights.',
    items: [
      'Smart analytics built for faster decisions',
      'Powerful real-time insights for modern teams',
      'Advanced analytics for high-growth businesses',
    ],
    video: videos.motion5,
    reverse: true,
  },
  {
    title: 'Connect Your Favorite Tools Without Complexity',
    summary: 'Connect with your favourite tools and services using flexible integrations and APls.',
    items: [
      'Simplify your workflow with powerful integrations',
      'Manage your entire business from one platform',
      'Automate daily operations with intelligent tools',
    ],
    video: videos.motion3,
  },
]

export const extraFeatures = [
  {
    title: 'Advanced Protection For Every Business Transaction',
    summary: 'Enterprise-grade security and encrypted infrastructure to keep your data protected at all times.',
    items: [
      'Enterprise-grade encryption secures every transaction.',
      'Control access with secure role-based team permissions.',
      'Real-time monitoring blocks threats before risks emerge.',
    ],
    video: videos.motion1,
    reverse: true,
  },
  {
    title: 'Optimized systems deliver exceptional speed always',
    summary: 'Optimized architecture and modern infrastructure ensure a fast and responsive experience.',
    items: [
      'Process financial data and transactions in real time.',
      'Optimized infrastructure ensures fast and reliable operations.',
      'Access live insights without delays or manual refreshes.',
    ],
    video: videos.motion2,
  },
]
