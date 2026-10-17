'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { profile } from '@/data/data';
import { GithubIcon, LinkedinIcon, ArrowUpRight } from '@/components/icons';
import { Reveal } from '@/components/ui/Reveal';

export default function ContactClient() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const validate = (data: { name: string; email: string; message: string }) => {
    const errs: Record<string, string> = {};
    if (!data.email.trim() || !/^\S+@\S+\.\S+$/.test(data.email)) {
      errs.email = 'Valid email is required.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters.';
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: (fd.get('name') as string) || '',
      email: (fd.get('email') as string) || '',
      message: (fd.get('message') as string) || '',
    };

    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus('sending');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const json = await res.json();
      if (res.ok) {
        setStatus('success');
        formRef.current?.reset();
      } else {
        setStatus('error');
        setErrorMessage(json.error || 'Failed to send message.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error occurred. Please email directly.');
    }
  };

  return (
    <main
      style={{
        background: 'var(--bg)',
        paddingTop: 'calc(70px + 60px)',
        minHeight: '100vh',
      }}
    >
      <div
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          padding: '0 clamp(20px, 5vw, 64px) 80px',
        }}
      >
        {/* Header */}
        <Reveal>
          <div
            style={{
              borderBottom: '1px solid var(--line)',
              paddingBottom: 40,
              marginBottom: 56,
            }}
          >
            <p className="mono" style={{ marginBottom: 12 }}>Contact</p>
            <h1
              style={{
                fontFamily: 'var(--font-bricolage)',
                fontWeight: 700,
                fontSize: 'clamp(2.5rem, 7vw, 6rem)',
                lineHeight: 0.95,
                letterSpacing: '-0.03em',
                margin: '0 0 24px',
              }}
            >
              Let&apos;s talk
            </h1>
            <p style={{ maxWidth: 560, color: 'var(--muted)', fontSize: 17, lineHeight: 1.65, margin: 0 }}>
              Currently open to backend engineering roles, fullstack contracts, and system architecture discussions. Reach out below or send a direct email.
            </p>
          </div>
        </Reveal>

        {/* 2 Column Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: 'clamp(32px, 6vw, 80px)',
            alignItems: 'start',
          }}
          className="contact-layout"
        >
          {/* Form Side */}
          <div>
            {/* Copyable Email Block */}
            <div style={{ marginBottom: 44 }}>
              <p className="mono" style={{ marginBottom: 8 }}>Direct Email</p>
              <button
                type="button"
                onClick={copyEmail}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  color: 'var(--text)',
                  fontFamily: 'var(--font-bricolage)',
                  fontWeight: 700,
                  fontSize: 'clamp(1.2rem, 3.2vw, 2.2rem)',
                  lineHeight: 1.15,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  textAlign: 'left',
                  overflowWrap: 'anywhere',
                }}
                className="email-btn group"
                aria-label="Click to copy email address"
              >
                <span>{profile.email}</span>
                <span className="mono" style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 400 }}>
                  [click to copy]
                </span>
              </button>
              {copied && (
                <span
                  className="mono"
                  style={{
                    color: 'var(--accent)',
                    display: 'block',
                    marginTop: 8,
                    fontSize: 12,
                  }}
                >
                  Email copied to clipboard
                </span>
              )}
            </div>

            {/* Contact Form */}
            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div style={{ marginBottom: 32 }}>
                <label
                  className="mono"
                  htmlFor="name"
                  style={{ display: 'block', marginBottom: 4 }}
                >
                  Name <span style={{ opacity: 0.6 }}>(optional)</span>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name (optional)"
                  className="hairline-input"
                  style={{
                    width: '100%',
                    background: 'none',
                    border: 'none',
                    borderBottom: '1px solid var(--line)',
                    color: 'var(--text)',
                    font: '400 16px/1.6 var(--font-geist-sans, sans-serif)',
                    padding: '12px 0',
                    outline: 'none',
                    transition: 'border-color 0.3s',
                  }}
                />
              </div>

              <div style={{ marginBottom: 32 }}>
                <label
                  className="mono"
                  htmlFor="email"
                  style={{ display: 'block', marginBottom: 4 }}
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="your.email@example.com"
                  className="hairline-input"
                  style={{
                    width: '100%',
                    background: 'none',
                    border: 'none',
                    borderBottom: `1px solid ${errors.email ? 'var(--accent)' : 'var(--line)'}`,
                    color: 'var(--text)',
                    font: '400 16px/1.6 var(--font-geist-sans, sans-serif)',
                    padding: '12px 0',
                    outline: 'none',
                    transition: 'border-color 0.3s',
                  }}
                />
                {errors.email && (
                  <span className="mono" style={{ color: 'var(--accent)', display: 'block', marginTop: 6 }}>
                    {errors.email}
                  </span>
                )}
              </div>

              <div style={{ marginBottom: 40 }}>
                <label
                  className="mono"
                  htmlFor="message"
                  style={{ display: 'block', marginBottom: 4 }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project, timeline, and requirements..."
                  className="hairline-input"
                  style={{
                    width: '100%',
                    background: 'none',
                    border: 'none',
                    borderBottom: `1px solid ${errors.message ? 'var(--accent)' : 'var(--line)'}`,
                    color: 'var(--text)',
                    font: '400 16px/1.6 var(--font-geist-sans, sans-serif)',
                    padding: '12px 0',
                    outline: 'none',
                    resize: 'none',
                    transition: 'border-color 0.3s',
                  }}
                />
                {errors.message && (
                  <span className="mono" style={{ color: 'var(--accent)', display: 'block', marginTop: 6 }}>
                    {errors.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn p"
                style={{
                  padding: '14px 32px',
                  fontSize: 14,
                  cursor: status === 'sending' ? 'wait' : 'pointer',
                  opacity: status === 'sending' ? 0.7 : 1,
                }}
              >
                {status === 'sending' ? 'Sending message...' : 'Send message'}
              </button>

              {status === 'success' && (
                <div
                  style={{
                    marginTop: 20,
                    padding: '14px 18px',
                    border: '1px solid var(--accent)',
                    background: 'rgba(224, 122, 63, 0.08)',
                  }}
                >
                  <p className="mono" style={{ color: 'var(--accent)', margin: 0 }}>
                    Message sent successfully. You will get a reply shortly.
                  </p>
                </div>
              )}

              {status === 'error' && (
                <div
                  style={{
                    marginTop: 20,
                    padding: '14px 18px',
                    border: '1px solid var(--line)',
                    background: 'var(--surface-2)',
                  }}
                >
                  <p className="mono" style={{ color: 'var(--accent)', margin: 0 }}>
                    {errorMessage || 'Failed to send message. Please send an email directly.'}
                  </p>
                </div>
              )}
            </form>
          </div>

          {/* Right Side: Avatar + Social Profiles */}
          <div>
            <div
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: 320,
                aspectRatio: '1',
                marginBottom: 40,
                border: '1px solid var(--line)',
                padding: 12,
              }}
              className="contact-avatar-box hidden md:block"
            >
              <span className="reg-mark reg-tl" />
              <span className="reg-mark reg-tr" />
              <span className="reg-mark reg-bl" />
              <span className="reg-mark reg-br" />

              <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
                <Image
                  src="/avatar/avatar-cutout.webp"
                  alt="Justin Chinonso"
                  fill
                  style={{
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    filter: 'saturate(0.75)',
                    maskImage: 'linear-gradient(to bottom, #000 80%, transparent)',
                    WebkitMaskImage: 'linear-gradient(to bottom, #000 80%, transparent)',
                    transition: 'filter 0.4s ease',
                  }}
                  className="contact-avatar-img"
                />
              </div>
            </div>

            {/* Social links as rows with text roll hover */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <p className="mono" style={{ marginBottom: 4 }}>Channels</p>
              {profile.socials
                .filter(s => s.icon !== 'mail')
                .map(s => {
                  const Icon = s.icon === 'github' ? GithubIcon : LinkedinIcon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '14px 16px',
                        border: '1px solid var(--line)',
                        background: 'var(--surface)',
                        color: 'var(--text)',
                        textDecoration: 'none',
                        borderRadius: 2,
                        transition: 'border-color 0.25s, background 0.25s',
                      }}
                      className="social-row group"
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <Icon size={18} style={{ color: 'var(--muted)' }} />
                        <span className="roll">
                          <span>{s.label}</span>
                          <span aria-hidden="true">{s.label}</span>
                        </span>
                      </div>
                      <ArrowUpRight size={16} style={{ color: 'var(--muted)' }} />
                    </a>
                  );
                })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .contact-layout { grid-template-columns: 1fr !important; }
          .contact-avatar-box { display: none !important; }
        }
        .hairline-input:focus {
          border-color: var(--accent) !important;
        }
        .contact-avatar-box:hover .contact-avatar-img {
          filter: saturate(1) !important;
        }
        .social-row:hover {
          border-color: var(--accent) !important;
          background: var(--surface-2) !important;
        }
        .email-btn:hover span:first-child {
          color: var(--accent) !important;
        }
      `}</style>
    </main>
  );
}
