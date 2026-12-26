import React, { useEffect, useRef, useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCopy, FiCheck } from 'react-icons/fi';
import { useOverlayLock } from '../../hooks/useOverlayLock';
import './ContactOverlay.css';

const EMAIL = 'naveensharmakharel@gmail.com';

const fallbackCopy = (text) => {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
};

const ContactOverlay = ({ isOpen, onClose }) => {
  const dialogRef = useOverlayLock(isOpen, onClose);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      setStatus({ type: 'idle', message: '' });
      setCopied(false);
      clearTimeout(copyTimer.current);
    }
  }, [isOpen]);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const initialValues = { username: '', email: '', message: '' };

  const validationSchema = Yup.object({
    username: Yup.string().required('Required'),
    email: Yup.string().email('Invalid email').required('Required'),
    message: Yup.string().required('Required'),
  });

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        fallbackCopy(EMAIL);
      }
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      try {
        fallbackCopy(EMAIL);
        setCopied(true);
        clearTimeout(copyTimer.current);
        copyTimer.current = setTimeout(() => setCopied(false), 2000);
      } catch {
        setStatus({ type: 'error', message: 'Could not copy email. Please select and copy it manually.' });
      }
    }
  };

  const handleSubmit = async (values, { resetForm }) => {
    setStatus({ type: 'sending', message: 'Sending your message…' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        resetForm();
        setStatus({ type: 'success', message: 'Message sent! I will get back to you soon.' });
      } else {
        setStatus({ type: 'error', message: 'Failed to send. Please try again or email me directly.' });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus({ type: 'error', message: 'Server error. Please try again later or email me directly.' });
    }
  };

  const isSending = status.type === 'sending';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="overlay-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-title"
            tabIndex={-1}
            className="overlay-content"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="close-btn"
              onClick={onClose}
              aria-label="Close Contact dialog"
            >
              ×
            </button>
            <h2 id="contact-title" className="neon-text">Contact Me</h2>

            <div className="contact-email-row">
              <a href={`mailto:${EMAIL}`} className="contact-email">{EMAIL}</a>
              <button
                type="button"
                className="copy-email-btn"
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
              >
                {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              <Form className="contact-form">
                <Field name="username" type="text" placeholder="Your Name" disabled={isSending} />
                <ErrorMessage name="username" component="div" className="error" />

                <Field name="email" type="email" placeholder="Your Email" disabled={isSending} />
                <ErrorMessage name="email" component="div" className="error" />

                <Field as="textarea" name="message" placeholder="Your Message" disabled={isSending} />
                <ErrorMessage name="message" component="div" className="error" />

                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={isSending}>
                  {isSending ? 'Sending…' : 'Send'}
                </motion.button>
              </Form>
            </Formik>

            {status.type !== 'idle' && (
              <p
                className={`contact-status contact-status--${status.type}`}
                role={status.type === 'error' ? 'alert' : 'status'}
                aria-live="polite"
              >
                {status.message}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContactOverlay;
