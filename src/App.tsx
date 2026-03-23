/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Calendar, 
  Mail, 
  Play, 
  Zap, 
  Bot, 
  Video, 
  Globe, 
  Target, 
  Settings, 
  MessageSquare, 
  Clock, 
  TrendingUp, 
  Star,
  ChevronDown,
  Menu,
  X,
  Phone
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-bg/80 backdrop-blur-lg border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-accent rounded-lg flex items-center justify-center glow-purple">
            <Zap className="w-5 h-5 text-white fill-white" />
          </div>
          <span className="text-xl font-bold tracking-tight font-sora">ScaleFlow</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Υπηρεσίες</a>
          <a href="#how-it-works" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Πώς Λειτουργεί</a>
          <a href="#why-us" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Γιατί Εμάς</a>
          <a href="#contact" className="bg-brand-accent hover:bg-brand-accent/90 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all glow-purple flex items-center gap-2">
            Book a Call <Calendar className="w-4 h-4" />
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-brand-bg border-b border-white/5 p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">Υπηρεσίες</a>
              <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">Πώς Λειτουργεί</a>
              <a href="#why-us" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">Γιατί Εμάς</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="bg-brand-accent text-white px-6 py-3 rounded-xl text-center font-bold">Book a Call</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-40 pb-20 px-6 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-accent/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[10%] right-[-10%] w-[30%] h-[30%] bg-blue-500/10 blur-[100px] rounded-full" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-brand-accent text-xs font-bold mb-6 tracking-wider uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
            </span>
            AI Marketing Revolution
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6 font-sora">
            Απόκτησε Πελάτες Καθημερινά με τη Δύναμη του <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-blue-400">AI</span>
          </h1>
          <p className="text-lg text-white/60 mb-10 max-w-xl leading-relaxed">
            Δημιουργούμε συστήματα που φέρνουν πελάτες, απαντούν αυτόματα και κλείνουν ραντεβού για εσένα — 24/7.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <a href="#contact" className="bg-brand-accent hover:bg-brand-accent/90 text-white px-8 py-4 rounded-full font-bold transition-all glow-purple flex items-center gap-2 group">
              Κλείσε Δωρεάν Κλήση <Calendar className="w-5 h-5" />
            </a>
            <a href="#how-it-works" className="bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-4 rounded-full font-bold transition-all flex items-center gap-2">
              Δες Πώς Λειτουργεί <ChevronDown className="w-5 h-5" />
            </a>
          </div>
          
          <p className="mt-6 text-sm text-white/40 flex items-center gap-2">
            🔥 Περιορισμένες θέσεις για νέους πελάτες αυτόν τον μήνα
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 glass-card rounded-3xl p-8 border-white/20 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <div className="text-xs text-white/40 font-mono">ScaleFlow Dashboard v2.0</div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-brand-accent/20 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-brand-accent" />
                  </div>
                  <div>
                    <div className="text-xs text-white/40">Monthly Leads</div>
                    <div className="text-xl font-bold">+142%</div>
                  </div>
                </div>
                <div className="text-green-400 text-xs font-bold">Growing</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="text-xs text-white/40 mb-1">AI Response Rate</div>
                  <div className="text-xl font-bold">99.8%</div>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="text-xs text-white/40 mb-1">Cost per Lead</div>
                  <div className="text-xl font-bold">-65%</div>
                </div>
              </div>

              <div className="p-4 bg-brand-accent/10 rounded-2xl border border-brand-accent/20">
                <div className="flex items-center gap-3 mb-3">
                  <Bot className="w-5 h-5 text-brand-accent" />
                  <div className="text-sm font-bold">AI Agent Active</div>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '85%' }}
                    transition={{ duration: 2, delay: 1 }}
                    className="h-full bg-brand-accent" 
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-accent/30 blur-[80px] rounded-full -z-10" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/30 blur-[80px] rounded-full -z-10" />
        </motion.div>
      </div>
    </section>
  );
};

