const starter = [
  'Basic AI automation tools',
  '5 active workflows',
  'Essential analytics dashboard',
  'Email support',
  'Basic integration access',
]
const pro = [
  'Advanced AI automation suite',
  'Unlimited workflow automation',
  'Advanced business analytics',
  '24/7 priority customer support',
  'Premium integration access',
  'Advanced performance eeporting',
]
const enterprise = [
  'Custom AI automation solutions',
  'Unlimited workflow access',
  'Dedicated account manager',
  'Enterprise-level integrations',
  'Custom analytics & eeporting',
]

const plans = (starterPrice, proPrice) => [
  { name: 'Starter', price: starterPrice, period: '/ Annualy', note: 'No credit card required', features: starter },
  { name: 'Standard / Pro', price: proPrice, period: '/ Annualy', note: 'No credit card required', features: pro },
  { name: 'Enterprice', price: 'Custom', note: 'Contact for pricing', features: enterprise },
]

export const billing = [
  { label: 'Annual (20% Off)', plans: plans('$19 USD', '$49 USD') },
  { label: 'Monthly', plans: plans('$29 USD', '$99 USD') },
]
