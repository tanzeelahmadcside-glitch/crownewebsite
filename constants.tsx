
import React from 'react';
import { 
  Database, 
  Headset, 
  PenTool, 
  PhoneCall, 
  ShoppingCart, 
  Mail, 
  Settings,
  Calendar,
  Activity,
  Layers,
  Cpu,
  Shield,
  Search,
  Command,
  Maximize,
  Wind
} from 'lucide-react';
import { ServiceItem, Testimonial } from './types';

export const LOGO_URL = "https://h2t3s41br5.ufs.sh/f/tRwylxVK0I5PJGngjKMve3yQ8qzNkJc5lgF4a6hEiOCf9tHV";

export const SERVICES: ServiceItem[] = [
  {
    id: 'ID-01',
    title: 'AI APPOINTMENT SETTING',
    description: 'Calendar management and lead qualification.',
    details: ['Sync: Active', 'Protocol: 01', 'Input: Zero'],
    icon: 'Calendar'
  },
  {
    id: 'ID-02',
    title: 'CRM AUTOMATION',
    description: 'Data processing and CRM synchronization.',
    details: ['Status: Verified', 'Latency: < 1ms', 'Integrity: High'],
    icon: 'Database'
  },
  {
    id: 'ID-03',
    title: 'CUSTOMER SUPPORT AI',
    description: 'Response automation for inquiries.',
    details: ['Availability: 24/7', 'Handoff: Enabled', 'Language: NLP'],
    icon: 'Headset'
  },
  {
    id: 'ID-04',
    title: 'AI CONTENT CREATION',
    description: 'Asset production based on parameters.',
    details: ['Voice: Synced', 'Output: Scaled', 'Format: Standard'],
    icon: 'PenTool'
  },
  {
    id: 'ID-05',
    title: 'AI PHONE LINES',
    description: 'Voice interface for routing and messaging.',
    details: ['Analysis: Active', 'Route: Local', 'Drop: 0%'],
    icon: 'PhoneCall'
  },
  {
    id: 'ID-06',
    title: 'AI E-COMMERCE SOLUTIONS',
    description: 'Inventory and price optimization.',
    details: ['Market: Live', 'Adjustment: Local', 'Forecast: Verified'],
    icon: 'ShoppingCart'
  },
  {
    id: 'ID-07',
    title: 'AI COLD OUTREACH',
    description: 'Acquisition sequences with verification.',
    details: ['Auth: Verified', 'Sequence: Active', 'Track: 1:1'],
    icon: 'Mail'
  },
  {
    id: 'ID-08',
    title: 'CUSTOM AI SOLUTIONS',
    description: 'Bespoke technology architecture.',
    details: ['Security: High', 'API: Active', 'Delivery: Direct'],
    icon: 'Settings'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'REF-01',
    author: 'Sarah Jenkins',
    role: 'Managing Director',
    company: 'Mayfair LP',
    content: "Working with Crowne transformed our operational efficiency. Their team didn't just provide tools; they delivered a cohesive strategy that has allowed us to scale without the usual growing pains. The results were immediate and measurable.",
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop'
  },
  {
    id: 'REF-02',
    author: 'David Chen',
    role: 'Principal',
    company: 'Skyline Group',
    content: "The precision and technical expertise the team brought to our automation was unmatched. They have a rare ability to simplify complex workflows, making high-level technology accessible for our daily operations. It's been a game changer.",
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop'
  },
  {
    id: 'REF-03',
    author: 'Amara Okafor',
    role: 'Operations Head',
    company: 'Luxe Global',
    content: "We needed a custom solution for our global supply chain, and Crowne delivered beyond our expectations. Their systems are robust, reliable, and have completely changed how we handle international inquiries.",
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&h=150&fit=crop'
  }
];

export const ICON_MAP: Record<string, React.ReactNode> = {
  Database: <Database className="w-5 h-5" />,
  Headset: <Headset className="w-5 h-5" />,
  PenTool: <PenTool className="w-5 h-5" />,
  PhoneCall: <PhoneCall className="w-5 h-5" />,
  ShoppingCart: <ShoppingCart className="w-5 h-5" />,
  Mail: <Mail className="w-5 h-5" />,
  Settings: <Settings className="w-5 h-5" />,
  Calendar: <Calendar className="w-5 h-5" />,
  Activity: <Activity className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
  Cpu: <Cpu className="w-5 h-5" />,
  Shield: <Shield className="w-5 h-5" />,
  Search: <Search className="w-5 h-5" />,
  Command: <Command className="w-5 h-5" />,
  Maximize: <Maximize className="w-5 h-5" />,
  Wind: <Wind className="w-5 h-5" />
};
