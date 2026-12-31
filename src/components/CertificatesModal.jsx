import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  ImagePlus,
  Link2,
  Plus,
  RefreshCw,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { parseLinkedInCertText } from '../utils/certSync';

export default function CertificatesModal({
  open,
  onClose,
  certificates,
  certPhotos,
  feedUrl,
  syncStatus,
  onSaveFeedUrl,
  onSyncNow,
  onAttachPhoto,
  onAddCertificates,
  onDeleteCertificate,
}) {
  const [showDrawer, setShowDrawer] = useState(false);
  const [drawerTab, setDrawerTab] = useState('linkedin');
  const [linkedinText, setLinkedinText] = useState('');
  const [feedInput, setFeedInput] = useState(feedUrl || '');
  const [lightbox, setLightbox] = useState(null);
  const [copiedId, setCopiedId] = useState('');
  const [form, setForm] = useState({
    title: '',
    issuer: '',
    date: '',
    credentialId: '',
    category: 'Certification',
    credentialUrl: '',
    description: '',
    skills: '',
    image: '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    setFeedInput(feedUrl || '');
  }, [feedUrl]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (lightbox) setLightbox(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, lightbox, onClose]);

  if (!open) return null;

  const parsedPreview = linkedinText.trim() ? parseLinkedInCertText(linkedinText) : [];

  const readImageFile = (file, cb) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (PNG, JPG, or WebP).');
      return;
    }
    if (file.size > 2.5 * 1024 * 1024) {
      setError('Image is larger than 2.5 MB. Please choose a smaller screenshot/photo.');
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = () => cb(reader.result);
    reader.readAsDataURL(file);
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.issuer.trim()) {
      setError('Please enter at least the certificate title and issuer.');
      return;
    }
    const newCert = {
      id: `custom-${Date.now()}`,
      title: form.title.trim(),
      issuer: form.issuer.trim(),
      date: form.date.trim() || '2026',
      credentialId: form.credentialId.trim(),
      category: form.category.trim() || 'Certification',
      badge: 'NEW',
      skills: form.skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      credentialUrl: form.credentialUrl.trim(),
      description: form.description.trim(),
      image: form.image,
      isCustom: true,
    };
    onAddCertificates([newCert]);
    setForm({
      title: '',
      issuer: '',
      date: '',
      credentialId: '',
      category: 'Certification',
      credentialUrl: '',
      description: '',
      skills: '',
      image: '',
    });
    setError('');
    setShowDrawer(false);
  };

  const handleLinkedInImport = (e) => {
    e.preventDefault();
    if (parsedPreview.length === 0) {
      setError(
        'Could not detect a certificate. Copy the text from LinkedIn (Title, Issuer, and "Issued ...") and paste it above.'
      );
      return;
    }
    onAddCertificates(parsedPreview);
    setLinkedinText('');
    setError('');
    setShowDrawer(false);
  };

  const handleFeedSave = async (e) => {
    e.preventDefault();
    setError('');
    onSaveFeedUrl(feedInput.trim());
    await onSyncNow(feedInput.trim());
  };

  const copyText = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId(''), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-sheet cert-modal-sheet" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close certificates gallery">
          <X size={18} />
        </button>

        <div className="cert-modal-head">
          <div>
            <span className="eyebrow eyebrow-accent">
              LICENSES &amp; CERTIFICATIONS · {certificates.length} VERIFIED
            </span>
            <h3 className="cert-modal-title">
              Verified <em>Certificates</em>
            </h3>
          </div>

          <button
            type="button"
            className={`pill-link cert-add-btn ${showDrawer ? 'is-open' : ''}`}
            onClick={() => setShowDrawer((v) => !v)}
          >
            {showDrawer ? <X size={15} /> : <Plus size={15} />}
            <span>{showDrawer ? 'Close' : 'Add / Sync Certificate'}</span>
          </button>
        </div>

        {/* Drawer: Paste from LinkedIn | Manual Upload | Auto-Sync Feed */}
        {showDrawer && (
          <div className="cert-form">
            <div className="cert-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={drawerTab === 'linkedin'}
                className={`cert-tab ${drawerTab === 'linkedin' ? 'active' : ''}`}
                onClick={() => {
                  setDrawerTab('linkedin');
                  setError('');
                }}
              >
                <Sparkles size={13} /> Paste from LinkedIn
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={drawerTab === 'manual'}
                className={`cert-tab ${drawerTab === 'manual' ? 'active' : ''}`}
                onClick={() => {
                  setDrawerTab('manual');
                  setError('');
                }}
              >
                <Plus size={13} /> Add with Photo
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={drawerTab === 'sync'}
                className={`cert-tab ${drawerTab === 'sync' ? 'active' : ''}`}
                onClick={() => {
                  setDrawerTab('sync');
                  setError('');
                }}
              >
                <RefreshCw size={13} /> Auto-Sync Feed
              </button>
            </div>

            {drawerTab === 'linkedin' && (
              <form onSubmit={handleLinkedInImport} style={{ display: 'grid', gap: 14 }}>
                <p className="cert-hint">
                  Because LinkedIn blocks direct automatic scraping behind login walls, just copy
                  your new certificate block from LinkedIn&apos;s <strong>Licenses &amp; certifications</strong>{' '}
                  page and paste it below — it auto-parses everything and increments the count!
                </p>

                <div className="editorial-field">
                  <label htmlFor="li-paste">Paste LinkedIn Certificate Text</label>
                  <textarea
                    id="li-paste"
                    rows={5}
                    placeholder={'Python for Data Science (Elite)\nNPTEL\nIssued Aug 2026\nCredential ID NPTEL26...'}
                    value={linkedinText}
                    onChange={(e) => setLinkedinText(e.target.value)}
                    style={{
                      minHeight: 110,
                      border: '1px solid var(--line)',
                      borderRadius: 10,
                      padding: 12,
                      background: 'rgba(3,3,3,0.5)',
                    }}
                  />
                </div>

                {parsedPreview.length > 0 && (
                  <div className="cert-detected-box">
                    Detected <strong>{parsedPreview.length}</strong> certificate(s):{' '}
                    {parsedPreview.map((c) => `${c.title} (${c.issuer})`).join(' · ')}
                  </div>
                )}

                {error && <p className="cert-error">{error}</p>}

                <div>
                  <button type="submit" className="pill-link">
                    Import &amp; Update Count <Check size={15} />
                  </button>
                </div>
              </form>
            )}

            {drawerTab === 'manual' && (
              <form onSubmit={handleManualSubmit} style={{ display: 'grid', gap: 14 }}>
                <div className="cert-form-grid">
                  <div className="editorial-field">
                    <label htmlFor="cert-title">Certificate Title *</label>
                    <input
                      id="cert-title"
                      type="text"
                      placeholder="e.g. AWS Cloud Foundations"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                    />
                  </div>

                  <div className="editorial-field">
                    <label htmlFor="cert-issuer">Issued By *</label>
                    <input
                      id="cert-issuer"
                      type="text"
                      placeholder="e.g. Coursera / Forage / NPTEL"
                      value={form.issuer}
                      onChange={(e) => setForm({ ...form, issuer: e.target.value })}
                    />
                  </div>

                  <div className="editorial-field">
                    <label htmlFor="cert-date">Date / Year</label>
                    <input
                      id="cert-date"
                      type="text"
                      placeholder="e.g. Dec 2026"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                    />
                  </div>

                  <div className="editorial-field">
                    <label htmlFor="cert-id">Credential ID (Optional)</label>
                    <input
                      id="cert-id"
                      type="text"
                      placeholder="e.g. NPTEL26CS..."
                      value={form.credentialId}
                      onChange={(e) => setForm({ ...form, credentialId: e.target.value })}
                    />
                  </div>

                  <div className="editorial-field">
                    <label htmlFor="cert-url">Credential Link (Optional)</label>
                    <input
                      id="cert-url"
                      type="url"
                      placeholder="https://..."
                      value={form.credentialUrl}
                      onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })}
                    />
                  </div>

                  <div className="editorial-field">
                    <label htmlFor="cert-skills">Skills (comma separated)</label>
                    <input
                      id="cert-skills"
                      type="text"
                      placeholder="Python, SQL, Cloud"
                      value={form.skills}
                      onChange={(e) => setForm({ ...form, skills: e.target.value })}
                    />
                  </div>
                </div>

                <div className="editorial-field">
                  <label htmlFor="cert-desc">Short Description (Optional)</label>
                  <input
                    id="cert-desc"
                    type="text"
                    placeholder="What skills or tools this certificate covers..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                  />
                </div>

                <div className="cert-upload-row">
                  <label className="cert-file-label">
                    <ImagePlus size={16} />
                    <span>
                      {form.image
                        ? 'Change Certificate Photo'
                        : 'Upload Certificate Photo (JPG/PNG)'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        readImageFile(e.target.files?.[0], (dataUrl) =>
                          setForm((prev) => ({ ...prev, image: dataUrl }))
                        )
                      }
                      hidden
                    />
                  </label>

                  {form.image && (
                    <div className="cert-preview-mini">
                      <img src={form.image} alt="Selected certificate preview" />
                    </div>
                  )}
                </div>

                {error && <p className="cert-error">{error}</p>}

                <div>
                  <button type="submit" className="pill-link">
                    Save Certificate <Check size={15} />
                  </button>
                </div>
              </form>
            )}

            {drawerTab === 'sync' && (
              <form onSubmit={handleFeedSave} style={{ display: 'grid', gap: 14 }}>
                <p className="cert-hint">
                  Connect a public <strong>Google Sheet</strong> (<em>File → Share → Publish to web → CSV</em>)
                  with columns <code>title, issuer, date, credentialId, skills, credentialUrl, image</code>{' '}
                  or a <strong>GitHub Raw JSON</strong> link. Every time you add a row there, the
                  portfolio auto-syncs on load and increments the count without editing code!
                </p>

                <div className="editorial-field">
                  <label htmlFor="feed-url">Remote CSV / JSON Feed URL</label>
                  <input
                    id="feed-url"
                    type="url"
                    placeholder="https://docs.google.com/spreadsheets/d/.../pub?output=csv"
                    value={feedInput}
                    onChange={(e) => setFeedInput(e.target.value)}
                  />
                </div>

                {syncStatus && <p className="cert-hint" style={{ color: 'var(--accent)' }}>{syncStatus}</p>}

                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <button type="submit" className="pill-link">
                    <Link2 size={14} /> Save &amp; Sync Feed
                  </button>
                  <button
                    type="button"
                    className="mini-action"
                    onClick={() => onSyncNow(feedInput.trim())}
                  >
                    <RefreshCw size={12} /> Sync Now
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {error && !showDrawer && (
          <p className="cert-error" style={{ marginBottom: 16 }}>
            {error}
          </p>
        )}

        {/* Certificates Gallery Grid */}
        <div className="cert-grid">
          {certificates.map((cert, i) => {
            const photoSrc = certPhotos[cert.id] || cert.image || '';
            const credKey = `cred-${cert.id}`;

            return (
              <article key={cert.id} className="cert-card">
                <div
                  className={`cert-photo-frame ${photoSrc ? 'clickable' : ''}`}
                  onClick={() => photoSrc && setLightbox({ ...cert, photoSrc })}
                  role={photoSrc ? 'button' : undefined}
                  tabIndex={photoSrc ? 0 : undefined}
                  onKeyDown={(e) => {
                    if (photoSrc && (e.key === 'Enter' || e.key === ' ')) {
                      setLightbox({ ...cert, photoSrc });
                    }
                  }}
                >
                  {photoSrc ? (
                    <img src={photoSrc} alt={cert.title} className="cert-photo" />
                  ) : (
                    <div className="cert-placeholder">
                      <div className="cert-placeholder-ring">
                        <Award size={26} />
                      </div>
                      <span className="cert-placeholder-code">
                        {cert.badge || `CERT // 0${i + 1}`}
                      </span>
                      <span className="cert-placeholder-sub">{cert.issuer}</span>
                      <label className="cert-inline-upload">
                        <ImagePlus size={13} />
                        <span>Upload Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          hidden
                          onChange={(e) =>
                            readImageFile(e.target.files?.[0], (dataUrl) =>
                              onAttachPhoto(cert.id, dataUrl)
                            )
                          }
                        />
                      </label>
                    </div>
                  )}

                  <span className="cert-cat-badge">{cert.category}</span>
                </div>

                <div className="cert-body">
                  <div className="cert-meta-top">
                    <span className="cert-issuer">{cert.issuer}</span>
                    <span className="cert-date">{cert.date}</span>
                  </div>

                  <h4 className="cert-title">{cert.title}</h4>

                  {cert.credentialId && (
                    <button
                      type="button"
                      className="cert-id-row"
                      onClick={() => copyText(cert.credentialId, credKey)}
                      title="Click to copy Credential ID"
                    >
                      <span>ID: {cert.credentialId}</span>
                      {copiedId === credKey ? <Check size={11} /> : <Copy size={11} />}
                    </button>
                  )}

                  {cert.description && <p className="cert-desc">{cert.description}</p>}

                  {cert.skills?.length > 0 && (
                    <div className="cert-skill-row">
                      {cert.skills.map((s) => (
                        <span key={s} className="work-tag" style={{ fontSize: '0.64rem' }}>
                          {s}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="cert-actions">
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mini-action"
                      >
                        LinkedIn Credential <ArrowUpRight size={12} />
                      </a>
                    )}
                    {photoSrc && (
                      <label className="mini-action" style={{ cursor: 'pointer' }}>
                        <ImagePlus size={11} /> Photo
                        <input
                          type="file"
                          accept="image/*"
                          hidden
                          onChange={(e) =>
                            readImageFile(e.target.files?.[0], (dataUrl) =>
                              onAttachPhoto(cert.id, dataUrl)
                            )
                          }
                        />
                      </label>
                    )}
                    {cert.isCustom && (
                      <button
                        type="button"
                        className="mini-action cert-delete-btn"
                        onClick={() => onDeleteCertificate(cert.id)}
                        title="Delete certificate"
                      >
                        <Trash2 size={12} />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Lightbox Preview */}
        {lightbox && (
          <div className="cert-lightbox" onClick={() => setLightbox(null)}>
            <button
              className="modal-close"
              style={{ top: 24, right: 24 }}
              onClick={() => setLightbox(null)}
              aria-label="Close full image"
            >
              <X size={20} />
            </button>
            <img
              src={lightbox.photoSrc}
              alt={lightbox.title}
              className="cert-lightbox-img"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="cert-lightbox-caption">
              <strong>{lightbox.title}</strong> · {lightbox.issuer}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
