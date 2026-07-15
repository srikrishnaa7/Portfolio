import React, { useState } from 'react';
import { Mail, Linkedin, Github, FileText, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Contact = () => {
  const { profile } = portfolioData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email address is invalid';
    }
    if (!formData.subject.trim()) errors.subject = 'Subject is required';
    if (!formData.message.trim()) errors.message = 'Message is required';
    return errors;
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    // If Formspree ID is configured in portfolioData, send POST request
    if (profile.formspreeId) {
      try {
        const response = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message
          })
        });

        if (response.ok) {
          setSubmitStatus('success');
          setFormData({ name: '', email: '', subject: '', message: '' });
        } else {
          setSubmitStatus('error');
        }
      } catch (error) {
        setSubmitStatus('error');
      } finally {
        setIsSubmitting(false);
      }
    } else {
      // Offline fallback simulation
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 1500);
    }
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-sm font-semibold tracking-widest text-portfolio-accent uppercase">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 font-sans">Contact Me</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-portfolio-accent to-portfolio-secondary rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          {/* Left contact channels info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white html-light:text-slate-800">
                Let's Build Something Amazing Together!
              </h3>
              <p className="text-slate-400 html-light:text-slate-600 mt-4 leading-relaxed font-light">
                Feel free to reach out if you want to collaborate on AI/ML projects, discuss full-stack opportunities, or just say hello!
              </p>
            </div>

            {/* Channels Lists */}
            <div className="space-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-4 p-4 rounded-xl glass-panel border border-slate-700/30 hover:border-portfolio-accent/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center border border-slate-700/50 flex-shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5 text-portfolio-accent" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-semibold block">Email Me</span>
                  <span className="text-sm text-slate-300 font-medium group-hover:text-portfolio-accent transition-colors">
                    {profile.email}
                  </span>
                </div>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl glass-panel border border-slate-700/30 hover:border-portfolio-accent/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center border border-slate-700/50 flex-shrink-0 group-hover:scale-105 transition-transform">
                  <Linkedin className="w-5 h-5 text-portfolio-accent" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-semibold block">LinkedIn</span>
                  <span className="text-sm text-slate-300 font-medium group-hover:text-portfolio-accent transition-colors">
                    sri-krishnaa-t-672713258
                  </span>
                </div>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl glass-panel border border-slate-700/30 hover:border-portfolio-accent/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center border border-slate-700/50 flex-shrink-0 group-hover:scale-105 transition-transform">
                  <Github className="w-5 h-5 text-portfolio-accent" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-semibold block">GitHub Code</span>
                  <span className="text-sm text-slate-300 font-medium group-hover:text-portfolio-accent transition-colors">
                    github.com/srikrishnaa7
                  </span>
                </div>
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center gap-4 p-4 rounded-xl glass-panel border border-slate-700/30 hover:border-portfolio-accent/40 transition-colors text-left group"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center border border-slate-700/50 flex-shrink-0 group-hover:scale-105 transition-transform">
                  <FileText className="w-5 h-5 text-portfolio-accent" />
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-semibold block">Get Resume</span>
                  <span className="text-sm text-slate-300 font-medium group-hover:text-portfolio-accent transition-colors">
                    View Resume PDF
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right message form panel */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-700/30">
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-semibold text-slate-400 uppercase">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full bg-slate-800/60 border ${
                        formErrors.name ? 'border-red-500' : 'border-slate-700/60'
                      } hover:border-slate-500 focus:border-portfolio-accent rounded-xl px-4 py-3 text-sm text-white outline-none transition-colors`}
                      placeholder="Your Name"
                    />
                    {formErrors.name && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {formErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-semibold text-slate-400 uppercase">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full bg-slate-800/60 border ${
                        formErrors.email ? 'border-red-500' : 'border-slate-700/60'
                      } hover:border-slate-500 focus:border-portfolio-accent rounded-xl px-4 py-3 text-sm text-white outline-none transition-colors`}
                      placeholder="your.email@example.com"
                    />
                    {formErrors.email && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {formErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-semibold text-slate-400 uppercase">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-800/60 border ${
                      formErrors.subject ? 'border-red-500' : 'border-slate-700/60'
                    } hover:border-slate-500 focus:border-portfolio-accent rounded-xl px-4 py-3 text-sm text-white outline-none transition-colors`}
                    placeholder="Project Collaboration"
                  />
                  {formErrors.subject && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {formErrors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-semibold text-slate-400 uppercase">
                    Message Body
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-800/60 border ${
                      formErrors.message ? 'border-red-500' : 'border-slate-700/60'
                    } hover:border-slate-500 focus:border-portfolio-accent rounded-xl px-4 py-3 text-sm text-white outline-none transition-colors resize-none`}
                    placeholder="Let's build something details..."
                  />
                  {formErrors.message && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {formErrors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold bg-gradient-to-r from-portfolio-accent to-portfolio-secondary text-slate-950 hover:shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all duration-300 hover:scale-[1.01] disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send className="w-4 h-4" />
                </button>

                {submitStatus === 'success' && (
                  <div className="mt-4 p-4 bg-emerald-950/60 border border-emerald-500/35 text-emerald-300 rounded-xl flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Message Sent Successfully!</p>
                      <p className="text-xs text-emerald-400/80 mt-0.5">
                        Thank you for reaching out. I'll get back to you shortly.
                      </p>
                    </div>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="mt-4 p-4 bg-red-950/60 border border-red-500/35 text-red-300 rounded-xl flex items-center gap-3 text-sm">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Message Submission Failed</p>
                      <p className="text-xs text-red-400/80 mt-0.5">
                        Please check your network connection and try again, or email me directly at {profile.email}.
                      </p>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
