import { Megaphone, TrendingUp, PenTool, Search } from "lucide-react";
import { FaInstagram, FaYoutube, FaLinkedin, FaTwitter } from "react-icons/fa";

import Airbnb from "@/assets/companies/airbnb.svg";
import Coinbase from "@/assets/companies/coinbase.png";
import Google from "@/assets/companies/google.svg";
import Microsoft from "@/assets/companies/microsoft.png";
import Rakuten from "@/assets/companies/rakuten.png";
import Zoom from "@/assets/companies/zoom.png";

import GeminiClone from "@/assets/projects/gemini_clone.webp";
import MacOSPortfolio from "@/assets/projects/macos_portfolio.webp";
import QuickCall from "@/assets/projects/quick_call.webp";

import Anita from "@/assets/team/anita.jpg";
import Apoorva from "@/assets/team/apoorva.jpg";
import Bella from "@/assets/team/bella.jpg";
import David from "@/assets/team/david.jpg";
import Elena from "@/assets/team/elena.jpg";
import Marcus from "@/assets/team/marcus.jpg";
import Priya from "@/assets/team/priya.jpg";
import Sarah from "@/assets/team/sarah.jpg";

export const navLinks = [
  {
    id: 1,
    title: "Home",
    target: "#",
  },
  {
    id: 2,
    title: "Services",
    target: "#services",
  },
  {
    id: 3,
    title: "Our Work",
    target: "#work",
  },
  {
    id: 4,
    title: "Testimonial",
    target: "#testimonial",
  },
];

export const companies = [
  { id: 1, title: "Airbnb", img: Airbnb },
  { id: 2, title: "Coinbase", img: Coinbase },
  { id: 3, title: "Google", img: Google },
  { id: 4, title: "Microsoft", img: Microsoft },
  { id: 5, title: "Rakuten", img: Rakuten },
  { id: 6, title: "Zoom", img: Zoom },
];

export const services = [
  {
    id: 1,
    title: "Advertising",
    icon: Megaphone,
    description:
      "Maximize ROI with data-driven paid campaigns. We create targeted strategies to capture your audience and drive measurable conversions.",
  },
  {
    id: 2,
    title: "Content Marketing",
    icon: TrendingUp,
    description:
      "Build lasting relationships with your audience. We develop strategies that align with your brand voice and guide the buyer's journey.",
  },
  {
    id: 3,
    title: "Content Writing",
    icon: PenTool,
    description:
      "Engage readers with compelling, high-quality copy. Our expert writers craft narratives that elevate your brand and resonate with your market.",
  },
  {
    id: 4,
    title: "SEO Optimization",
    icon: Search,
    description:
      "Dominate search engine rankings for sustainable traffic. Our technical SEO strategies ensure your business is discovered by the right people.",
  },
];

export const projects = [
  {
    id: 1,
    title: "Quick-call",
    description:
      "A seamless, real-time one-on-one video calling application engineered using React and the ZegoCloud API.",
    img: QuickCall,
    link: "https://quick-call-zegocloud.vercel.app/",
  },
  {
    id: 2,
    title: "Portfolio",
    description:
      "An interactive, MacOS-themed developer portfolio built with React.js and GSAP to deliver smooth, desktop-like animations.",
    img: MacOSPortfolio,
    link: "https://macos-portfolio-website.vercel.app/",
  },
  {
    id: 3,
    title: "Gemini Clone",
    description:
      "A full-stack artificial intelligence chat interface clone developed utilizing the MERN stack to replicate core conversational functionalities.",
    img: GeminiClone,
    link: "https://geminiclone-theta.vercel.app/",
  },
];

export const team = [
  {
    id: 1,
    name: "Apoorva",
    designation: "Founder & Lead Developer",
    img: Apoorva,
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    designation: "Digital Marketing Director",
    img: Sarah,
  },
  {
    id: 3,
    name: "Marcus Chen",
    designation: "SEO Specialist",
    img: Marcus,
  },
  {
    id: 4,
    name: "Elena Rodriguez",
    designation: "UI/UX Designer",
    img: Elena,
  },
  {
    id: 5,
    name: "David Kim",
    designation: "Content Strategist",
    img: David,
  },
  {
    id: 6,
    name: "Priya Patel",
    designation: "Social Media Manager",
    img: Priya,
  },
  {
    id: 7,
    name: "Bella Wilson",
    designation: "Performance Analyst",
    img: Bella,
  },
  {
    id: 8,
    name: "Anita Desai",
    designation: "Frontend Developer",
    img: Anita,
  },
];

export const socialIcons = [
  {
    id: 1,
    title: "Instagram",
    icon: FaInstagram,
    link: "https://www.instagram.com/codingtigertech/",
  },
  {
    id: 2,
    title: "Youtube",
    icon: FaYoutube,
    link: "https://www.youtube.com/@codingtigertech",
  },
  {
    id: 3,
    title: "LinkedIn",
    icon: FaLinkedin,
    link: "https://www.linkedin.com/in/codingtigertech/",
  },
  {
    id: 4,
    title: "Twitter",
    icon: FaTwitter,
    link: "https://x.com/codingtigertech",
  },
];

export const content = {
  main: {
    heading: {
      start: "Turning imagination into",
      highlight: "digital",
      end: "impact.",
    },
    para: "Creating meaningful connections and turning big ideas into interactive digital experiences.",
  },

  testimonial: {
    heading: "Trusted by Leading Companies",
  },

  services: {
    title: "How can we help?",
    para: "From strategy to execution, we craft digital solutions that move your business forward.",
  },

  projects: {
    heading: "Our latest work",
    para: "Browse our portfolio of innovative digital projects that showcase creativity, performance, and results.",
  },

  team: {
    heading: "Meet the team",
    para: "A passionate team of digital experts dedicated to your brand’s success.",
  },

  contact: {
    heading: "Reach out to us",
    para: "Ready to grow your brand? Let’s connect and build something exceptional together.",
  },

  footer: {
    para: "We turn ideas into scalable digital products through strategy, design, and development. Focused on results, not just delivery.",
  },

  newsletter: {
    heading: "Subscribe to our newsletter",
    para: "The latest news, articles, and resources, sent to your inbox weekly.",
  },

  copyright: "Copyright 2026 © codex  -  All Right Reserved.",
};
