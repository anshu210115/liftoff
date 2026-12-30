import { blogImages } from '../assets'

// Every post on the original site shares the same article body.
const body = [
  [
    { type: 'h2', text: 'Introduction' },
    {
      type: 'p',
      text: 'Artificial intelligence is becoming one of the most important foundations of modern business operations. While many organizations rely on traditional processes, AI-powered solutions take a smarter approach by automating workflows, analyzing data, and improving productivity. This technology helps businesses make better decisions, reduce manual effort, and achieve sustainable growth.',
    },
  ],
  [
    { type: 'h2', text: 'What Is AI-Powered Business Automation?' },
    {
      type: 'p',
      text: 'AI-powered business automation uses intelligent technologies to streamline repetitive tasks and improve operational efficiency. Instead of relying solely on manual processes, it analyzes data, identifies patterns, and supports teams in making faster and smarter business decisions.',
    },
  ],
  [
    { type: 'h2', text: 'Examples include:' },
    {
      type: 'ul',
      items: [
        'Automated customer support systems',
        'AI-powered data analysis',
        'Intelligent workflow optimization',
        'Predictive business insights',
        'Smart task management solutions',
        'Automated content generation',
      ],
    },
    { type: 'p', text: '' },
    {
      type: 'p',
      text: 'These solutions work together to create a more efficient business environment that adapts to changing organizational needs.',
    },
  ],
  [
    { type: 'h2', text: 'Conclusion' },
    {
      type: 'p',
      text: 'AI-powered business automation provides a smarter approach to improving productivity and optimizing operations. By leveraging intelligent tools and data-driven insights, businesses can reduce inefficiencies, enhance decision-making, and stay competitive. Organizations that embrace AI technology are better positioned to manage challenges, streamline workflows, and achieve long-term growth.',
    },
  ],
]

const summary =
  'AI-powered automation uses intelligent technology, smart workflows, and data-driven insights to improve productivity, streamline operations, and drive business growth.'

const post = (slug, title, category, date, image) => ({ slug, title, category, date, image, summary, body })

export const blogs = [
  post('how-ai-is-transforming-modern-workflows-pryr1', 'How AI is transforming modern workflows', 'AI & automation', 'December 6, 2026', blogImages.workflows),
  post('building-better-products-with-smarter-planning', 'Building better products with smarter planning', 'Product strategy', 'December 5, 2026', blogImages.planning),
  post('the-future-of-ai-powered-business', 'The future of AI-powered business', 'Artificial intelligence', 'December 4, 2026', blogImages.future),
  post('essential-tools-for-modern-software-teams', 'Essential tools for modern software teams', 'Development', 'December 3, 2026', blogImages.tools),
  post('turning-data-into-smarter-decisions', 'Turning data into smarter decisions', 'Analytics', 'December 2, 2026', blogImages.data),
  post('automate-repetitive-tasks-and-save-time', 'Automate repetitive tasks and save time', 'Workflow automation', 'December 1, 2026', blogImages.automate),
]
