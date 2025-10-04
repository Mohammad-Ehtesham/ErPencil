import books from "../assets/books.jpeg";
import account from "../assets/account.jpeg";
import ptm from "../assets/ptm.jpeg";

export const MENU_ITEMS_LEFT = [
  { id: 1, label: "Home", path: "/" },
  { id: 2, label: "Features", path: "/features" },
  { id: 3, label: "Services", path: "/services" },
  { id: 4, label: "About", path: "/about" },
  { id: 5, label: "Connect", path: "/contact" },
];

export const MENU_ITEMS_RIGHT = [
  { id: 6, label: "Theme", path: "/theme" },
  { id: 7, label: "Parent Portal", path: "/parent-portal" },
  { id: 8, label: "Sign In", path: "/auth" },
];

export const CARDS_DATA = [
  { img: account, text: "Accounts", color: "#3F0713", path: "/accounts" },
  { img: ptm, text: "Parent Portal", color: "#333333", path: "/parent-portal" },
  { img: books, text: "Documents", color: "#1F1D36", path: "/documents" },
];

export const FOOTER_DATA = {
  contact: [
    { label: "Email", value: "info@yoursite.com" },
    { label: "Phone", value: "+91-8827258409" },
  ],
  socialLinks: [
    { name: "Instagram", url: "#" },
    { name: "Facebook", url: "#" },
    { name: "NGO", url: "#" },
    { name: "Social Accounts", url: "#" },
    { name: "Telegram", url: "#" },
  ],
  bottomText: "Let's Connect",
};

export const CONTACT_FEATURES = [
  {
    id: 1,
    data: "Fast support",
  },
  {
    id: 2,
    data: "Secure data",
  },
  {
    id: 3,
    data: "Built for schools",
  },
];

export const PLANS_DATA = [
  {
    id: "basic",
    name: "Basic",
    price: 0,
    description: "Perfect for individual students and personal learning",
    features: [
      "Up to 5 courses access",
      "Basic progress analytics",
      "Email support with 48h response",
      "1GB cloud storage",
      "Community forum access",
      "Mobile app included",
      "Basic progress tracking",
      "Certificate of completion",
    ],
    limitations: [
      "Advanced analytics dashboard",
      "Priority customer support",
      "Custom domain setup",
      "API access for integration",
      "White-label solution",
      "SIS integration capabilities",
    ],
    popular: false,
    cta: "Get Started Free",
    color: "secondary",
  },
  {
    id: "pro",
    name: "Professional",
    price: 290,
    description: "Ideal for serious learners and advanced students",
    features: [
      "Unlimited courses access",
      "Advanced analytics dashboard",
      "Priority email & chat support",
      "10GB cloud storage",
      "Early feature access program",
      "Custom learning paths creation",
      "Digital progress certificates",
      "Data export capabilities",
      "Advanced reporting tools",
      "Dedicated learning resources",
    ],
    limitations: [
      "White-label branding solution",
      "Dedicated account manager",
      "SIS integration setup",
      "Custom SLA agreements",
    ],
    popular: true,
    cta: "Start 14-Day Trial",
    color: "cta",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 990,
    description: "Complete solution for institutions & organizations",
    features: [
      "All Professional features included",
      "White-label branding solution",
      "Dedicated support manager",
      "SIS integration capabilities",
      "Advanced institutional reporting",
      "Custom onboarding process",
      "SSO integration support",
      "99.9% uptime SLA guarantee",
      "Custom training sessions",
      "Full API access",
      "Unlimited cloud storage",
      "Multi-school management portal",
    ],
    limitations: [],
    popular: false,
    cta: "Contact for Demo",
    color: "primary",
  },
];

export const FEATURES_HIGHLIGHTS = [
  {
    icon: "shield",
    title: "Enterprise Security",
    description:
      "Bank-level encryption, GDPR & FERPA compliance, regular security audits",
  },
  {
    icon: "zap",
    title: "High Performance",
    description:
      "Optimized for seamless experience across all devices and locations",
  },
  {
    icon: "award",
    title: "Award Winning",
    description:
      "Recognized as top educational platform 2024 with 99.9% satisfaction",
  },
  {
    icon: "users",
    title: "Collaborative Learning",
    description:
      "Real-time collaboration tools for enhanced student-teacher interaction",
  },
  {
    icon: "bar-chart",
    title: "Smart Analytics",
    description:
      "AI-powered insights into performance and personalized learning paths",
  },
  {
    icon: "globe",
    title: "Global Access",
    description: "Cloud-based access from anywhere with multi-language support",
  },
];

export const FAQ_DATA = [
  {
    question: "Why yearly billing only?",
    answer:
      "Yearly billing allows us to provide better value with significant savings (over 17% compared to monthly) and ensures uninterrupted learning experience for students throughout the academic year.",
  },
  {
    question: "Can I cancel my yearly subscription?",
    answer:
      "Yes, you can cancel anytime. We offer a 30-day money-back guarantee. After that, cancellations take effect at the end of your billing period with no further charges.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers. Enterprise customers can also use purchase orders.",
  },
  {
    question: "Do you offer educational discounts?",
    answer:
      "Yes, we offer special pricing for educational institutions and bulk student licenses. Contact our sales team for custom educational pricing.",
  },
  {
    question: "Is there a setup fee?",
    answer:
      "No setup fees for Basic and Professional plans. Enterprise plans may include custom setup services depending on requirements.",
  },
  {
    question: "Can I upgrade during my billing period?",
    answer:
      "Yes, you can upgrade anytime. We'll prorate the difference and your new features will be available immediately.",
  },
];

export const SAVINGS_COMPARISON = 17; // 17% savings compared to monthly
export const TRIAL_PERIOD_DAYS = 14;
export const MONEY_BACK_DAYS = 30;
