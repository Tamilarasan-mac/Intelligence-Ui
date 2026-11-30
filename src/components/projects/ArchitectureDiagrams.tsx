import * as React from 'react'

/**
 * Architecture diagrams for the four featured projects.
 * Original SVG visualizations representing actual architectures —
 * no copyrighted system symbols, no proprietary artwork.
 */

interface DiagramProps {
  accent: string
  className?: string
}

/* ───── PROJECT 01 — FCMS MODULAR BACKEND ─────
   9 domain modules, tenant isolation, JWT, PostgreSQL, React dashboard */
export function FCMSArchitecture({ accent, className }: DiagramProps) {
  const modules = [
    { x: 40, y: 160, label: 'FINANCIAL' },
    { x: 260, y: 160, label: 'LOAN' },
    { x: 480, y: 160, label: 'COLLECTIONS' },
    { x: 40, y: 250, label: 'ACCOUNTING' },
    { x: 260, y: 250, label: 'REPORTING' },
    { x: 480, y: 250, label: 'AUTH / RBAC' },
    { x: 40, y: 340, label: 'TENANT ISOLATION' },
    { x: 260, y: 340, label: 'SCHEDULER' },
    { x: 480, y: 340, label: 'EXPORT' },
  ]

  return (
    <div className={className}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 700 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Finance & Collection Management System modular backend architecture"
      >
        <defs>
          <marker id="arrow-f" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 Z" fill={accent} />
          </marker>
        </defs>

        {/* Client */}
        <rect x="20" y="40" width="150" height="70" rx="8" fill="#0b1220" stroke={accent} strokeWidth="2" />
        <text x="95" y="55" fill={accent} fontFamily="monospace" fontSize="11" fontWeight="700" textAnchor="middle">
          REACT DASHBOARD
        </text>
        <text x="95" y="72" fill="#cbd5e1" fontSize="10" textAnchor="middle">Client layer</text>

        {/* API Gateway */}
        <rect x="230" y="40" width="110" height="70" rx="8" fill="#0b1220" stroke={accent} strokeWidth="2" />
        <text x="285" y="55" fill={accent} fontFamily="monospace" fontSize="11" fontWeight="700" textAnchor="middle">
          API GATEWAY
        </text>
        <text x="285" y="72" fill="#cbd5e1" fontSize="10" textAnchor="middle">routing · validation</text>

        {/* Security */}
        <rect x="400" y="40" width="130" height="70" rx="8" fill="#0b1220" stroke={accent} strokeWidth="2" />
        <text x="465" y="55" fill={accent} fontFamily="monospace" fontSize="11" fontWeight="700" textAnchor="middle">
          SPRING SECURITY + JWT
        </text>
        <text x="465" y="72" fill="#cbd5e1" fontSize="10" textAnchor="middle">access · refresh tokens</text>

        {/* Connections client → gateway → security */}
        <path d="M 170 75 L 230 75" stroke={accent} strokeOpacity="0.6" strokeWidth="2" markerEnd="url(#arrow-f)" />
        <path d="M 340 75 L 400 75" stroke={accent} strokeOpacity="0.6" strokeWidth="2" markerEnd="url(#arrow-f)" />

        {/* Security → each module */}
        {modules.map((m) => (
          <path
            key={m.label}
            d={`M 465 110 Q ${m.x + 75} 135 ${m.x + 75} ${m.y + 10}`}
            stroke={accent}
            strokeOpacity="0.35"
            strokeWidth="1.5"
            markerEnd="url(#arrow-f)"
            fill="none"
          />
        ))}

        {/* Module cards */}
        {modules.map((m) => (
          <g key={m.label}>
            <rect x={m.x} y={m.y} width="200" height="60" rx="6" fill="#0c1422" stroke={accent} strokeWidth="1" strokeOpacity="0.5" />
            <text x={m.x + 100} y={m.y + 22} fill={accent} fontFamily="monospace" fontSize="10" fontWeight="700" textAnchor="middle">
              {m.label}
            </text>
            <text x={m.x + 100} y={m.y + 38} fill="#64748b" fontSize="9" textAnchor="middle">domain module</text>
          </g>
        ))}

        {/* Database */}
        <rect x="260" y="440" width="180" height="50" rx="10" fill="#0b1220" stroke={accent} strokeWidth="2" />
        <text x="350" y="456" fill={accent} fontFamily="monospace" fontSize="11" fontWeight="700" textAnchor="middle">
          POSTGRESQL + FLYWAY
        </text>
        <text x="350" y="474" fill="#cbd5e1" fontSize="10" textAnchor="middle">immutable journal · BigDecimal</text>

        {/* Modules → DB */}
        {modules.map((m) => (
          <path
            key={`db-${m.label}`}
            d={`M ${m.x + 100} ${m.y + 60} Q 350 390 350 440`}
            stroke={accent}
            strokeOpacity="0.25"
            strokeWidth="1"
            fill="none"
          />
        ))}

        {/* Label */}
        <text x="350" y="505" fill="#94a3b8" fontSize="11" textAnchor="middle" fontFamily="monospace">
          Modular monolith · tenant_id scoping · Hibernate filters · 9 domain modules
        </text>
      </svg>
    </div>
  )
}

