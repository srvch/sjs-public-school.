import React from 'react';
import { CreditCard, ScanLine, Send, CheckCircle2, Phone } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import translations from '../i18n/translations';
import qrImage from '../assets/payment_qr.png';
import './Fees.css';

const Fees = () => {
  const { lang } = useLang();
  const t = translations[lang].fees;

  const whatsappNumber = "919876543210";
  const whatsappMessage = encodeURIComponent(lang === 'en'
    ? "Hello, I am sharing the fee payment receipt. Please acknowledge."
    : "नमस्ते, मैं शुल्क भुगतान की रसीद साझा कर रहा/रही हूँ। कृपया पुष्टि करें।");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="fees-page animate-fade-in">
      <div className="container fees-container">
        <div className="page-header-simple">
          <h2>{t.pageTitle}</h2>
          <div className="divider"></div>
          <p>{t.pageSubtitle}</p>
        </div>

        {/* ── Admissions Section ── */}
        <div className="admissions-info-section glass-panel animate-fade-in">
          <div className="admissions-content">
            <div className="admission-process">
              <h3>{t.admissionHeading}</h3>
              <div className="process-steps">
                {t.admissionSteps.map((step, i) => (
                  <div key={i} className="process-step">
                    <span className="step-number">{i + 1}</span>
                    <p>{step}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="admission-enquiry">
              <div className="enquiry-card">
                <Phone size={24} className="enquiry-icon" />
                <h4>{t.admissionEnquiryHeading}</h4>
                <p>{t.admissionContactLabel}</p>
                <a href={`tel:${t.admissionPhone.replace(/\s/g, '')}`} className="enquiry-phone">
                  {t.admissionPhone}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="fees-layout">
          <div className="fee-structure glass-panel">
            <div className="panel-header">
              <CreditCard size={24} className="panel-icon" />
              <h3>{t.structureHeading}</h3>
            </div>
            <div className="table-responsive">
              <table className="fee-table">
                <thead>
                  <tr>
                    <th>{t.col1}</th>
                    <th>{t.col2}</th>
                  </tr>
                </thead>
                <tbody>
                  {t.grades.map((row, index) => (
                    <tr key={index}>
                      <td>{row.grade}</td>
                      <td><strong>{row.tuition}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="fee-notes">
              <p>{t.note1}</p>
              <p>{t.note2}</p>
            </div>
          </div>

          <div className="payment-section glass-panel">
            <div className="panel-header">
              <ScanLine size={24} className="panel-icon" />
              <h3>{t.payHeading}</h3>
            </div>
            <div className="qr-container">
              <img src={qrImage} alt="Payment QR Code" className="qr-image" />
              <div className="upi-id-display">
                <span className="upi-label">{t.upiLabel}</span>
                <span className="upi-value">{t.upiId}</span>
              </div>
              <p className="qr-caption">{t.qrCaption}</p>
            </div>
            <div className="payment-steps">
              <h4>{t.stepsTitle}</h4>
              <ol className="steps-list">
                {t.steps.map((step, i) => (
                  <li key={i}>
                    <CheckCircle2 size={16} className="step-icon" />
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="whatsapp-submission">
              <div className="whatsapp-box">
                <Send size={24} className="wa-icon" />
                <div>
                  <h4>{t.waTitle}</h4>
                  <p>{t.waDesc}</p>
                  <p className="wa-number-display">{t.waNumber}</p>
                </div>
              </div>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary wa-btn">
                {t.waBtnText}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Fees;
