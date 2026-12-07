"use client";

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

const ContactClient = () => {
  const [status, setStatus] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const subjectSelect = form.elements.subject;
    const subjectLabel =
      subjectSelect.options[subjectSelect.selectedIndex]?.text || subjectSelect.value;
    const message = form.elements.message.value.trim();

    setStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch('https://formsubmit.co/ajax/mktdigital.hdc@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          sujet: subjectLabel,
          message,
          _subject: `[Site HDC] ${subjectLabel} - ${name}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json();
      if (!response.ok || (data.success !== true && data.success !== 'true')) {
        throw new Error(data.message || "Erreur lors de l'envoi du message.");
      }

      setStatus('success');
      form.reset();
      setTimeout(() => setStatus(''), 4000);
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err?.message || "Impossible d'envoyer le message. Veuillez réessayer."
      );
    }
  };

  return (
    <div className="contact-page">
      <div className="container">
        <div className="contact-grid">
          {/* Info Side */}
          <div className="contact-info">
            <span className="contact-label">Parlons-en</span>
            <h1>Nous <span className="text-gradient">Contacter</span></h1>
            <p>
              Notre équipe est à votre disposition pour répondre à toutes vos questions 
              sur nos produits ou nos opportunités de partenariat.
            </p>

            <div className="info-list">
              <div className="info-item">
                <div className="info-icon"><Phone size={20} /></div>
                <div>
                  <h4>Téléphone</h4>
                  <p>+216 71 427 038</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><Mail size={20} /></div>
                <div>
                  <h4>Email</h4>
                  <p>contact@hdcpharma.com</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><MapPin size={20} /></div>
                <div>
                  <h4>Adresse</h4>
                  <p>Lot Nour, sur GP1, Mégrine, Ben Arous, Tunisie</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="contact-form-container glass">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nom complet</label>
                <input type="text" id="name" required placeholder="Votre nom" />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" required placeholder="votre@email.com" />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Sujet</label>
                <select id="subject" required defaultValue="">
                  <option value="" disabled>Choisissez un sujet</option>
                  <option value="partenariat">Partenariat</option>
                  <option value="information">Demande d'information</option>
                  <option value="medical">Question médicale</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" required rows="5" placeholder="Comment pouvons-nous vous aider ?"></textarea>
              </div>

              <button 
                type="submit" 
                className={`submit-btn ${status}`}
                disabled={status === 'sending' || status === 'success'}
              >
                {status === 'sending' ? 'Envoi en cours...' : 
                 status === 'success' ? 'Message envoyé !' : 
                 <>Envoyer le message <Send size={18} /></>}
              </button>

              {status === 'error' && errorMessage && (
                <p className="form-error" role="alert">
                  {errorMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactClient;
