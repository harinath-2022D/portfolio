import React, { useState } from 'react';
import { MapPin, Mail, Phone, Github, Linkedin, ExternalLink, Code, CheckCircle, AlertCircle, X } from 'lucide-react';
import { resumeData } from '../data/index.js';
import profileImage from '../assets/profile.jpeg';

// ─────────────────────────────────────────────
// Email content — edit here only
// ─────────────────────────────────────────────
const EMAIL_CONTENT = {
  to: resumeData?.profile?.email || 'harinath@example.com',
  subject: 'Opportunity / Connection from Portfolio',
  body: `Hi Harinath,

I came across your portfolio and was impressed by your work in Full-Stack and AI development.

I'd love to connect and discuss potential opportunities or collaborations.

Looking forward to hearing from you!

Best regards,`,
};

// ─────────────────────────────────────────────
// Toast
// ─────────────────────────────────────────────
const Toast = ({ message, type, onClose }) => {
  const styles = {
    success: 'bg-green-500/20 border-green-500/40 text-green-300',
    error:   'bg-red-500/20   border-red-500/40   text-red-300',
    info:    'bg-blue-500/20  border-blue-500/40  text-blue-300',
  };
  const icons = {
    success: <CheckCircle size={16} />,
    error:   <AlertCircle size={16} />,
    info:    <Mail        size={16} />,
  };
  return (
    <div
      className={`fixed bottom-6 right-6 z-[999] flex items-start gap-3 px-4 py-3 rounded-xl border backdrop-blur-xl shadow-2xl max-w-sm ${styles[type]}`}
      style={{ animation: 'slideUp 0.3s cubic-bezier(.22,1,.36,1) both' }}
    >
      <span className="shrink-0 mt-0.5">{icons[type]}</span>
      <p className="text-sm leading-snug flex-1">{message}</p>
      <button onClick={onClose} className="shrink-0 opacity-60 hover:opacity-100 transition-opacity ml-2">
        <X size={14} />
      </button>
    </div>
  );
};

