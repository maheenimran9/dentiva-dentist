/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, Mail, Clock, MapPin, Calendar, ChevronRight, Star, 
  CheckCircle, ArrowRight, Facebook, Twitter, Instagram, 
  Linkedin, Menu, X, Shield, Users, Award, HeartPulse, 
  Stethoscope, Smile, Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'services', 'doctors', 'testimonials', 'blog', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Doctors', href: '#doctors', id: 'doctors' },
    { name: 'Testimonials', href: '#testimonials', id: 'testimonials' },
    { name: 'Blog', href: '#blog', id: 'blog' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-teal-600/20">
            <Activity size={24} />
          </div>
          <span className={`text-2xl font-bold tracking-tight ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
            Dentiva<span className="text-teal-500">.</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium transition-all duration-300 relative py-1 ${
                activeSection === link.id 
                  ? 'text-teal-500' 
                  : isScrolled ? 'text-slate-600 hover:text-teal-500' : 'text-white/90 hover:text-white'
              }`}
            >
              {link.name}
              {activeSection === link.id && (
                <motion.div 
                  layoutId="activeNav"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-teal-500 rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
          <button className="bg-teal-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-teal-700 transition-all shadow-lg shadow-teal-600/20">
            Book Appointment
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-slate-900" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className={isScrolled ? 'text-slate-900' : 'text-white'} /> : <Menu className={isScrolled ? 'text-slate-900' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 md:hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`font-medium transition-colors ${activeSection === link.id ? 'text-teal-600' : 'text-slate-600 hover:text-teal-600'}`}
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-teal-600 text-white px-6 py-3 rounded-xl font-semibold w-full">
                Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
    {/* Background Pattern */}
    <div className="absolute inset-0 z-0">
      <img 
        src="https://picsum.photos/seed/dental-hero/1920/1080?blur=2" 
        alt="Dental Clinic" 
        className="w-full h-full object-cover opacity-20"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent"></div>
      
      {/* Decorative Background Circles */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/20 text-teal-400 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          <Shield size={16} />
          <span>Trusted by 10,000+ Patients</span>
        </div>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
          Crafting Your <span className="text-teal-500 italic">Perfect</span> Smile with Care.
        </h1>
        <p className="text-lg text-slate-300 mb-10 max-w-lg leading-relaxed">
          Experience world-class dental treatments with advanced technology and a team of experts dedicated to your oral health and comfort.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="bg-teal-600 text-white px-8 py-4 rounded-full font-bold hover:bg-teal-700 transition-all shadow-xl shadow-teal-600/30 flex items-center gap-2 group">
            Book Free Consultation
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all">
            View Our Services
          </button>
        </div>

        <div className="mt-12 flex items-center gap-6">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map((i) => (
              <img 
                key={i}
                src={`https://i.pravatar.cc/100?u=${i}`} 
                alt="Patient" 
                className="w-12 h-12 rounded-full border-2 border-slate-900"
                referrerPolicy="no-referrer"
              />
            ))}
          </div>
          <div>
            <div className="flex items-center gap-1 text-yellow-400">
              {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="text-sm text-slate-400 font-medium">4.9/5 from 2k+ reviews</p>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="hidden lg:block relative"
      >
        <div className="relative z-10 rounded-3xl overflow-hidden border-8 border-white/10 shadow-2xl">
          <img 
            src="https://picsum.photos/seed/dentist-working/800/1000" 
            alt="Dentist at work" 
            className="w-full aspect-[4/5] object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        {/* Floating Card */}
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-2xl z-20 flex items-center gap-4 border border-slate-100"
        >
          <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-600">
            <Users size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Expert Team</p>
            <p className="text-lg font-bold text-slate-900">15+ Specialists</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const Stats = () => (
  <section className="py-12 bg-white/80 backdrop-blur-md relative z-30 -mt-16 mx-4 rounded-3xl shadow-xl max-w-7xl lg:mx-auto border border-white/20">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-8">
      {[
        { label: 'Happy Patients', value: '10k+', icon: <Users className="text-teal-600" /> },
        { label: 'Years Experience', value: '15+', icon: <Award className="text-teal-600" /> },
        { label: 'Expert Doctors', value: '25+', icon: <Stethoscope className="text-teal-600" /> },
        { label: 'Success Rate', value: '99%', icon: <HeartPulse className="text-teal-600" /> },
      ].map((stat, idx) => (
        <div key={idx} className="flex flex-col items-center text-center">
          <div className="mb-3 p-3 bg-teal-50 rounded-xl">{stat.icon}</div>
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">{stat.value}</h3>
          <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
        </div>
      ))}
    </div>
  </section>
);

const Services = () => {
  const services = [
    { title: 'General Dentistry', desc: 'Routine checkups, cleanings, and preventative care for all ages.', icon: <Smile size={32} /> },
    { title: 'Cosmetic Surgery', desc: 'Transform your smile with veneers, whitening, and bonding.', icon: <Activity size={32} /> },
    { title: 'Dental Implants', desc: 'Permanent solutions for missing teeth that look and feel natural.', icon: <Shield size={32} /> },
    { title: 'Orthodontics', desc: 'Straighten your teeth with modern braces or clear aligners.', icon: <HeartPulse size={32} /> },
    { title: 'Root Canal', desc: 'Pain-free root canal treatments to save your natural teeth.', icon: <Stethoscope size={32} /> },
    { title: 'Teeth Whitening', desc: 'Professional whitening for a brighter, more confident smile.', icon: <Award size={32} /> },
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-teal-600 font-bold uppercase tracking-widest text-sm">Our Expertise</span>
          <h2 className="text-xl md:text-4xl font-bold text-slate-900 mt-4">Comprehensive Dental Care</h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">We offer a wide range of dental services tailored to meet your unique needs, ensuring the best outcomes for your oral health.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
            >
              <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 mb-6 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-500 leading-relaxed mb-6">{service.desc}</p>
              <a href="#" className="inline-flex items-center gap-2 text-teal-600 font-bold hover:gap-3 transition-all">
                Learn More <ChevronRight size={18} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutTeaser = () => (
  <section id="about" className="py-24 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
      <div className="relative">
        <div className="rounded-3xl overflow-hidden shadow-2xl relative z-10">
          <img 
            src="https://images.unsplash.com/photo-1631248055158-edec7a3c072b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q2xpbmljfGVufDB8fDB8fHww" 
            alt="Our Clinic" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-teal-100 rounded-full -z-0 opacity-50 blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-100 rounded-full -z-0 opacity-50 blur-3xl"></div>
        
        <div className="absolute bottom-8 right-8 bg-white p-6 rounded-2xl shadow-2xl z-20 max-w-[240px] border border-slate-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <CheckCircle size={20} />
            </div>
            <p className="font-bold text-slate-900">Certified Clinic</p>
          </div>
          <p className="text-sm text-slate-500">We follow international standards for safety and hygiene.</p>
        </div>
      </div>

      <div>
        <span className="text-teal-600 font-bold uppercase tracking-widest text-sm">About Dentiva</span>
        <h2 className="text-xl md:text-4xl font-bold text-slate-900 mt-4 mb-6 leading-tight">We Are Committed To Your Better Oral Health.</h2>
        <p className="text-slate-500 mb-8 leading-relaxed text-lg">
          At Dentiva, we believe that a healthy smile is the foundation of confidence. Our clinic combines years of expertise with a compassionate approach to provide the best dental care experience.
        </p>
        
        <div className="space-y-4 mb-10">
          {[
            'State-of-the-art dental technology',
            'Highly experienced team of specialists',
            'Comfortable and relaxing environment',
            'Personalized treatment plans'
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center text-teal-600">
                <CheckCircle size={14} />
              </div>
              <span className="text-slate-700 font-medium">{item}</span>
            </div>
          ))}
        </div>

        <button className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold hover:bg-slate-800 transition-all shadow-xl">
          More About Us
        </button>
      </div>
    </div>
  </section>
);

const WhyChooseUs = () => (
  <section className="py-24 bg-teal-600 text-white relative overflow-hidden">
    <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-xl md:text-4xl font-bold mb-8 leading-tight">Why Patients Trust Dentiva For Their Smiles?</h2>
          <div className="grid sm:grid-cols-2 gap-8">
            {[
              { title: 'Expert Team', desc: 'Our doctors are leaders in their respective fields.' },
              { title: 'Modern Tech', desc: 'We use the latest digital imaging and laser tools.' },
              { title: 'Affordable', desc: 'Quality care that fits your budget with flexible plans.' },
              { title: 'Emergency', desc: '24/7 support for urgent dental needs and pain.' },
            ].map((feature, idx) => (
              <div key={idx}>
                <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  {feature.title}
                </h3>
                <p className="text-teal-100 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-10 rounded-3xl">
          <h3 className="text-2xl font-bold mb-6">Request a Callback</h3>
          <form className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/40" />
            <input type="email" placeholder="Email Address" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/40" />
            <select className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white/40 appearance-none">
              <option className="text-slate-900">Select Service</option>
              <option className="text-slate-900">General Checkup</option>
              <option className="text-slate-900">Cosmetic Surgery</option>
            </select>
            <button className="w-full bg-white text-teal-600 py-4 rounded-xl font-bold hover:bg-teal-50 transition-all shadow-xl">
              Submit Request
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const DoctorSpotlight = () => (
  <section id="doctors" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <span className="text-teal-600 font-bold uppercase tracking-widest text-sm">Our Team</span>
          <h2 className="text-xl md:text-4xl font-bold text-slate-900 mt-4">Meet Our Expert Dentists</h2>
        </div>
        <button className="text-teal-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
          View All Doctors <ArrowRight size={20} />
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { name: 'Dr. Sarah Johnson', role: 'Lead Orthodontist', img: 'https://plus.unsplash.com/premium_photo-1661580574627-9211124e5c3f?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
          { name: 'Dr. Michael Chen', role: 'Implant Specialist', img: 'https://images.unsplash.com/photo-1712215544003-af10130f8eb3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D' },
          { name: 'Dr. Emily White', role: 'Cosmetic Dentist', img: 'https://media.istockphoto.com/id/2222386473/photo/female-doctor-smiling-and-holding-digital-tablet-in-hospital-lobby.webp?a=1&b=1&s=612x612&w=0&k=20&c=AEt8cfM15KywYKGDc6T5TUY18v20OlJ2COYXhtzjiIc=' },
        ].map((doc, idx) => (
          <div key={idx} className="group">
            <div className="relative rounded-3xl overflow-hidden mb-6 aspect-[4/5]">
              <img 
                src={doc.img} 
                alt={doc.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-teal-500 transition-colors"><Facebook size={18} /></a>
                  <a href="#" className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-teal-500 transition-colors"><Twitter size={18} /></a>
                  <a href="#" className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-teal-500 transition-colors"><Linkedin size={18} /></a>
                </div>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">{doc.name}</h3>
            <p className="text-teal-600 font-medium">{doc.role}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const WorkingHours = () => (
  <section id="contact" className="py-24 bg-slate-900 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="text-xl md:text-4xl font-bold mb-8">Working Hours & Emergency Contact</h2>
        <div className="space-y-4">
          {[
            { day: 'Monday - Friday', time: '08:00 AM - 08:00 PM' },
            { day: 'Saturday', time: '09:00 AM - 05:00 PM' },
            { day: 'Sunday', time: 'Closed (Emergency Only)' },
          ].map((item, idx) => (
            <div key={idx} className="flex justify-between items-center py-4 border-b border-white/10">
              <span className="font-medium text-slate-400">{item.day}</span>
              <span className="font-bold text-teal-400">{item.time}</span>
            </div>
          ))}
        </div>
        <div className="mt-12 p-8 bg-teal-600 rounded-3xl flex flex-col sm:flex-row items-center gap-6">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <Phone size={32} />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-teal-100">Emergency Hotline 24/7</p>
            <p className="text-3xl font-bold">+1 (555) 123-4567</p>
          </div>
        </div>
      </div>
      <div className="rounded-3xl overflow-hidden h-[500px] border border-white/10">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937611493!2d-73.98731968459391!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1634567890123!5m2!1sen!2sus" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy"
        ></iframe>
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section id="testimonials" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <span className="text-teal-600 font-bold uppercase tracking-widest text-sm">Patient Stories</span>
        <h2 className="text-xl md:text-4xl font-bold text-slate-900 mt-4">What Our Patients Say</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { name: 'John Doe', text: 'The best dental experience I have ever had. The staff is professional and the results are amazing!', role: 'Business Owner' },
          { name: 'Jane Smith', text: 'I was always afraid of dentists, but Dentiva made me feel so comfortable. Highly recommended!', role: 'Teacher' },
          { name: 'Robert Brown', text: 'Professional service and state-of-the-art facilities. My dental implants look perfectly natural.', role: 'Engineer' },
        ].map((rev, idx) => (
          <div key={idx} className="bg-slate-50 p-10 rounded-3xl border border-slate-100 relative">
            <div className="flex text-yellow-400 mb-6">
              {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={18} fill="currentColor" />)}
            </div>
            <p className="text-slate-600 italic leading-relaxed mb-8">"{rev.text}"</p>
            <div className="flex items-center gap-4">
              <img src={`https://i.pravatar.cc/100?u=${rev.name}`} alt={rev.name} className="w-12 h-12 rounded-full" referrerPolicy="no-referrer" />
              <div>
                <p className="font-bold text-slate-900">{rev.name}</p>
                <p className="text-xs text-slate-500 font-medium">{rev.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Blog = () => (
  <section id="blog" className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <span className="text-teal-600 font-bold uppercase tracking-widest text-sm">Latest News</span>
          <h2 className="text-xl md:text-4xl font-bold text-slate-900 mt-4">Dental Health Tips</h2>
        </div>
        <button className="text-teal-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
          Read All Articles <ArrowRight size={20} />
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { title: 'How to Maintain White Teeth', date: 'March 10, 2024', img: 'https://images.unsplash.com/photo-1658849350652-bbaf9f667922?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fEhvdyUyMHRvJTIwTWFpbnRhaW4lMjBXaGl0ZSUyMFRlZXRofGVufDB8fDB8fHww' },
          { title: 'Benefits of Regular Checkups', date: 'March 05, 2024', img: 'https://media.istockphoto.com/id/1386519191/photo/close-up-happy-young-indian-doctor-making-heart-gesture.webp?a=1&b=1&s=612x612&w=0&k=20&c=pGAjSPtlrALDyXJ5p-Z8rifKR5N5fPUgEWTzkUGik_s=' },
          { title: 'Modern Orthodontics Guide', date: 'February 28, 2024', img: 'https://images.unsplash.com/photo-1667133295352-ef4c83620e8e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fE1vZGVybiUyME9ydGhvZG9udGljcyUyMEd1aWRlfGVufDB8fDB8fHww' },
        ].map((post, idx) => (
          <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
            <div className="aspect-video overflow-hidden">
              <img 
                src={post.img} 
                alt={post.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-8">
              <p className="text-teal-600 text-xs font-bold uppercase mb-3">{post.date}</p>
              <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-teal-600 transition-colors">{post.title}</h3>
              <a href="#" className="inline-flex items-center gap-2 text-slate-900 font-bold text-sm">
                Read More <ChevronRight size={16} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FinalCTA = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-teal-600/20 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-xl md:text-4xl font-bold text-white mb-8 leading-tight">Ready To Transform Your Smile?</h2>
          <p className="text-slate-400 text-lg mb-12">Join thousands of happy patients who trust Dentiva for their dental health. Book your appointment today and take the first step towards a perfect smile.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <button className="bg-teal-600 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-teal-700 transition-all shadow-2xl shadow-teal-600/30">
              Book Appointment Now
            </button>
            <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-slate-50 pt-24 pb-12 border-t border-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white">
              <Activity size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">
              Dentiva<span className="text-teal-500">.</span>
            </span>
          </div>
          <p className="text-slate-500 leading-relaxed mb-8">
            Providing high-quality dental care with a focus on patient comfort and advanced technology. Your smile is our priority.
          </p>
          <div className="flex gap-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:bg-teal-600 hover:text-white hover:border-teal-600 transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold text-slate-900 mb-8">Quick Links</h4>
          <ul className="space-y-4">
            {['About Us', 'Our Services', 'Meet Doctors', 'Latest Blog', 'Contact Us'].map((link) => (
              <li key={link}>
                <a href="#" className="text-slate-500 hover:text-teal-600 transition-colors flex items-center gap-2">
                  <ChevronRight size={14} /> {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold text-slate-900 mb-8">Services</h4>
          <ul className="space-y-4">
            {['General Dentistry', 'Dental Implants', 'Orthodontics', 'Teeth Whitening', 'Cosmetic Surgery'].map((link) => (
              <li key={link}>
                <a href="#" className="text-slate-500 hover:text-teal-600 transition-colors flex items-center gap-2">
                  <ChevronRight size={14} /> {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold text-slate-900 mb-8">Contact Info</h4>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center text-teal-600 shrink-0">
                <MapPin size={20} />
              </div>
              <span className="text-slate-500">123 Dental St, Medical District, New York, NY 10001</span>
            </li>
            <li className="flex gap-4">
              <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center text-teal-600 shrink-0">
                <Phone size={20} />
              </div>
              <span className="text-slate-500">+1 (555) 123-4567</span>
            </li>
            <li className="flex gap-4">
              <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center text-teal-600 shrink-0">
                <Mail size={20} />
              </div>
              <span className="text-slate-500">hello@dentiva.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-500 text-sm">© 2024 Dentiva Dental Clinic. All rights reserved.</p>
        <p className="text-slate-500 text-sm">Designed Developed and deployed by Maheen.</p>
        <div className="flex gap-8">
          <a href="#" className="text-slate-500 text-sm hover:text-teal-600">Privacy Policy</a>
          <a href="#" className="text-slate-500 text-sm hover:text-teal-600">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-teal-100 selection:text-teal-900">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <AboutTeaser />
      <WhyChooseUs />
      <DoctorSpotlight />
      <WorkingHours />
      <Testimonials />
      <Blog />
      <FinalCTA />
      <Footer />
    </div>
  );
}
