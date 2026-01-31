import React from 'react';
import { Twitter, Github, Linkedin, Mail, MapPin, Phone, Globe } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Social media links
  const socialLinks = [
    {
      name: 'Twitter',
      icon: Twitter,
      url: 'https://twitter.com',
      color: 'hover:bg-blue-400/20 hover:text-blue-400'
    },
    {
      name: 'GitHub',
      icon: Github,
      url: 'https://github.com',
      color: 'hover:bg-gray-400/20 hover:text-gray-300'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://linkedin.com',
      color: 'hover:bg-blue-500/20 hover:text-blue-500'
    },
    {
      name: 'Email',
      icon: Mail,
      url: 'mailto:info@techfest2026.com',
      color: 'hover:bg-purple-400/20 hover:text-purple-400'
    }
  ];

  
  const quickLinks = [
    { name: 'About', href: '#about-section' },
    { name: 'Events', href: '#events-section' },
    { name: 'Schedule', href: '#schedule-section' },
    { name: 'Speakers', href: '#speakers-section' },
    { name: 'Sponsors', href: '#sponsors-section' },
    { name: 'FAQ', href: '#faq-section' }
  ];

  
  const contactInfo = [
    {
      icon: MapPin,
      text: 'Tech Innovation Center, Bangalore, India',
      color: 'text-purple-400'
    },
    {
      icon: Mail,
      text: 'info@techfest2026.com',
      color: 'text-pink-400'
    },
    {
      icon: Phone,
      text: '+91 98765 43210',
      color: 'text-cyan-400'
    },
    {
      icon: Globe,
      text: 'www.techfest2026.com',
      color: 'text-blue-400'
    }
  ];

  return (
    <footer className="relative py-16 px-4 ">
      <div className="max-w-6xl mx-auto">
        
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              TECHFEST 2026
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Join us for the most innovative tech event of the year. Connect, learn, 
              and build the future together with the brightest minds in technology.
            </p>
            
            
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a 
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 bg-purple-900/50 rounded-full ${social.color} transition-all duration-300 transform hover:scale-110`}
                    aria-label={social.name}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
          
          
          <div>
            <h4 className="text-xl font-bold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-gray-400 hover:text-purple-400 transition-colors duration-200 flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-purple-400 mr-0 group-hover:mr-2 transition-all duration-200"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          
          <div>
            <h4 className="text-xl font-bold mb-4 text-white">Contact</h4>
            <ul className="space-y-3">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <li key={index} className="flex items-start gap-2 text-gray-400 hover:text-gray-300 transition-colors">
                    <IconComponent className={`w-5 h-5 mt-0.5 ${info.color}`} />
                    <span className="text-sm">{info.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        
        
        <div className="pt-8 border-t border-purple-500/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} TechFest. All rights reserved. Built with ❤️ for innovation.
            </p>
            
            
            <div className="flex gap-6 text-sm">
              <a href="#privacy" className="text-gray-400 hover:text-purple-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-gray-400 hover:text-purple-400 transition-colors">
                Terms of Service
              </a>
              <a href="#cookies" className="text-gray-400 hover:text-purple-400 transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>

        
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Designed & Developed with 
            <span className="text-pink-500 mx-1 animate-pulse">♥</span> 
            by TechFest Team
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;