const EmailCapture = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Simulate redirect
    setTimeout(() => {
      window.open('https://calendly.com', '_blank');
    }, 2000);
  };

  return (
    <section id="email-capture" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto glass-card rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-accent to-transparent" />
        
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6 font-sora">
                Πάρε δωρεάν AI στρατηγική για την επιχείρησή σου 🎯
              </h2>
              <p className="text-lg text-white/60 mb-10 max-w-2xl mx-auto">
                Συμπλήρωσε τα στοιχεία σου και δες πώς μπορείς να αποκτήσεις περισσότερους πελάτες με AI.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
                <input 
                  type="text" 
                  placeholder="Όνομα" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-brand-accent transition-colors"
                />
                <input 
                  type="email" 
                  placeholder="Email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-brand-accent transition-colors"
                />
                <button type="submit" className="bg-white text-brand-bg hover:bg-white/90 px-8 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 whitespace-nowrap">
                  Λάβε Δωρεάν Πλάνο <Mail className="w-5 h-5" />
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-10"
            >
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-3xl font-bold mb-4">Ευχαριστούμε, {name}!</h3>
              <p className="text-lg text-white/60 mb-8">
                Το πλάνο σου ετοιμάζεται. Σε ανακατευθύνουμε στη σελίδα κρατήσεων...
              </p>
              <div className="flex items-center justify-center gap-2 text-brand-accent font-bold">
                <Clock className="w-5 h-5 animate-spin" /> Παρακαλώ περιμένετε
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Video className="w-8 h-8" />,
      title: "AI Content + Ads 🎥",
      desc: "Δημιουργούμε short-form videos και διαφημίσεις που φέρνουν πελάτες καθημερινά."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "AI Website 🌐",
      desc: "Website που μετατρέπει επισκέπτες σε leads με ενσωματωμένους AI agents."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Lead Qualification 🎯",
      desc: "Μιλάς μόνο με έτοιμους πελάτες."
    },
    {
      icon: <Bot className="w-8 h-8" />,
      title: "AI Receptionist 🤖",
      desc: "Απαντάει, πείθει και κλείνει ραντεβού 24/7."
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Custom AI Agents ⚙️",
      desc: "Λύσεις κομμένες και ραμμένες στην επιχείρησή σου."
    }
  ];

  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-6 font-sora"
          >
            Τι κάνουμε για εσένα
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/60 max-w-2xl mx-auto"
          >
            Συστήματα που φέρνουν πελάτες, κλείνουν ραντεβού και αυξάνουν τα έσοδά σου — αυτόματα.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass-card p-10 rounded-[2rem] group transition-all hover:border-brand-accent/50"
            >
              <div className="w-16 h-16 bg-brand-accent/10 rounded-2xl flex items-center justify-center mb-8 text-brand-accent group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 font-sora">{service.title}</h3>
              <p className="text-white/60 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { icon: "👀", text: "Πελάτης βλέπει διαφήμιση" },
    { icon: "🎥", text: "Βλέπει AI video" },
    { icon: "🌐", text: "Μπαίνει στο website" },
    { icon: "🤖", text: "Μιλάει με AI agent" },
    { icon: "📅", text: "Κλείνει ραντεβού" },
    { icon: "💰", text: "Γίνεται πελάτης" }
  ];

  return (
    <section id="how-it-works" className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 font-sora">Πώς Λειτουργεί</h2>
          <p className="text-xl text-white/60">Η διαδρομή προς την επιτυχία είναι πλέον αυτοματοποιημένη.</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-accent/0 via-brand-accent to-brand-accent/0 hidden md:block" />

          <div className="space-y-12">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex items-center gap-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className="flex-1 hidden md:block" />
                
                <div className="relative z-10 w-16 h-16 bg-brand-bg border-4 border-brand-accent rounded-full flex items-center justify-center text-2xl glow-purple">
                  {step.icon}
                </div>

                <div className="flex-1 glass-card p-6 rounded-2xl">
                  <h4 className="text-xl font-bold font-sora">{step.text}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Γρήγορη Υλοποίηση",
      desc: "Στήνουμε τα πάντα μέσα σε λίγες μέρες"
    },
    {
      icon: <Bot className="w-8 h-8" />,
      title: "Πλήρης Αυτοματοποίηση",
      desc: "Το AI δουλεύει για εσένα 24/7"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Εστίαση σε Αποτελέσματα",
      desc: "Στόχος μας είναι πελάτες, όχι απλά clicks"
    }
  ];

  return (
    <section id="why-us" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-20 text-center font-sora">Γιατί να επιλέξεις εμάς</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-10 rounded-[2.5rem] text-center"
            >
              <div className="w-20 h-20 bg-brand-accent/10 rounded-full flex items-center justify-center mx-auto mb-8 text-brand-accent">
                {reason.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 font-sora">{reason.title}</h3>
              <p className="text-white/60">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Benefits = () => {
  const benefits = [
    "📩 Περισσότερα leads καθημερινά",
    "🤖 Αυτόματη επικοινωνία",
    "📅 Περισσότερα ραντεβού",
    "⏳ Εξοικονόμηση χρόνου"
  ];

  return (
    <section className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center font-sora">Τι κερδίζεις</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-2xl text-xl font-bold text-center font-sora"
            >
              {benefit}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      text: "Μέσα σε 30 μέρες διπλασιάσαμε τα ραντεβού μας 📅🔥",
      author: "Νίκος Π.",
      role: "CEO, TechStart"
    },
    {
      text: "Το AI receptionist είναι ό,τι καλύτερο έχουμε κάνει για την εξυπηρέτηση πελατών μας.",
      author: "Μαρία Κ.",
      role: "Marketing Manager"
    },
    {
      text: "Επιτέλους, μια agency που εστιάζει σε πραγματικά αποτελέσματα και ROI.",
      author: "Κώστας Λ.",
      role: "E-commerce Owner"
    }
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-20 text-center font-sora">Αποτελέσματα που μιλάνε</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              className="glass-card p-10 rounded-[2rem] relative"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />)}
              </div>
              <p className="text-xl font-medium mb-8 leading-relaxed italic">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center font-bold">
                  {t.author[0]}
                </div>
                <div>
                  <div className="font-bold">{t.author}</div>
                  <div className="text-sm text-white/40">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 font-sora">
              Έτοιμος να μετατρέψεις την επιχείρησή σου σε μηχανή πελατών;
            </h2>
            <p className="text-xl text-white/60 mb-12">
              Απαντάμε μέσα σε 24 ώρες ⏱️. Κλείσε μια κλήση σήμερα και δες το μέλλον της επιχείρησής σου.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-accent/10 rounded-xl flex items-center justify-center text-brand-accent">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-white/40">Email Us</div>
                  <div className="font-bold">hello@scaleflow.ai</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-accent/10 rounded-xl flex items-center justify-center text-brand-accent">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-white/40">Call Us</div>
                  <div className="font-bold">+30 210 1234567</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-10 rounded-[2.5rem]">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">Όνομα</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-accent transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60">Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-accent transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60">Μήνυμα</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-accent transition-colors resize-none" />
              </div>
              <button className="w-full bg-brand-accent hover:bg-brand-accent/90 text-white py-4 rounded-xl font-bold transition-all glow-purple">
                Αποστολή Μηνύματος
              </button>
            </form>
            
            <div className="mt-10 pt-10 border-t border-white/10">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-brand-accent" /> Book directly on Calendly
              </h4>
              <div className="bg-white/5 rounded-2xl p-6 border border-white/5 text-center">
                <p className="text-white/60 mb-4">Προτιμάς να μιλήσουμε αμέσως;</p>
                <a href="https://calendly.com" target="_blank" className="text-brand-accent font-bold hover:underline">
                  Δες τη διαθεσιμότητα →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-brand-accent rounded flex items-center justify-center">
            <Zap className="w-4 h-4 text-white fill-white" />
          </div>
          <span className="text-lg font-bold tracking-tight font-sora">ScaleFlow</span>
        </div>
        
        <div className="flex gap-8 text-sm text-white/40">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookies</a>
        </div>

        <div className="text-sm text-white/40">
          © {new Date().getFullYear()} ScaleFlow. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

const FloatingCTA = () => {
  return (
    <motion.a
      href="#contact"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-8 right-8 z-50 bg-brand-accent text-white p-4 rounded-full shadow-2xl glow-purple md:flex items-center gap-2 hidden"
    >
      <Calendar className="w-6 h-6" />
      <span className="font-bold pr-2">Κλείσε Κλήση</span>
    </motion.a>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-accent/30">
      <Navbar />
      <main>
        <Hero />
        <EmailCapture />
        <Services />
        <HowItWorks />
        <WhyChooseUs />
        <Benefits />
        <Testimonials />
        
        {/* Final CTA Section */}
        <section className="py-24 px-6 bg-brand-accent/10 border-y border-brand-accent/20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-10 font-sora">
              Έτοιμος να μετατρέψεις την επιχείρησή σου σε μηχανή πελατών;
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact" className="bg-brand-accent hover:bg-brand-accent/90 text-white px-10 py-5 rounded-full font-bold transition-all glow-purple flex items-center justify-center gap-2">
                Κλείσε Δωρεάν Κλήση <Calendar className="w-6 h-6" />
              </a>
              <a href="#email-capture" className="bg-white/5 hover:bg-white/10 border border-white/10 px-10 py-5 rounded-full font-bold transition-all flex items-center justify-center gap-2">
                Πάρε Δωρεάν Πλάνο <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