/* ───── PROJECT 02 — RAG DOCUMENT PROCESSING ─────
   Ingestion → Tika → chunking → Ollama embeddings → pgvector HNSW → retrieval → LLM → MCP */
export function RAGArchitecture({ accent, className }: DiagramProps) {
  const stages = [
    { x: 40, y: 180, w: 150, h: 70, label: 'DOCUMENT INGESTION', sub: 'PDF · DOCX · TXT' },
    { x: 230, y: 180, w: 150, h: 70, label: 'APACHE TIKA', sub: 'text extraction' },
    { x: 420, y: 180, w: 150, h: 70, label: 'TEXT CHUNKING', sub: 'overlap windows' },
    { x: 40, y: 310, w: 150, h: 70, label: 'OLLAMA EMBEDDINGS', sub: 'vector per chunk' },
    { x: 230, y: 310, w: 150, h: 70, label: 'POSTGRESQL pgvector', sub: 'HNSW index' },
    { x: 420, y: 310, w: 150, h: 70, label: 'SEMANTIC SEARCH', sub: 'top-5 retrieval' },
    { x: 230, y: 440, w: 150, h: 70, label: 'CONTEXT-ONLY LLM', sub: 'source-cited answers' },
    { x: 420, y: 440, w: 150, h: 70, label: 'MCP SERVER', sub: 'search · Q&A tools' },
  ]

  return (
    <div className={className}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 700 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Document Intelligence RAG + MCP pipeline architecture"
      >
        <defs>
          <marker id="arr-r" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 Z" fill={accent} />
          </marker>
        </defs>

        {/* Horizontal flow: ingestion → tika → chunking */}
        <path d="M 190 215 L 230 215" stroke={accent} strokeOpacity="0.7" strokeWidth="2" markerEnd="url(#arr-r)" />
        <path d="M 380 215 L 420 215" stroke={accent} strokeOpacity="0.7" strokeWidth="2" markerEnd="url(#arr-r)" />

        {/* Chunking → embeddings (curved down) */}
        <path d="M 495 250 Q 495 285 230 310" stroke={accent} strokeOpacity="0.5" strokeWidth="2" markerEnd="url(#arr-r)" fill="none" />

        {/* Embeddings → pgvector → search */}
        <path d="M 190 345 L 230 345" stroke={accent} strokeOpacity="0.7" strokeWidth="2" markerEnd="url(#arr-r)" />
        <path d="M 380 345 L 420 345" stroke={accent} strokeOpacity="0.7" strokeWidth="2" markerEnd="url(#arr-r)" />

        {/* Search → LLM (curved down) */}
        <path d="M 495 380 Q 495 415 230 440" stroke={accent} strokeOpacity="0.5" strokeWidth="2" markerEnd="url(#arr-r)" fill="none" />

        {/* LLM → MCP */}
        <path d="M 380 475 L 420 475" stroke={accent} strokeOpacity="0.7" strokeWidth="2" markerEnd="url(#arr-r)" />

        {stages.map((s) => (
          <g key={s.label}>
            <rect x={s.x} y={s.y} width={s.w} height={s.h} rx="8" fill="#0b1220" stroke={accent} strokeWidth="2" />
            <text x={s.x + s.w / 2} y={s.y + 24} fill={accent} fontFamily="monospace" fontSize="10" fontWeight="700" textAnchor="middle">
              {s.label}
            </text>
            <text x={s.x + s.w / 2} y={s.y + 42} fill="#cbd5e1" fontSize="10" textAnchor="middle">{s.sub}</text>
            <text x={s.x + s.w / 2} y={s.y + 58} fill="#64748b" fontSize="9" textAnchor="middle">RAG stage</text>
          </g>
        ))}

        {/* External: Claude Desktop */}
        <rect x="520" y="40" width="140" height="70" rx="8" fill="#0b1220" stroke={accent} strokeWidth="2" />
        <text x="590" y="55" fill={accent} fontFamily="monospace" fontSize="11" fontWeight="700" textAnchor="middle">
          CLAUDE DESKTOP
        </text>
        <text x="590" y="72" fill="#cbd5e1" fontSize="10" textAnchor="middle">MCP client</text>
        <path d="M 570 475 Q 620 475 620 100 L 620 75" stroke={accent} strokeOpacity="0.4" strokeWidth="2" markerEnd="url(#arr-r)" fill="none" />

        {/* User query */}
        <rect x="20" y="40" width="130" height="70" rx="8" fill="#0b1220" stroke={accent} strokeWidth="2" />
        <text x="85" y="55" fill={accent} fontFamily="monospace" fontSize="11" fontWeight="700" textAnchor="middle">
          USER QUERY
        </text>
        <text x="85" y="72" fill="#cbd5e1" fontSize="10" textAnchor="middle">context-grounded</text>
        <path d="M 150 75 Q 230 150 495 215" stroke={accent} strokeOpacity="0.3" strokeWidth="2" fill="none" markerEnd="url(#arr-r)" />

        <text x="350" y="505" fill="#94a3b8" fontSize="11" textAnchor="middle" fontFamily="monospace">
          pgvector HNSW · top-5 retrieval · MCP search & Q&A · source filename + chunk citations
        </text>
      </svg>
    </div>
  )
}