// ─────────────────────────────────────────────
// Email Modal — always shown on click
// gives user full control: mail app / Gmail / copy
// ─────────────────────────────────────────────
const EmailModal = ({ email, mailtoHref, gmailHref, onClose, showToast }) => {

  const handleMailApp = () => {
    // Open in hidden iframe — does NOT navigate away from the page
    // and does NOT open a blank tab
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = mailtoHref;
    document.body.appendChild(iframe);
    setTimeout(() => document.body.removeChild(iframe), 2000);
    onClose();
    showToast('Opening your default mail app...', 'success');
  };

  const handleGmail = () => {
    window.open(gmailHref, '_blank', 'noopener,noreferrer');
    onClose();
    showToast('Opening Gmail in a new tab...', 'info');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      onClose();
      showToast(`Email copied to clipboard: ${email}`, 'success');
    } catch {
      onClose();
      showToast(`Please email: ${email}`, 'error');
    }
  };

  return (
    <div className="fixed inset-0 z-[998] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="relative z-10 bg-slate-900 border border-slate-700/60 rounded-2xl p-6 max-w-sm w-full shadow-2xl"
        style={{ animation: 'slideUp 0.3s cubic-bezier(.22,1,.36,1) both' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center">
              <Mail size={16} className="text-violet-400" />
            </div>
            <h3 className="text-white font-semibold text-base">Get in Touch</h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
          >
            <X size={16} />
          </button>
        </div>

        <p className="text-slate-400 text-sm mb-5 pl-12">
          Choose how you'd like to send an email to{' '}
          <span className="text-violet-400 font-medium">{email}</span>
        </p>

        <div className="space-y-2.5">

          {/* Option 1 — Default mail app */}
          <button
            onClick={handleMailApp}
            className="w-full flex items-center gap-3 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/50 hover:border-blue-500/40 hover:bg-blue-500/10 transition-all duration-200 group"
          >
            <div className="w-9 h-9 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0 group-hover:bg-blue-500/30 transition-colors">
              <Mail size={16} className="text-blue-400" />
            </div>
            <div className="text-left flex-1">
              <div className="text-white text-sm font-medium">Default Mail App</div>
              <div className="text-slate-400 text-xs">Outlook, Apple Mail, Thunderbird</div>
            </div>
            <div className="w-5 h-5 rounded-full border border-slate-600 group-hover:border-blue-400 flex items-center justify-center transition-colors">
              <div className="w-2 h-2 rounded-full bg-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </button>

          {/* Option 2 — Gmail */}
          <button
            onClick={handleGmail}
            className="w-full flex items-center gap-3 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/50 hover:border-red-500/40 hover:bg-red-500/10 transition-all duration-200 group"
          >
            <div className="w-9 h-9 rounded-lg bg-red-500/20 flex items-center justify-center shrink-0 group-hover:bg-red-500/30 transition-colors">
              {/* Gmail G icon */}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6z" fill="rgba(239,68,68,0.3)" />
                <path d="M22 6L12 13 2 6" stroke="#f87171" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div className="text-left flex-1">
              <div className="text-white text-sm font-medium">Open Gmail</div>
              <div className="text-slate-400 text-xs">Opens in a new browser tab</div>
            </div>
            <ExternalLink size={14} className="text-slate-500 group-hover:text-red-400 transition-colors" />
          </button>

          {/* Option 3 — Copy */}
          <button
            onClick={handleCopy}
            className="w-full flex items-center gap-3 p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/50 hover:border-violet-500/40 hover:bg-violet-500/10 transition-all duration-200 group"
          >
            <div className="w-9 h-9 rounded-lg bg-violet-500/20 flex items-center justify-center shrink-0 group-hover:bg-violet-500/30 transition-colors">
              <CheckCircle size={16} className="text-violet-400" />
            </div>
            <div className="text-left flex-1">
              <div className="text-white text-sm font-medium">Copy Email Address</div>
              <div className="text-slate-400 text-xs font-mono">{email}</div>
            </div>
          </button>

        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────
const ProfileSidebar = () => {
  const { profile, skills, stats } = resumeData;
  const [toast, setToast]         = useState(null);
  const [showModal, setShowModal] = useState(false);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Build URLs
  const { to, subject, body } = EMAIL_CONTENT;
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody    = encodeURIComponent(body);
  const mailtoHref     = `mailto:${to}?subject=${encodedSubject}&body=${encodedBody}`;
  const gmailHref      = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodedSubject}&body=${encodedBody}`;

  // Show modal immediately — no navigation, no blank page
  const handleEmailClick = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const contactLinks = [
    { icon: Mail,     label: 'Email',    href: '#',                     text: profile.email,                                              isEmail: true  },
    { icon: Phone,    label: 'Phone',    href: `tel:${profile.phone}`,  text: profile.phone,                                              isEmail: false },
    { icon: Github,   label: 'GitHub',   href: profile.github,          text: profile.github?.replace('https://', ''),                    isEmail: false },
    { icon: Linkedin, label: 'LinkedIn', href: profile.linkedin,        text: profile.linkedin?.replace('https://', ''),                  isEmail: false },
    { icon: Code,     label: 'LeetCode', href: profile.leetcode,        text: profile.leetcode?.replace('https://', '') || 'leetcode.com', isEmail: false },
  ];

  return (
    <>
      <aside className="lg:w-[28%] lg:sticky lg:top-[73px] bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border-r border-slate-800/50 p-8 relative">

        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-500/10 via-violet-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-purple-500/5 via-violet-500/5 to-blue-500/5 rounded-full blur-3xl" />

        <div className="relative z-10">

          {/* ── Avatar ── */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-violet-500 to-purple-500 rounded-full blur-2xl opacity-40 hover:opacity-60 transition-opacity duration-500 scale-110" />
              <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 via-violet-500 to-purple-500 border-2 border-slate-700/50 hover:border-violet-500/50 transition-colors duration-300 overflow-hidden">
                <img
                  src={profileImage}
                  alt={`${profile.name} profile`}
                  className="w-full h-full object-cover rounded-full scale-95 hover:scale-100 transition-transform duration-500"
                />
              </div>
            </div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-violet-400 to-purple-400 bg-clip-text text-transparent mb-2">
              {profile.name}
            </h2>
            <p className="text-sm font-medium text-slate-400 tracking-wide uppercase mb-4">
              {profile.title}
            </p>
            <div className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl">
              <MapPin size={14} className="text-violet-400" />
              <span className="text-xs text-slate-300">{profile.location}</span>
            </div>
          </div>

          {/* ── Stats ── */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-slate-800/30 backdrop-blur-xl border border-slate-700/30 p-4 rounded-xl text-center">
                <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-violet-400 to-purple-400 bg-clip-text text-transparent mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-400 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* ── Contact Links ── */}
          <div className="space-y-2 mb-8">
            {contactLinks.map((link, index) =>
              link.isEmail ? (
                <button
                  key={index}
                  onClick={handleEmailClick}
                  className="w-full flex items-center space-x-3 p-4 rounded-xl bg-slate-800/20 border border-slate-700/30 hover:border-violet-500/50 hover:bg-slate-800/40 transition-all duration-300 group text-left"
                >
                  <div className="w-9 h-9 rounded-lg bg-slate-800/50 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-blue-500/20 group-hover:to-violet-500/20 transition-colors duration-300 shrink-0">
                    <link.icon size={16} className="text-slate-400 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-slate-300 group-hover:text-white transition-colors truncate">
                      {link.text}
                    </div>
                    <div className="text-xs text-slate-500 group-hover:text-violet-400 transition-colors mt-0.5">
                      Click to send email
                    </div>
                  </div>
                  <Mail size={14} className="text-slate-600 group-hover:text-violet-400 opacity-0 group-hover:opacity-100 transition-all duration-300 shrink-0" />
                </button>
              ) : (
                <a
                  key={index}
                  href={link.href}
                  target={link.href?.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-4 rounded-xl bg-slate-800/20 border border-slate-700/30 hover:border-violet-500/50 hover:bg-slate-800/40 transition-all duration-300 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-slate-800/50 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-blue-500/20 group-hover:to-violet-500/20 transition-colors duration-300 shrink-0">
                    <link.icon size={16} className="text-slate-400 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-slate-300 group-hover:text-white transition-colors truncate">
                      {link.text}
                    </div>
                  </div>
                  <ExternalLink size={14} className="text-slate-600 group-hover:text-violet-400 opacity-0 group-hover:opacity-100 transition-all duration-300 shrink-0" />
                </a>
              )
            )}
          </div>

          {/* ── Skills ── */}
          <div className="mb-8">
            <div className="flex items-center mb-6">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
              <span className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Skills</span>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
            </div>
            <div className="space-y-3.5">
              {skills.map((skill, index) => (
                <div key={index} className="group">
                  <div className="px-4 py-2.5 rounded-xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-violet-500/50 transition-all duration-300 hover:scale-105 backdrop-blur-xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-violet-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="relative flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">{skill.name}</span>
                      <span className="text-xs text-slate-400 group-hover:text-violet-400 transition-colors">{skill.level}%</span>
                    </div>
                    <div className="relative mt-2.5">
                      <div className="h-1 bg-slate-800/50 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 via-violet-500 to-purple-500 transition-all duration-700 ease-out relative"
                          style={{ width: `${skill.level}%` }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 blur-sm opacity-50" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Availability ── */}
          <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 p-4 rounded-xl backdrop-blur-xl">
            <div className="flex items-center space-x-3">
              <div className="relative shrink-0">
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-green-400 animate-ping" />
              </div>
              <span className="text-xs font-medium text-green-300">Available for new opportunities</span>
            </div>
          </div>

        </div>
      </aside>

      {/* ── Email Modal ── */}
      {showModal && (
        <EmailModal
          email={to}
          mailtoHref={mailtoHref}
          gmailHref={gmailHref}
          onClose={() => setShowModal(false)}
          showToast={showToast}
        />
      )}

      {/* ── Toast ── */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
};

export default ProfileSidebar;