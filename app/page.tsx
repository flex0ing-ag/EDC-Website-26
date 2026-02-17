'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Menu,
  X,
  Zap,
  Users,
  Trophy,
  Lightbulb,
  Rocket,
  Target,
  Briefcase,
  Linkedin,
  Instagram,
  Twitter,
  Youtube,
  ChevronRight,
  Mail,
  MapPin,
} from 'lucide-react'

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-background text-foreground dark">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-background/80 backdrop-blur-md border-b border-border'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-sm sm:text-base">EDC IIEST</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: 'About', id: 'about' },
              { label: 'Impact', id: 'impact' },
              { label: 'Events', id: 'events' },
              { label: 'Team', id: 'team' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm text-foreground/70 hover:text-primary transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA Button and Mobile Menu */}
          <div className="flex items-center gap-4">
            <Button
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90 hidden sm:flex"
            >
              Join EDC
            </Button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-md border-b border-border">
            <div className="px-4 py-4 space-y-3">
              {[
                { label: 'About', id: 'about' },
                { label: 'Impact', id: 'impact' },
                { label: 'Events', id: 'events' },
                { label: 'Team', id: 'team' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left py-2 text-foreground/70 hover:text-primary transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mt-2">
                Join EDC
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen pt-16 relative overflow-hidden flex items-center">
        {/* Animated Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm text-primary">
                Welcome to Innovation Hub
              </div>
              <h1 className="text-5xl sm:text-7xl font-bold text-balance leading-tight">
                Entrepreneurship Development Cell
              </h1>
              <h2 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                IIEST Shibpur
              </h2>
            </div>

            <p className="text-xl text-foreground/70 max-w-2xl mx-auto text-balance">
              Fostering innovation, startups, and entrepreneurial culture at IIEST
              Shibpur. Transform ideas into impact through mentorship, events, and
              community.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 group"
              >
                Join EDC
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/30 hover:bg-primary/10"
                onClick={() => scrollToSection('events')}
              >
                Explore Events
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-bold mb-4">What is EDC?</h2>
                <p className="text-foreground/70 leading-relaxed text-lg">
                  The Entrepreneurship Development Cell is a student-led initiative
                  dedicated to fostering an entrepreneurial mindset and building a
                  thriving startup ecosystem at IIEST Shibpur. We bridge the gap
                  between ideas and execution through mentorship, workshops, and
                  industry connections.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: Target,
                    title: 'Our Mission',
                    desc: 'Empower students to identify problems and create innovative solutions that drive societal impact.',
                  },
                  {
                    icon: Rocket,
                    title: 'Our Vision',
                    desc: 'Build a thriving startup ecosystem where innovation thrives and entrepreneurial dreams become reality.',
                  },
                  {
                    icon: Users,
                    title: 'Our Community',
                    desc: 'Connect founders, mentors, investors, and learners to create lasting entrepreneurial impact.',
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-1">{item.title}</h3>
                      <p className="text-foreground/60 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Illustration */}
            <div className="relative h-full min-h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Lightbulb className="w-16 h-16 text-primary" />
                  </div>
                  <p className="text-foreground/50">Innovation at Every Step</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Metrics Section */}
      <section id="impact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Impact</h2>
            <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
              Join thousands of students and entrepreneurs transforming ideas into
              reality.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { label: 'Events Organized', value: '50+', icon: Zap },
              { label: 'Student Participants', value: '5000+', icon: Users },
              { label: 'Startups Supported', value: '100+', icon: Rocket },
              { label: 'Industry Mentors', value: '30+', icon: Briefcase },
              { label: 'Annual Flagship Events', value: '10+', icon: Trophy },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="group relative bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative space-y-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">
                      {stat.value}
                    </div>
                    <p className="text-foreground/60 text-sm mt-2">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Flagship Events</h2>
            <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
              Experience transformative events designed to fuel entrepreneurial
              growth and innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'E-Summit',
                desc: 'Annual flagship event bringing together founders, investors, and industry leaders.',
                icon: '🚀',
              },
              {
                title: 'Startup Expo',
                desc: 'Showcase emerging startups and connect with potential investors and partners.',
                icon: '📊',
              },
              {
                title: 'Hackathon',
                desc: 'Innovation challenge where ideas come to life in 48 hours of coding and creativity.',
                icon: '⚡',
              },
              {
                title: 'Business Plan Competition',
                desc: 'Pitch your startup idea and win mentorship and funding opportunities.',
                icon: '💼',
              },
              {
                title: 'Speaker Series',
                desc: 'Learn from successful entrepreneurs and industry veterans about their journey.',
                icon: '🎤',
              },
              {
                title: 'Investor Connect',
                desc: 'Direct networking opportunity with VCs, angel investors, and fund managers.',
                icon: '💰',
              },
            ].map((event, idx) => (
              <Card
                key={idx}
                className="group relative bg-background border border-border hover:border-primary/50 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="p-6 space-y-4">
                  <div className="text-4xl">{event.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                    <p className="text-foreground/60 text-sm">{event.desc}</p>
                  </div>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-primary hover:text-primary hover:bg-primary/10 group/btn"
                  >
                    Learn More
                    <ChevronRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/10">
              View All Events
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Core Team</h2>
            <p className="text-foreground/70 text-lg">
              Meet the passionate leaders driving EDC IIEST Shibpur forward.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Rahul Singh', role: 'President', img: '👨‍💼' },
              { name: 'Priya Sharma', role: 'Vice President', img: '👩‍💼' },
              { name: 'Arjun Patel', role: 'Technical Head', img: '👨‍💻' },
              { name: 'Isha Verma', role: 'PR & Marketing Head', img: '👩‍🎤' },
              { name: 'Ravi Kumar', role: 'Design Head', img: '🎨' },
              { name: 'Neha Gupta', role: 'Operations Head', img: '📋' },
            ].map((member, idx) => (
              <div
                key={idx}
                className="group bg-card border border-border rounded-xl p-6 text-center hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center text-5xl mx-auto mb-4 group-hover:shadow-lg group-hover:shadow-primary/30 transition-shadow">
                  {member.img}
                </div>
                <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                <p className="text-foreground/60 text-sm mb-4">{member.role}</p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-primary hover:bg-primary/10"
                >
                  <Linkedin className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Speakers Section */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Past Speakers</h2>
            <p className="text-foreground/70 text-lg">
              Learn from industry leaders and successful entrepreneurs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Sarah Chen', role: 'Founder, TechVenture', company: '🚀' },
              { name: 'Aditya Kapoor', role: 'VC Partner, InnovateFund', company: '💼' },
              { name: 'Meera Desai', role: 'CEO, ScaleUp Labs', company: '📈' },
              { name: 'Vikram Gupta', role: 'IIT Alumnus, Serial Entrepreneur', company: '⭐' },
            ].map((speaker, idx) => (
              <Card
                key={idx}
                className="bg-background border border-border hover:border-primary/50 overflow-hidden transition-all duration-300"
              >
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-6xl">
                  {speaker.company}
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg">{speaker.name}</h3>
                  <p className="text-foreground/60 text-sm mt-2">{speaker.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold">EDC IIEST</span>
              </div>
              <p className="text-foreground/60 text-sm">
                Fostering innovation and entrepreneurship at IIEST Shibpur.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                {['About', 'Events', 'Team', 'Contact'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-foreground/60 hover:text-primary transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/60">edc@iiests.ac.in</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground/60">
                    IIEST Shibpur, Howrah, West Bengal
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-3">
                {[
                  { icon: Linkedin, label: 'LinkedIn' },
                  { icon: Instagram, label: 'Instagram' },
                  { icon: Twitter, label: 'Twitter' },
                  { icon: Youtube, label: 'YouTube' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#"
                    className="w-10 h-10 bg-primary/10 hover:bg-primary/20 rounded-lg flex items-center justify-center text-primary transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-border my-8" />

          {/* Copyright */}
          <div className="text-center text-foreground/60 text-sm">
            <p>
              © 2026 Entrepreneurship Development Cell, IIEST Shibpur. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