/* ───── PROJECT 03 — AI AUTOMATION PLATFORM ─────
   n8n → OpenAI GPT-4.1 → WhatsApp / Telegram → webhooks */
export function AutomationArchitecture({ accent, className }: DiagramProps) {
  return (
    <div className={className}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 700 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="AI messaging automation platform architecture"
      >
        <defs>
          <marker id="arr-a" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 Z" fill={accent} />
          </marker>
        </defs>

        {/* n8n workflow engine */}
        <rect x="20" y="130" width="170" height="100" rx="10" fill="#0b1220" stroke={accent} strokeWidth="2" />
        <text x="105" y="150" fill={accent} fontFamily="monospace" fontSize="12" fontWeight="700" textAnchor="middle">
          n8n WORKFLOW ENGINE
        </text>
        <text x="105" y="170" fill="#cbd5e1" fontSize="10" textAnchor="middle">webhook triggers · nodes</text>
        <text x="105" y="190" fill="#64748b" fontSize="10" textAnchor="middle">Simple Memory context</text>

        {/* OpenAI */}
        <rect x="260" y="130" width="180" height="100" rx="10" fill="#0b1220" stroke={accent} strokeWidth="2" />
        <text x="350" y="150" fill={accent} fontFamily="monospace" fontSize="12" fontWeight="700" textAnchor="middle">
          OPENAI GPT-4.1
        </text>
        <text x="350" y="170" fill="#cbd5e1" fontSize="10" textAnchor="middle">generated responses</text>
        <text x="350" y="190" fill="#64748b" fontSize="10" textAnchor="middle">prompt engineering</text>

        {/* WhatsApp */}
        <rect x="490" y="90" width="190" height="90" rx="10" fill="#0b1220" stroke={accent} strokeWidth="2" />
        <text x="585" y="110" fill={accent} fontFamily="monospace" fontSize="12" fontWeight="700" textAnchor="middle">
          WHATSAPP BUSINESS
        </text>
        <text x="585" y="130" fill="#cbd5e1" fontSize="10" textAnchor="middle">Cloud API · AI assistant</text>
        <text x="585" y="150" fill="#64748b" fontSize="10" textAnchor="middle">incoming message filter</text>

        {/* Telegram */}
        <rect x="490" y="230" width="190" height="90" rx="10" fill="#0b1220" stroke={accent} strokeWidth="2" />
        <text x="585" y="250" fill={accent} fontFamily="monospace" fontSize="12" fontWeight="700" textAnchor="middle">
          TELEGRAM BOT API
        </text>
        <text x="585" y="270" fill="#cbd5e1" fontSize="10" textAnchor="middle">AI chatbot · replies</text>

        {/* Meta webhooks */}
        <rect x="260" y="280" width="180" height="90" rx="10" fill="#0b1220" stroke={accent} strokeWidth="2" />
        <text x="350" y="300" fill={accent} fontFamily="monospace" fontSize="12" fontWeight="700" textAnchor="middle">
          META WEBHOOKS
        </text>
        <text x="350" y="320" fill="#cbd5e1" fontSize="10" textAnchor="middle">incoming-message routing</text>

        {/* Connections */}
        <path d="M 190 180 L 260 180" stroke={accent} strokeOpacity="0.7" strokeWidth="2" markerEnd="url(#arr-a)" />
        <path d="M 440 180 L 490 135" stroke={accent} strokeOpacity="0.7" strokeWidth="2" markerEnd="url(#arr-a)" fill="none" />
        <path d="M 440 180 L 490 275" stroke={accent} strokeOpacity="0.7" strokeWidth="2" markerEnd="url(#arr-a)" fill="none" />
        <path d="M 190 230 Q 260 280 350 330" stroke={accent} strokeOpacity="0.5" strokeWidth="2" fill="none" markerEnd="url(#arr-a)" />

        {/* Customers */}
        <circle cx="105" cy="400" r="20" fill={accent} strokeOpacity="0.8" />
        <text x="105" y="405" fill="#0b1220" fontSize="11" fontWeight="700" textAnchor="middle">USER</text>
        <path d="M 105 420 Q 130 350 230 325" stroke={accent} strokeOpacity="0.4" strokeWidth="2" fill="none" markerEnd="url(#arr-a)" />

        <text x="350" y="500" fill="#94a3b8" fontSize="11" textAnchor="middle" fontFamily="monospace">
          WhatsApp AI assistant · Telegram AI chatbot · webhook-driven · customer support prompts
        </text>
      </svg>
    </div>
  )
}

