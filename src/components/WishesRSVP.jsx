import React, { useEffect, useState } from 'react';
import { Heart, Send, Sparkles, CheckCircle2, MessageCircle } from 'lucide-react';
import { COUPLE, INITIAL_WISHES } from '../data/weddingData';

const STORAGE_KEY = 'royal-dreamscape-wishes-v1';
const WHATSAPP_NUMBER = '919080113014';

export function WishesRSVP() {
  const [wishes, setWishes] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch {}
    return INITIAL_WISHES;
  });

  const [name, setName] = useState('');
  const [attending, setAttending] = useState('Both Ceremonies');
  const [guests, setGuests] = useState('2');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [burst, setBurst] = useState(false);
  const [lastWaUrl, setLastWaUrl] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {}
  }, [wishes]);

  const buildWhatsAppUrl = (entry) => {
    const text = [
      `✨ *Wedding RSVP & Blessing* ✨`,
      `For: ${COUPLE.groom} & ${COUPLE.bride}`,
      ``,
      `👤 *From:* ${entry.name}`,
      `🎉 *Attending:* ${entry.attending}`,
      entry.attending !== 'Sending Blessings' ? `👨‍👩‍👧 *Guests:* ${entry.guests}` : null,
      `💌 *Blessing / Message:*`,
      entry.message,
      ``,
      `Sent from the Wedding Invitation Website`,
    ]
      .filter((line) => line !== null)
      .join('\n');

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (sending) return;
    const cleanName = name.trim();
    const cleanMsg = message.trim();
    if (!cleanName || !cleanMsg) return;

    const entry = {
      id: `w-${Date.now()}`,
      name: cleanName,
      attending,
      guests: attending === 'Sending Blessings' ? '—' : guests,
      message: cleanMsg,
      ts: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const waUrl = buildWhatsAppUrl(entry);
    setLastWaUrl(waUrl);
    setSending(true);

    // Show animatic magical loader briefly before launching WhatsApp & adding blessing
    window.setTimeout(() => {
      setWishes((prev) => [entry, ...prev]);
      setSending(false);
      setName('');
      setMessage('');
      setSavedNotice(true);
      setBurst(true);
      window.setTimeout(() => setBurst(false), 1800);

      // Redirect guest to WhatsApp chat pre-filled with RSVP to 9080113014
      const opened = window.open(waUrl, '_blank', 'noopener,noreferrer');
      if (!opened) {
        // Fallback hint button stays visible right inside the success card
      }
    }, 1350);
  };

  return (
    <section className="wishes section" id="rsvp">
      {burst && (
        <div className="confetti-burst" aria-hidden="true">
          {Array.from({ length: 28 }, (_, i) => (
            <i key={i} style={{ '--i': i }} />
          ))}
        </div>
      )}

      <div className="events-heading reveal">
        <div className="eyebrow">RSVP &amp; Guestbook</div>
        <h2 className="display-title">
          Send your <em>blessings</em>
        </h2>
        <p>
          Confirm your presence and send your warm wishes straight to our WhatsApp &amp;
          guestbook.
        </p>
      </div>

      <div className="wishes-layout">
        <form className={`rsvp-card reveal ${sending ? 'is-sending' : ''}`} onSubmit={handleSubmit}>
          {/* Animatic Submit Loader Overlay */}
          {sending && (
            <div className="rsvp-loader-overlay" role="status" aria-live="polite">
              <div className="rsvp-loader-rings" aria-hidden="true">
                <span className="r-ring r1" />
                <span className="r-ring r2" />
                <Heart size={24} className="r-heart" />
              </div>
              <strong>Sealing your blessing with love…</strong>
              <small>Opening WhatsApp to send your RSVP</small>
            </div>
          )}

          <div className="rsvp-card-head">
            <Heart size={18} />
            <span>Your RSVP &amp; Wish</span>
          </div>

          <label className="field">
            <span>Your Name</span>
            <input
              type="text"
              required
              maxLength={60}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Karthik & Family"
            />
          </label>

          <div className="field-row">
            <label className="field">
              <span>Attending</span>
              <select value={attending} onChange={(e) => setAttending(e.target.value)}>
                <option value="Both Ceremonies">Both Ceremonies</option>
                <option value="Betrothal Only">Betrothal (10 Feb)</option>
                <option value="Wedding Only">Wedding (11 Feb)</option>
                <option value="Sending Blessings">Sending Blessings from Afar</option>
              </select>
            </label>

            {attending !== 'Sending Blessings' && (
              <label className="field field-small">
                <span>Guests</span>
                <select value={guests} onChange={(e) => setGuests(e.target.value)}>
                  {['1', '2', '3', '4', '5+'].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>

          <label className="field">
            <span>Blessing or Message</span>
            <textarea
              rows={4}
              required
              maxLength={280}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your heartfelt wishes for Ajeeth & Vaishnavi..."
            />
          </label>

          <button type="submit" className="gold-button rsvp-submit" disabled={sending}>
            <Send size={15} /> Send RSVP to WhatsApp
          </button>

          {savedNotice && (
            <div className="rsvp-success" role="status">
              <CheckCircle2 size={16} />
              <div className="rsvp-success-body">
                <span>Blessing added! Ready to send on WhatsApp.</span>
                {lastWaUrl && (
                  <a
                    href={lastWaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rsvp-wa-retry"
                  >
                    <MessageCircle size={13} /> Open WhatsApp
                  </a>
                )}
              </div>
            </div>
          )}
        </form>

        <div className="wishes-wall reveal" aria-label="Guest blessings">
          <div className="wishes-wall-head">
            <Sparkles size={15} />
            <span>
              {wishes.length} Heartfelt {wishes.length === 1 ? 'Wish' : 'Wishes'}
            </span>
          </div>
          <div className="wishes-list">
            {wishes.map((w) => (
              <article className="wish-item" key={w.id}>
                <p className="wish-quote">“{w.message}”</p>
                <div className="wish-footer">
                  <div>
                    <strong>{w.name}</strong>
                    <span className="wish-badge">{w.attending}</span>
                  </div>
                  <small>{w.ts}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
