'use client'
import { motion } from 'framer-motion'

const A = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
}

const videos = [
  {
    id: '1DKmcIg2yvdjMPw8jq2bjgRLcidtppHbo',
    title: 'UGC oglas — dodatak ishrani',
    desc: 'Vertikalni oglas za dodatak ishrani u UGC formatu, za Reels i Stories.',
  },
  {
    id: '1YMWEqZt-Upn9nwbOuEHbFVJKhwZQ7uk0',
    title: 'UGC oglas — obuća',
    desc: 'Vertikalni oglas za obuću u UGC formatu, za Reels i Stories.',
  },
  {
    id: '1iVEsNLQykvZzPptn4tKFlyIDVtMi5zGR',
    title: 'Oglas sa AI likom — softver',
    desc: 'AI lik iz gomile papira prelazi u digitalnu kancelariju: e-fakture, e-otpremnice i e-arhiva.',
  },
]

export default function VideoWork() {
  return (
    <section id="video" style={{ background: 'var(--paper)', padding: '80px 24px', borderTop: '1px solid var(--paper-3)' }}>
      <div style={{ maxWidth: 920, margin: '0 auto' }}>
        <motion.div {...A}>
          <p className="eyebrow">Video oglasi</p>
          <h2 className="section-title">Video radovi</h2>
        </motion.div>

        <div className="grid-3col" style={{ marginTop: 32, marginBottom: 32 }}>
          {videos.map((v, i) => (
            <motion.div
              key={v.id}
              {...A}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              style={{ minWidth: 0 }}
            >
              <div className="card" style={{ padding: 12, height: '100%' }}>
                <iframe
                  className="video-frame"
                  src={`https://drive.google.com/file/d/${v.id}/preview`}
                  title={v.title}
                  loading="lazy"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
                <h3
                  style={{
                    fontFamily: 'var(--font-display), Cinzel, serif',
                    fontWeight: 800,
                    fontSize: 16,
                    lineHeight: 1.35,
                    margin: '14px 0 8px',
                  }}
                >
                  {v.title}
                </h3>
                <p style={{ fontSize: 13, lineHeight: 1.7, color: 'var(--ink-2)', marginBottom: 12 }}>
                  {v.desc}
                </p>
                <span className="pill-outline" style={{ borderColor: 'var(--ink-3)' }}>Koncept za portfolio</span>
              </div>
            </motion.div>
          ))}
        </div>

        <a
          href="https://drive.google.com/drive/folders/1A2x7pAiOrLwM-384GsKFA8XL08kjGR5O"
          target="_blank"
          rel="noopener noreferrer"
          className="pill-red"
          style={{ padding: '12px 24px', textDecoration: 'none' }}
        >
          Pogledaj sve radove ↗
        </a>
      </div>
    </section>
  )
}