/* ───── PROJECT 04 — SPRING CLOUD MICROSERVICES ─────
   API Gateway → Eureka → User/Order Services → OpenFeign → Docker Compose */
export function MicroservicesArchitecture({ accent, className }: DiagramProps) {
  return (
    <div className={className}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 700 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Spring Cloud microservices architecture"
      >
        <defs>
          <marker id="arr-m" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 Z" fill={accent} />
          </marker>
        </defs>

        {/* Client */}
        <rect x="20" y="40" width="130" height="70" rx="8" fill="#0b1220" stroke={accent} strokeWidth="2" />
        <text x="85" y="55" fill={accent} fontFamily="monospace" fontSize="11" fontWeight="700" textAnchor="middle">
          CLIENT APPS
        </text>
        <text x="85" y="72" fill="#cbd5e1" fontSize="10" textAnchor="middle">web · mobile</text>

        {/* API Gateway */}
        <rect x="200" y="40" width="150" height="70" rx="8" fill="#0b1220" stroke={accent} strokeWidth="2" />
        <text x="275" y="55" fill={accent} fontFamily="monospace" fontSize="11" fontWeight="700" textAnchor="middle">
          API GATEWAY
        </text>
        <text x="275" y="72" fill="#cbd5e1" fontSize="10" textAnchor="middle">request routing</text>

        {/* Eureka */}
        <rect x="400" y="40" width="150" height="70" rx="8" fill="#0b1220" stroke={accent} strokeWidth="2" />
        <text x="475" y="55" fill={accent} fontFamily="monospace" fontSize="11" fontWeight="700" textAnchor="middle">
          EUREKA DISCOVERY
        </text>
        <text x="475" y="72" fill="#cbd5e1" fontSize="10" textAnchor="middle">service registration</text>

        {/* User Service */}
        <rect x="40" y="190" width="160" height="120" rx="10" fill="#0b1220" stroke={accent} strokeWidth="2" />
        <text x="120" y="210" fill={accent} fontFamily="monospace" fontSize="11" fontWeight="700" textAnchor="middle">
          USER SERVICE
        </text>
        <text x="120" y="230" fill="#cbd5e1" fontSize="10" textAnchor="middle">user management domain</text>
        <rect x="70" y="255" width="100" height="30" rx="4" fill="#0c1422" stroke={accent} strokeWidth="1" />
        <text x="120" y="272" fill={accent} fontSize="10" textAnchor="middle">PostgreSQL</text>

        {/* Order Service */}
        <rect x="300" y="190" width="160" height="120" rx="10" fill="#0b1220" stroke={accent} strokeWidth="2" />
        <text x="380" y="210" fill={accent} fontFamily="monospace" fontSize="11" fontWeight="700" textAnchor="middle">
          ORDER SERVICE
        </text>
        <text x="380" y="230" fill="#cbd5e1" fontSize="10" textAnchor="middle">order processing domain</text>
        <rect x="330" y="255" width="100" height="30" rx="4" fill="#0c1422" stroke={accent} strokeWidth="1" />
        <text x="380" y="272" fill={accent} fontSize="10" textAnchor="middle">PostgreSQL</text>

        {/* Actuator */}
        <rect x="520" y="190" width="160" height="120" rx="10" fill="#0b1220" stroke={accent} strokeWidth="2" />
        <text x="600" y="210" fill={accent} fontFamily="monospace" fontSize="11" fontWeight="700" textAnchor="middle">
          SPRING BOOT ACTUATOR
        </text>
        <text x="600" y="230" fill="#cbd5e1" fontSize="10" textAnchor="middle">health-check endpoints</text>

        {/* Connections */}
        <path d="M 150 75 L 200 75" stroke={accent} strokeOpacity="0.7" strokeWidth="2" markerEnd="url(#arr-m)" />
        <path d="M 350 75 L 400 75" stroke={accent} strokeOpacity="0.7" strokeWidth="2" markerEnd="url(#arr-m)" />
        <path d="M 275 110 Q 275 160 120 250" stroke={accent} strokeOpacity="0.6" strokeWidth="2" fill="none" markerEnd="url(#arr-m)" />
        <path d="M 275 110 Q 275 160 380 250" stroke={accent} strokeOpacity="0.6" strokeWidth="2" fill="none" markerEnd="url(#arr-m)" />

        {/* OpenFeign between services */}
        <path d="M 200 250 Q 275 250 300 250" stroke={accent} strokeOpacity="0.5" strokeWidth="2" fill="none" markerEnd="url(#arr-m)" />
        <text x="250" y="238" fill="#64748b" fontSize="10" textAnchor="middle">OpenFeign</text>

        {/* Docker Compose */}
        <rect x="200" y="360" width="300" height="100" rx="10" fill="#0c1422" stroke={accent} strokeWidth="2" strokeDasharray="6 4" />
        <text x="350" y="378" fill={accent} fontFamily="monospace" fontSize="11" fontWeight="700" textAnchor="middle">
          DOCKER COMPOSE
        </text>
        <text x="350" y="398" fill="#cbd5e1" fontSize="10" textAnchor="middle">multi-container local deployment</text>
        <text x="350" y="418" fill="#64748b" fontSize="10" textAnchor="middle">health-check-based startup sequencing</text>
        <path d="M 120 310 Q 120 350 200 360" stroke={accent} strokeOpacity="0.5" strokeWidth="2" fill="none" markerEnd="url(#arr-m)" />
        <path d="M 460 310 Q 460 350 500 360" stroke={accent} strokeOpacity="0.5" strokeWidth="2" fill="none" markerEnd="url(#arr-m)" />

        <text x="350" y="495" fill="#94a3b8" fontSize="11" textAnchor="middle" fontFamily="monospace">
          Spring Cloud · Eureka discovery · OpenFeign inter-service calls · Actuator health · Docker Compose
        </text>
      </svg>
    </div>
  )
}

export const ARCHITECTURE_DIAGRAMS: Record<string, React.ComponentType<DiagramProps>> = {
  finance: FCMSArchitecture,
  document: RAGArchitecture,
  automation: AutomationArchitecture,
  microservices: MicroservicesArchitecture,
}
