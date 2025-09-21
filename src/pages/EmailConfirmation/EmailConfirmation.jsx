import React, { useState, useEffect } from 'react';
import { Button } from '../../components';
import '../../styles/globals.css';
import '../../styles/utilities.css';
import './EmailConfirmation.css';

export default function EmailConfirmation() {
  const [email, setEmail] = useState('');
  const [isResending, setIsResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const emailFromUrl = urlParams.get('email');
    
    if (emailFromUrl) {
      setEmail(emailFromUrl);
    }
  }, []);

  useEffect(() => {
    let interval;
    if (countdown > 0) {
      interval = setInterval(() => {
        setCountdown(countdown - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [countdown]);

  const handleResendEmail = async () => {
    if (!email || countdown > 0) return;

    setIsResending(true);
    setResendSuccess(false);

    try {
      // Simulação de chamada à API para reenviar email
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Resending confirmation email to:', email);
      setResendSuccess(true);
      setCountdown(60);
      
      setTimeout(() => {
        setResendSuccess(false);
      }, 5000);
      
    } catch (error) {
      console.error('Error resending email:', error);
      alert('Erro ao reenviar email. Tente novamente.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="email-confirmation-container">
      <div className="email-confirmation-card">
        <div className="email-confirmation-icon">
          <svg 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
            className="envelope-icon"
          >
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
        </div>

        <h1 className="email-confirmation-title">
          Quase lá! Confirme seu e-mail.
        </h1>

        <div className="email-confirmation-content">
          <p className="email-confirmation-text">
            Enviamos um link de confirmação para o e-mail{' '}
            <span className="email-address">{email || 'email.do.usuario@exemplo.com'}</span>
            . Por favor, verifique sua caixa de entrada (e de spam) para ativar sua conta.
          </p>
        </div>

        {resendSuccess && (
          <div className="email-confirmation-success">
            <svg 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
              className="success-icon"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22,4 12,14.01 9,11.01"/>
            </svg>
            <span>Email reenviado com sucesso!</span>
          </div>
        )}

        <div className="email-confirmation-actions">
          <p className="resend-question">
            Não recebeu o e-mail?
          </p>
          
          <Button
            variant="link"
            onClick={handleResendEmail}
            disabled={isResending || countdown > 0}
            className="resend-button"
          >
            {isResending ? (
              <>
                <svg 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2"
                  className="loading-icon"
                >
                  <path d="M21 12a9 9 0 11-6.219-8.56"/>
                </svg>
                Reenviando...
              </>
            ) : countdown > 0 ? (
              `Reenviar em ${countdown}s`
            ) : (
              'Reenviar'
            )}
          </Button>
        </div>

      </div>
    </div>
  );
}
