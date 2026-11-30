import * as React from 'react'

/**
 * Premium project artwork — original SVG "game cover art" representing
 * software engineering concepts. No copyrighted PlayStation/Sony assets,
 * no gaming imagery, no external image dependencies.
 */

interface ArtworkProps {
  className?: string
  accent: string
}

/* ───── PROJECT 01 — FINANCE & COLLECTION ─────
   Vault + ledger + double-entry accounting motifs */
export function FinanceArtwork({ className, accent }: ArtworkProps) {
  return (
    <div
      className={className}
      style={{
        background:
          'linear-gradient(135deg, rgba(59,130,246,0.15) 0%, rgba(59,130,246,0.05) 100%)',
        border: `1px solid ${accent}40`,
      } as React.CSSProperties}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="finGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.9" />
            <stop offset="100%" stopColor={accent} stopOpacity="0.45" />
          </linearGradient>
        </defs>
        {/* Vault body */}
        <rect x="40" y="70" width="120" height="100" rx="12" fill="#101828" stroke={accent} strokeWidth="2" />
        <rect x="52" y="82" width="96" height="12" rx="6" fill={accent} />
        <rect x="52" y="100" width="96" height="10" rx="5" fill="#1c2536" stroke={accent} strokeOpacity="0.4" />
        <rect x="52" y="116" width="96" height="10" rx="5" fill="#1c2536" stroke={accent} strokeOpacity="0.4" />
        {/* Ledger lines */}
        <line x1="64" y1="140" x2="136" y2="140" stroke={accent} strokeOpacity="0.3" strokeWidth="1" />
        <line x1="64" y1="152" x2="128" y2="152" stroke={accent} strokeOpacity="0.3" strokeWidth="1" />
        <line x1="64" y1="164" x2="144" y2="164" stroke={accent} strokeOpacity="0.3" strokeWidth="1" />
        {/* Vault door handle */}
        <circle cx="148" cy="120" r="4" fill={accent} />
        {/* Security shard accents */}
        <path d="M 70 70 L 90 45 L 110 70 Z" fill={accent} strokeOpacity="0.6" />
        <path d="M 130 70 L 150 45 L 170 70 Z" fill={accent} strokeOpacity="0.4" />
        <circle cx="100" cy="30" r="3" fill={accent} strokeOpacity="0.5" />
      </svg>
    </div>
  )
}

/* ───── PROJECT 02 — DOCUMENT INTELLIGENCE (RAG & MCP) ─────
   Document + vector embeddings + neural retrieval motifs */
export function DocumentArtwork({ className, accent }: ArtworkProps) {
  return (
    <div
      className={className}
      style={{
        background:
          'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(99,102,241,0.05) 100%)',
        border: `1px solid ${accent}40`,
      } as React.CSSProperties}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="docGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.9" />
            <stop offset="100%" stopColor={accent} stopOpacity="0.45" />
          </linearGradient>
        </defs>
        {/* Document pages */}
        <rect x="56" y="52" width="88" height="112" rx="10" fill="#0b0f19" stroke={accent} strokeWidth="2" />
        <rect x="64" y="60" width="12" height="8" rx="2" fill={accent} />
        <rect x="64" y="72" width="20" height="6" rx="3" fill="#1c2536" strokeOpacity="0.3" />
        <rect x="64" y="82" width="32" height="6" rx="3" fill="#1c2536" strokeOpacity="0.3" />
        {/* Vector nodes + connections (RAG pipeline) */}
        <g stroke={accent} strokeOpacity="0.5" strokeWidth="1.5">
          <line x1="72" y1="110" x2="92" y2="132" />
          <line x1="92" y1="132" x2="112" y2="110" />
          <line x1="112" y1="110" x2="132" y2="132" />
          <line x1="82" y1="126" x2="102" y2="126" />
          <line x1="102" y1="126" x2="122" y2="126" />
        </g>
        <circle cx="72" cy="110" r="3" fill={accent} />
        <circle cx="92" cy="132" r="3" fill={accent} />
        <circle cx="112" cy="110" r="3" fill={accent} />
        <circle cx="132" cy="132" r="3" fill={accent} />
        <circle cx="82" cy="126" r="2.5" fill={accent} strokeOpacity="0.7" />
        <circle cx="102" cy="126" r="2.5" fill={accent} strokeOpacity="0.7" />
        <circle cx="122" cy="126" r="2.5" fill={accent} strokeOpacity="0.7" />
        {/* Semantic search spark */}
        <path d="M 160 70 L 172 84 L 160 84 L 172 70 Z" fill={accent} strokeOpacity="0.6" />
        <circle cx="166" cy="76" r="2" fill="white" />
      </svg>
    </div>
  )
}

/* ───── PROJECT 03 — AI AUTOMATION PLATFORM ─────
   Messaging bubbles + workflow arrows + AI brain motifs */
