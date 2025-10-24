import React from 'react';
import { Globe, ChevronDown } from 'lucide-react';

const Footer = () => {
  const footerLinks = [
    {
      title: 'Questions? Contact us.',
      links: []
    },
    {
      title: '',
      links: [
        'FAQ',
        'Investor Relations',
        'Ways to Watch',
        'Corporate Information',
        'Legal Notices'
      ]
    },
    {
      title: '',
      links: [
        'Help Centre',
        'Jobs',
        'Terms of Use',
        'Contact Us',
        'Only on Netflix'
      ]
    },
    {
      title: '',
      links: [
        'Account',
        'Redeem gift cards',
        'Privacy',
        'Speed Test',
        'Advert choices'
      ]
    },
    {
      title: '',
      links: [
        'Media Centre',
        'Buy gift cards',
        'Cookie Preferences',
        'Legal Guarantee'
      ]
    }
  ];

  return (
    <footer className="bg-black py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <p className="text-gray-400 underline cursor-pointer hover:text-white transition-colors">
            Questions? Contact us.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="space-y-3">
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">FAQ</a>
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Investor Relations</a>
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Ways to Watch</a>
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Corporate Information</a>
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Legal Notices</a>
          </div>
          
          <div className="space-y-3">
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Help Centre</a>
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Jobs</a>
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Contact Us</a>
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Only on Netflix</a>
          </div>
          
          <div className="space-y-3">
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Account</a>
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Redeem gift cards</a>
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Privacy</a>
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Speed Test</a>
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Advert choices</a>
          </div>
          
          <div className="space-y-3">
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Media Centre</a>
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Buy gift cards</a>
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Cookie Preferences</a>
            <a href="#" className="block text-gray-400 text-sm underline hover:text-white transition-colors">Legal Guarantee</a>
          </div>
        </div>
        
        <div className="mb-8">
          <div className="relative inline-block">
            <select className="bg-black border border-gray-500 rounded px-3 py-2 pr-8 text-white text-sm appearance-none focus:outline-none focus:border-white">
              <option value="en">English</option>
              <option value="sv">Svenska</option>
            </select>
            <Globe className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white pointer-events-none" />
            <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white pointer-events-none" />
          </div>
        </div>
        
        <div className="space-y-2 text-gray-400 text-sm">
          <p>Netflix Sweden</p>
          <p>
            This page is protected by Google reCAPTCHA to ensure you're not a bot.{' '}
            <span className="text-blue-500 underline cursor-pointer hover:text-blue-400 transition-colors">
              Learn more.
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;