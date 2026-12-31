import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { FiExternalLink, FiFileText, FiX, FiAward } from 'react-icons/fi';

interface Certification {
  title: string;
  subtitle: string;
  issuer: string;
  badgeImage?: string;
  certificateImage?: string;
  certId?: string;
  year: string;
  badge: string;
  url?: string;
}

const certifications: Certification[] = [
  {
    title: 'Oracle Certified Professional',
    subtitle: 'Java SE 17 Developer',
    issuer: 'Oracle',
    year: '2024',
    badge: 'Professional',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=E9F42F867EFDD7AFC7BD7DFA01D8698C3ED7486282BB51590039B81D89397CAE',
  },
  {
    title: 'Data Analytics Essentials',
    subtitle: 'Cisco Networking Academy',
    issuer: 'Cisco',
    badgeImage: '/cisco-badge.png',
    certificateImage: '/cisco-certificate.jpg',
    year: 'Dec 2025',
    badge: 'Analytics',
    url: 'https://www.credly.com/badges/6e010f8d-5df9-41b9-b7a2-942559206f08',
  },
  {
    title: 'Data Science with Python',
    subtitle: 'Wipro TalentNext',
    issuer: 'Wipro',
    certificateImage: '/wipro-certificate.jpg',
    certId: 'TNext-SE-2026-DS_261300050',
    year: 'Jul–Oct 2026',
    badge: 'Data Science',
  },
];

function CertificateModal({
  cert,
  onClose,
}: {
  cert: Certification;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#0b0604]/85 backdrop-blur-sm"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ type: 'spring', duration: 0.45 }}
        className="relative z-10 w-full max-w-4xl bg-[#1a100b] border border-[#dfbf98]/30 overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#dfbf98]/15">
          <div>
            <p className="eyebrow mb-1">
              {cert.issuer} · {cert.year}
            </p>
            <h3 className="font-editorial text-2xl text-[#f4ece3]">
              {cert.title}
            </h3>
            {cert.certId && (
              <p className="text-[11px] font-mono text-[#a89585] mt-0.5">
                Cert ID: {cert.certId}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-[#120b08] border border-[#dfbf98]/25 hover:border-[#dfbf98] flex items-center justify-center text-[#c4b2a1] hover:text-[#dfbf98] transition-all cursor-pointer flex-shrink-0"
            aria-label="Close certificate preview"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 md:p-6 overflow-y-auto flex items-center justify-center bg-[#120b08]">
          <img
            src={cert.certificateImage}
            alt={`${cert.title} Certificate`}
            className="max-h-[68vh] w-auto shadow-xl object-contain border border-[#dfbf98]/20"
          />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 px-6 py-4 border-t border-[#dfbf98]/15 bg-[#120b08]">
          {cert.url && (
            <a
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial-outline no-underline !py-2.5 !px-5"
            >
              <FiExternalLink className="w-3.5 h-3.5" />
              Verify Credential
            </a>
          )}
          <a
            href={cert.certificateImage}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial-primary no-underline !py-2.5 !px-5"
          >
            <FiExternalLink className="w-3.5 h-3.5" />
            Open Full Image
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const handleCardClick = (cert: Certification) => {
    if (cert.url) {
      window.open(cert.url, '_blank', 'noopener,noreferrer');
    } else if (cert.certificateImage) {
      setSelectedCert(cert);
    }
  };

  return (
    <section
      id="certifications"
      className="section-padding relative"
      style={{
        background: '#120b08',
        borderTop: '1px solid rgba(223, 191, 152, 0.1)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="eyebrow mb-4">( Credentials )</p>
          <h2 className="section-title">
            My <span className="italic gold-text font-normal">Certifications</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -5 }}
              onClick={() => handleCardClick(cert)}
              className="editorial-card p-8 flex flex-col items-center text-center gap-5 relative overflow-hidden group cursor-pointer"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-[#dfbf98] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

              {/* Emblem or verified badge image */}
              <div className="relative">
                {cert.badgeImage ? (
                  <div className="w-24 h-24 overflow-hidden flex items-center justify-center p-1 border border-[#dfbf98]/30 bg-[#120b08]">
                    <img
                      src={cert.badgeImage}
                      alt={`${cert.title} Verified Badge`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="w-24 h-24 flex items-center justify-center border border-[#dfbf98]/30 bg-[#120b08] text-[#dfbf98]">
                    <FiAward className="w-9 h-9" />
                  </div>
                )}
                <span className="absolute -top-2.5 -right-3 px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.14em] uppercase bg-[#dfbf98] text-[#120b08] whitespace-nowrap">
                  {cert.badge}
                </span>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#dfbf98] mb-2">
                  {cert.issuer} · {cert.year}
                </p>
                <h3 className="font-editorial text-2xl font-medium text-[#f4ece3] mb-1">
                  {cert.title}
                </h3>
                <p className="text-sm text-[#a89585] font-light">{cert.subtitle}</p>
                {cert.certId && (
                  <p className="text-[11px] font-mono text-[#8f7d6e] mt-2">
                    ID: {cert.certId}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 mt-auto pt-4 border-t border-[#dfbf98]/12 w-full">
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[10px] tracking-[0.14em] uppercase border border-[#dfbf98]/40 text-[#dfbf98] hover:bg-[#dfbf98] hover:text-[#120b08] no-underline transition-colors"
                  >
                    Verify Badge
                    <FiExternalLink className="w-3 h-3" />
                  </a>
                )}
                {cert.certificateImage && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCert(cert);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[10px] tracking-[0.14em] uppercase border border-[#dfbf98]/22 text-[#d9c7b5] hover:border-[#dfbf98] hover:text-[#dfbf98] bg-transparent cursor-pointer transition-colors"
                  >
                    <FiFileText className="w-3 h-3" />
                    View Certificate
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && selectedCert.certificateImage && (
          <CertificateModal
            cert={selectedCert}
            onClose={() => setSelectedCert(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
