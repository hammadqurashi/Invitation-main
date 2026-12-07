import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';

interface ContactPerson {
  role: string;
  name: string;
  phoneDisplay: string;
  telHref: string;
  whatsappHref: string;
}

const CONTACTS: ContactPerson[] = [
  {
    role: "Groom's Family",
    name: 'Mr. Farook Hassan',
    phoneDisplay: '+94 77 123 4567',
    telHref: 'tel:+94771234567',
    whatsappHref: 'https://wa.me/94771234567',
  },
  {
    role: "Bride's Family",
    name: 'Mr. Rizwan Kareem',
    phoneDisplay: '+94 77 987 6543',
    telHref: 'tel:+94779876543',
    whatsappHref: 'https://wa.me/94779876543',
  },
];

export const ContactSection: React.FC = () => {
  return (
    <section
      style={{
        padding: '20px 16px',
        borderRadius: 20,
        background: 'linear-gradient(180deg, #FFFFFF 0%, #FFFBF2 100%)',
        border: '1px solid rgba(212, 175, 55, 0.35)',
        boxShadow: '0 10px 28px -14px rgba(143, 107, 30, 0.16)',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 14 }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '4px 12px',
            borderRadius: 9999,
            background: '#FFFDF6',
            border: '1px solid rgba(212, 175, 55, 0.35)',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#9A721E',
            marginBottom: 8,
          }}
        >
          <Phone size={12} />
          Contact Information
        </div>

        <h3
          className="font-serif-luxury"
          style={{
            margin: 0,
            fontSize: 23,
            fontWeight: 700,
            color: '#2A2118',
          }}
        >
          For Directions &amp; Enquiries
        </h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {CONTACTS.map((person) => (
          <div
            key={person.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              padding: '12px 13px',
              borderRadius: 14,
              background: '#FFFDF8',
              border: '1px solid rgba(212, 175, 55, 0.3)',
            }}
          >
            <div style={{ textAlign: 'left' }}>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#9A721E',
                }}
              >
                {person.role}
              </div>
              <div
                className="font-serif-luxury"
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#2A2118',
                  lineHeight: 1.2,
                  marginTop: 2,
                }}
              >
                {person.name}
              </div>
              <div style={{ fontSize: 12.5, color: '#6E5F4E', marginTop: 2 }}>
                {person.phoneDisplay}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexShrink: 0 }}>
              <a
                href={person.telHref}
                aria-label={`Call ${person.name}`}
                className="btn-outline-gold"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textDecoration: 'none',
                }}
              >
                <Phone size={15} />
              </a>
              <a
                href={person.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${person.name}`}
                className="btn-gold"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textDecoration: 'none',
                }}
              >
                <MessageCircle size={15} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
