"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  RotateCcw,
  Send,
} from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { contactChannels, contactProfile } from "./contactData";
import styles from "./Contact.module.css";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialFormState: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactProfile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const buildMailtoHref = (values: FormState) => {
    const subjectText =
      values.subject.trim() || `Portfolio Inquiry from ${values.name.trim()}`;
    const bodyLines = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      "",
      values.message.trim(),
    ].join("\n");

    return `mailto:${contactProfile.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyLines)}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim()) {
      setErrorMessage("Please enter your name before sending.");
      return;
    }

    const emailValue = form.email.trim();
    if (!emailValue || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      setErrorMessage("Please enter a valid reply email address.");
      return;
    }

    if (!form.message.trim()) {
      setErrorMessage("Please write a brief message.");
      return;
    }

    setErrorMessage("");
    const href = buildMailtoHref(form);
    setSubmittedMailto(href);
    window.location.href = href;
  };

  const handleCopyDraft = async () => {
    const draft = [
      `To: ${contactProfile.email}`,
      `From: ${form.name.trim()} <${form.email.trim()}>`,
      `Subject: ${
        form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
      }`,
      "",
      form.message.trim(),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleReset = () => {
    setSubmittedMailto(null);
    setErrorMessage("");
    setCopiedDraft(false);
    setForm(initialFormState);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="contact"
        className={styles.section}
        aria-labelledby="contact-heading"
      >
        <div className={styles.blotter}>
          <div className={styles.layout}>
            {/* Left: Heading, Engraved Calling Card, and Direct Channels */}
            <div className={styles.leftColumn}>
              <header className={styles.header}>
                <h2 id="contact-heading" className={styles.sectionTitle}>
                  {contactProfile.heading}
                </h2>
                <p className={styles.intro}>{contactProfile.intro}</p>
              </header>

              <div className={styles.callingCard}>
                <p className={styles.monogram}>{contactProfile.monogram}</p>
                <p className={styles.cardName}>{contactProfile.fullName}</p>
                <p className={styles.cardRole}>{contactProfile.title}</p>
              </div>

              <div className={styles.channelList}>
                {contactChannels.map((channel) => (
                  <div key={channel.id} className={styles.channelRow}>
                    <div className={styles.channelMeta}>
                      <span className={styles.channelLabel}>
                        {channel.label}
                      </span>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target={channel.external ? "_blank" : undefined}
                          rel={
                            channel.external
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className={styles.channelLink}
                        >
                          <span>{channel.value}</span>
                          {channel.external && (
                            <ArrowUpRight size={14} aria-hidden="true" />
                          )}
                        </a>
                      ) : (
                        <span className={styles.channelText}>
                          {channel.value}
                        </span>
                      )}
                    </div>

                    {channel.copyable && (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className={styles.copyButton}
                        aria-live="polite"
                      >
                        {copiedEmail ? (
                          <>
                            <Check size={14} aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Ruled Ivory Cotton Correspondence Sheet */}
            <div className={styles.letterSheet}>
              <div>
                <div className={styles.letterHeader}>
                  <div>
                    <h3 className={styles.letterHeading}>Write a Note</h3>
                    <p className={styles.letterSubnote}>
                      Direct to {contactProfile.email}
                    </p>
                  </div>

                  <div className={styles.waxSeal} aria-hidden="true">
                    FAR
                  </div>
                </div>

                <AnimatePresence initial={false} mode="wait">
                  {submittedMailto ? (
                    <motion.div
                      key="confirmation"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className={styles.confirmationBox}
                      role="status"
                    >
                      <h4 className={styles.confirmationTitle}>
                        Message Prepared
                      </h4>
                      <p className={styles.confirmationBody}>
                        Your email draft for{" "}
                        <strong>{contactProfile.email}</strong> is ready. If
                        your mail client did not open automatically, you can
                        reopen it below or copy the message directly.
                      </p>

                      <div className={styles.confirmationActions}>
                        <a
                          href={submittedMailto}
                          className={styles.submitButton}
                        >
                          <Mail size={15} aria-hidden="true" />
                          <span>Open Mail App</span>
                        </a>

                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className={styles.secondaryButton}
                        >
                          {copiedDraft ? (
                            <>
                              <Check size={15} aria-hidden="true" />
                              <span>Copied Draft</span>
                            </>
                          ) : (
                            <>
                              <Copy size={15} aria-hidden="true" />
                              <span>Copy Message</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={handleReset}
                          className={styles.secondaryButton}
                        >
                          <RotateCcw size={15} aria-hidden="true" />
                          <span>Write Another</span>
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="composer"
                      initial={{ opacity: 1 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      onSubmit={handleSubmit}
                      className={styles.form}
                      noValidate
                    >
                      <div className={styles.fieldGrid}>
                        <div className={styles.field}>
                          <label
                            htmlFor="contact-name"
                            className={styles.fieldLabel}
                          >
                            Name
                          </label>
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            placeholder="Your name"
                            value={form.name}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                name: e.target.value,
                              }))
                            }
                            className={styles.input}
                            required
                          />
                        </div>

                        <div className={styles.field}>
                          <label
                            htmlFor="contact-email"
                            className={styles.fieldLabel}
                          >
                            Email
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                email: e.target.value,
                              }))
                            }
                            className={styles.input}
                            required
                          />
                        </div>
                      </div>

                      <div className={styles.field}>
                        <label
                          htmlFor="contact-subject"
                          className={styles.fieldLabel}
                        >
                          Subject
                        </label>
                        <input
                          id="contact-subject"
                          name="subject"
                          type="text"
                          placeholder="Project inquiry, engineering role, or collaboration"
                          value={form.subject}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              subject: e.target.value,
                            }))
                          }
                          className={styles.input}
                        />
                      </div>

                      <div className={styles.field}>
                        <label
                          htmlFor="contact-message"
                          className={styles.fieldLabel}
                        >
                          Message
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          placeholder="Share a brief overview of your project, role, or timeline."
                          value={form.message}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              message: e.target.value,
                            }))
                          }
                          className={styles.textarea}
                          required
                        />
                      </div>

                      {errorMessage && (
                        <p className={styles.errorText} role="alert">
                          {errorMessage}
                        </p>
                      )}

                      <div className={styles.formActions}>
                        <button type="submit" className={styles.submitButton}>
                          <Send size={15} aria-hidden="true" />
                          <span>Send Message</span>
                        </button>

                        <a
                          href={`mailto:${contactProfile.email}`}
                          className={styles.directMailLink}
                        >
                          Or open your mail app directly
                        </a>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        <footer className={styles.footer}>
          <p className={styles.copyright}>
            &copy; 2026 {contactProfile.fullName}
          </p>
          <a href="#home" className={styles.backToTop}>
            <span>Back to top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </footer>
      </section>
    </MotionConfig>
  );
}
