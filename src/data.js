import { Globe, Palette, Megaphone, Lightbulb, BrainCircuit, AppWindow, Users, Code2, Smartphone, ShoppingCart, Search, Boxes, Bot } from 'lucide-react';

export const company = {
  name: 'Flexible Web Development Services', founder: 'Shama Kumar', owner: 'Shama Kumar', designation: 'Founder & Owner',
  phones: ['6294986245', '9907593851'], email: 'shamapadasdgemar@gmail.com',
  website: 'http://www.flexiblewebdevelopment.com',
  linkedin: 'https://www.linkedin.com/in/flexible-web-development-services-1a2b133b4',
  taglines: ['Empowering Businesses Through Innovative Digital Solutions', 'Modern Websites That Help Your Business Grow', 'Intelligent AI Solutions for Smarter Work', 'Custom Software Built Around Your Needs', 'CRM Systems That Keep Customers Organised', 'E-commerce, SEO and Apps That Help You Grow'],
};

export const PROFILE_PDF = `${import.meta.env.BASE_URL}Flexible-Web-Development-Services-Company-Profile.pdf`;

const s = (slug, title, icon, text, points) => ({ slug, title, icon, text, points });
export const services = [
  s('website-development', 'Website Development', Globe, 'Fast, secure and responsive websites built around your business goals.', ['Corporate websites', 'Responsive front-end', 'CMS and integrations', 'Performance optimisation']),
  s('web-design', 'Web Design', Palette, 'Clear, modern interface design that reflects your brand on every screen.', ['UI and UX design', 'Wireframes and prototypes', 'Brand-aligned visuals', 'Accessible layouts']),
  s('digital-services', 'Digital Services', Megaphone, 'Practical services that strengthen and maintain your online presence.', ['Online presence setup', 'Content updates', 'Search-friendly structure', 'Website maintenance']),
  s('it-consultancy', 'IT Consultancy', Lightbulb, 'Expert guidance to plan, review and improve your technology before you invest.', ['Requirement planning', 'Website and system review', 'Technology selection', 'Digital roadmap advice']),
  s('ai-services', 'AI Services', BrainCircuit, 'Intelligent solutions that reduce manual effort and support better decisions.', ['AI Integration', 'Intelligent Digital Solutions', 'AI-powered Business Applications', 'Workflow Automation']),
  s('application-development', 'Application Development', AppWindow, 'Reliable applications designed to fit the way your business works.', ['Custom Applications', 'Web Applications', 'Business Applications', 'Mobile App Development']),
  s('crm-development', 'CRM Development', Users, 'CRM systems that organise customers, leads and sales in one place.', ['Customer Management Solutions', 'Lead Management', 'Sales Management', 'Business Process Automation']),
  s('custom-software', 'Custom Software Development', Code2, 'Software tailored to requirements that ready-made tools cannot meet.', ['Requirement analysis', 'Tailored modules', 'System integration', 'Support and enhancement']),
  s('mobile-app-development', 'Mobile App Development', Smartphone, 'User-friendly Android and iOS apps for your customers and teams.', ['Android apps', 'iOS apps', 'Cross-platform builds', 'API integration']),
  s('ecommerce-website', 'E-commerce Website', ShoppingCart, 'Online stores that make it easy for customers to browse, order and pay.', ['Product catalogue', 'Cart and checkout', 'Payment gateway integration', 'Order management']),
  s('seo-services', 'SEO Services', Search, 'Improve how your website appears in search results and reach the right visitors.', ['Site structure and page titles', 'Keyword research', 'On-page optimisation', 'Speed and mobile improvements']),
  s('erp-development', 'ERP Development', Boxes, 'ERP solutions that connect your business operations in one system.', ['Inventory and purchase', 'Sales and billing', 'Reports and dashboards', 'Role-based access']),
  s('ai-tools', 'AI Tools Development', Bot, 'Custom AI tools that automate routine tasks and help your team work faster.', ['Chatbots and assistants', 'Document and data processing', 'Workflow automation', 'AI API integration']),
];

// Figures below are supplied by the company owner. Keep only what is true.
export const stats = { projects: 100 };
