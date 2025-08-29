import React, { useState } from 'react';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Link, useNavigate } from 'react-router-dom';
import {
  Facebook,
  Twitter,
  Linkedin,
  Mail,
  Phone,
  Smartphone,
  Contact
} from 'lucide-react';
import Buttombar from './Buttombar';

// Reusable ContactItem component
const ContactItem = ({ icon: Icon, text, link, onClick }) => (
  <li className="flex items-center gap-2 hover:text-blue-400 transition-colors">
    <Icon size={16} className="text-blue-400" />
    {link ? (
      <a href={link} target="_blank" rel="noopener noreferrer" className="hover:underline">
        {text}
      </a>
    ) : (
      <span className={`cursor-pointer ${onClick ? 'hover:underline' : ''}`} onClick={onClick}>
        {text}
      </span>
    )}
  </li>
);

// Reusable LinkItem component
const LinkItem = ({ to, text, isSpecial = false }) => (
  <li>
    <Link 
      to={to} 
      className={`hover:underline transition-colors ${
        isSpecial 
          ? 'bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-full inline-block' 
          : 'text-gray-300 hover:text-white'
      }`}
    >
      {text}
    </Link>
  </li>
);

const Footer = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    problem: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Problem submitted:", formData);
    alert("Thank you for your response. Our team will connect with you shortly.");
    setFormData({
      name: "",
      email: "",
      subject: "",
      problem: ""
    });
  };

  return (
    <> 
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Logo & Slogan */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              Coddor
            </h2>
            <p className="text-sm text-gray-400">
              Find the code you want at the best price
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Quick Links</h4>
            <ul className="space-y-3">
              <LinkItem to="/aboutus" text="About Us" />
              <LinkItem to="/blog" text="Blog" />
              <LinkItem to="/affiliate" text="Become Affiliate" isSpecial />
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Contact</h4>
            <ul className="space-y-3 text-sm">
              <ContactItem icon={Mail} text="support@coddor.com" />
              <ContactItem icon={Phone} text="+1 800 123 4567" />
              <ContactItem icon={Smartphone} text="+91 6371642750" />
              <ContactItem 
                icon={Contact} 
                text="Send us Your Problem" 
                onClick={() => navigate('/sendyourproblem')}
              />
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-3">
              Subscribe to get updates on new products and offers
            </p>
            <form className="space-y-3">
              <Input 
                type="email" 
                placeholder="Your email" 
                className="bg-gray-800 border-gray-700 text-white focus:ring-blue-500"
              />
              <Button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center">
          <h3 className="text-lg font-semibold mb-2 bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
            Coddor
          </h3>
          <p className="text-sm text-gray-400">
            &copy; {currentYear} Coddor. All rights reserved.
          </p>
        </div>
      </footer>
      <Buttombar />
    </>
  );
};

export default Footer;