export function AutomationArtwork({ className, accent }: ArtworkProps) {
  return (
    <div
      className={className}
      style={{
        background:
          'linear-gradient(135deg, rgba(16,185,129,0.15) 0%, rgba(16,185,129,0.05) 100%)',
        border: `1px solid ${accent}40`,
      } as React.CSSProperties}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="autoGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.9" />
            <stop offset="100%" stopColor={accent} stopOpacity="0.45" />
          </linearGradient>
        </defs>
        {/* AI brain hub */}
        <circle cx="100" cy="72" r="18" fill={accent} />
        <circle cx="100" cy="72" r="12" fill="#0b0f19" stroke={accent} strokeWidth="1.5" />
        <path d="M 86 72 Q 100 58 114 72 Q 100 86 86 72" fill="none" stroke="white" strokeOpacity="0.3" strokeWidth="1.5" />
        {/* Message bubbles */}
        <rect x="44" y="104" width="52" height="24" rx="10" fill="#101828" stroke={accent} strokeWidth="1.5" strokeOpacity="0.6" />
        <rect x="52" y="112" width="20" height="6" rx="3" fill={accent} strokeOpacity="0.5" />
        <rect x="52" y="122" width="12" height="6" rx="3" fill="#1c2536" strokeOpacity="0.3" />
        <rect x="104" y="132" width="52" height="24" rx="10" fill="#0f172a" stroke={accent} strokeWidth="1.5" strokeOpacity="0.6" />
        <rect x="112" y="140" width="22" height="6" rx="3" fill={accent} strokeOpacity="0.5" />
        {/* Workflow arrows */}
        <path d="M 118 72 L 136 96 L 128 96 L 144 112" fill="none" stroke={accent} strokeWidth="2" strokeOpacity="0.7" />
        <path d="M 140 100 L 144 112 L 136 108" fill={accent} />
        <path d="M 82 72 L 64 96 L 72 96 L 56 112" fill="none" stroke={accent} strokeWidth="2" strokeOpacity="0.5" />
        <path d="M 60 100 L 56 112 L 68 108" fill={accent} strokeOpacity="0.5" />
        {/* n8n-style node dots */}
        {[44, 56, 68, 136, 148].map((x) => (
          <circle key={x} cx={x} cy={164} r={3} fill={accent} />
        ))}
      </svg>
    </div>
  )
}

/* ───── PROJECT 04 — MICROSERVICES ─────
   Service nodes, API gateway, Docker container motifs */
export function MicroservicesArtwork({ className, accent }: ArtworkProps) {
  return (
    <div
      className={className}
      style={{
        background:
          'linear-gradient(135deg, rgba(245,158,11,0.15) 0%, rgba(245,158,11,0.05) 100%)',
        border: `1px solid ${accent}40`,
      } as React.CSSProperties}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="microGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.9" />
            <stop offset="100%" stopColor={accent} stopOpacity="0.45" />
          </linearGradient>
        </defs>
        {/* API Gateway */}
        <rect x="80" y="48" width="40" height="28" rx="6" fill={accent} />
        <rect x="88" y="56" width="24" height="4" rx="2" fill="#0b0f19" />
        {/* Service containers */}
        <rect x="28" y="100" width="46" height="64" rx="8" fill="#0f172a" stroke={accent} strokeWidth="1.5" strokeOpacity="0.7" />
        <rect x="28" y="100" width="46" height="14" rx="8" fill="#1c2536" />
        <rect x="36" y="110" width="12" height="6" rx="3" fill={accent} strokeOpacity="0.6" />
        <rect x="36" y="120" width="20" height="6" rx="3" fill="#1c2536" strokeOpacity="0.4" />
        <rect x="126" y="100" width="46" height="64" rx="8" fill="#0f172a" stroke={accent} strokeWidth="1.5" strokeOpacity="0.7" />
        <rect x="126" y="100" width="46" height="14" rx="8" fill="#1c2536" />
        <rect x="134" y="110" width="12" height="6" rx="3" fill={accent} strokeOpacity="0.6" />
        <rect x="134" y="120" width="20" height="6" rx="3" fill="#1c2536" strokeOpacity="0.4" />
        {/* Connections */}
        <g stroke={accent} strokeOpacity="0.5" strokeWidth="1.5">
          <line x1="100" y1="76" x2="51" y2="100" />
          <line x1="100" y1="76" x2="149" y2="100" />
          <line x1="100" y1="76" x2="100" y2="128" />
        </g>
        <circle cx="51" cy="100" r="2.5" fill={accent} />
        <circle cx="149" cy="100" r="2.5" fill={accent} />
        <circle cx="100" cy="128" r="2.5" fill={accent} />
        {/* Docker-ish whales/tiny crate */}
        <rect x="92" y="168" width="16" height="12" rx="3" fill="#1c2536" stroke={accent} strokeOpacity="0.5" />
        <rect x="96" y="174" width="8" height="3" rx="1.5" fill={accent} strokeOpacity="0.6" />
      </svg>
    </div>
  )
}

export const PROJECT_ARTWORK: Record<string, React.ComponentType<{ className?: string }>> = {
  finance: (props) => <FinanceArtwork {...props} accent="#3B82F6" />,
  document: (props) => <DocumentArtwork {...props} accent="#6366F1" />,
  automation: (props) => <AutomationArtwork {...props} accent="#10B981" />,
  microservices: (props) => <MicroservicesArtwork {...props} accent="#F59E0B" />,
}
