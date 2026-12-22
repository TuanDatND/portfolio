"use client";

import type { ProjectId } from "@/data/portfolio";

interface Props {
  projectId: ProjectId;
  className?: string;
}

export function ArchitectureDiagram({ projectId, className = "" }: Props) {
  switch (projectId) {
    case "memora":
      return (
        <svg
          viewBox="0 0 680 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-label="Memora 4-Microservice Architecture"
        >
          <defs>
            <linearGradient id="mem-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#89AACC" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#4E85BF" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* subtle background grid */}
          <g stroke="rgba(255,255,255,0.045)" strokeWidth="1">
            <path d="M0 90 H680 M0 180 H680 M0 270 H680" />
            <path d="M170 0 V360 M340 0 V360 M510 0 V360" />
          </g>

          {/* 4-Microservices Boundary Frame */}
          <rect
            x="16"
            y="16"
            width="454"
            height="328"
            rx="16"
            fill="rgba(14,22,36,0.45)"
            stroke="rgba(137,170,204,0.28)"
            strokeDasharray="5 4"
          />
          <text x="30" y="34" fill="#89AACC" fontSize="9.5" fontFamily="monospace">
            4 SPRING BOOT MICROSERVICES (JAVA 25)
          </text>

          {/* Service 1: api-gateway :8080 */}
          <rect
            x="30"
            y="142"
            width="132"
            height="68"
            rx="12"
            fill="rgba(16,26,44,0.95)"
            stroke="rgba(137,170,204,0.7)"
            strokeWidth="1.2"
          />
          <text x="96" y="164" textAnchor="middle" fill="#89AACC" fontSize="9" fontFamily="monospace">
            SERVICE · :8080
          </text>
          <text x="96" y="181" textAnchor="middle" fill="#f5f5f5" fontSize="11.5" fontWeight="600" fontFamily="monospace">
            api-gateway
          </text>
          <text x="96" y="198" textAnchor="middle" fill="#9ca3af" fontSize="9" fontFamily="monospace">
            SSE · Rate Limit
          </text>

          {/* Gateway -> knowledge-api & chat-service */}
          <path d="M162 162 L212 96" stroke="url(#mem-line)" strokeWidth="1.5" />
          <polygon points="208,94 216,91 214,100" fill="#89AACC" />

          <path d="M162 190 L212 260" stroke="url(#mem-line)" strokeWidth="1.5" />
          <polygon points="208,262 216,265 214,256" fill="#89AACC" />

          {/* Service 2: knowledge-api :8081 */}
          <rect
            x="216"
            y="50"
            width="156"
            height="72"
            rx="12"
            fill="rgba(16,26,44,0.95)"
            stroke="rgba(137,170,204,0.75)"
            strokeWidth="1.2"
          />
          <text x="294" y="70" textAnchor="middle" fill="#89AACC" fontSize="9" fontFamily="monospace">
            SERVICE · :8081
          </text>
          <text x="294" y="88" textAnchor="middle" fill="#f5f5f5" fontSize="11.5" fontWeight="600" fontFamily="monospace">
            knowledge-api
          </text>
          <text x="294" y="106" textAnchor="middle" fill="#9ca3af" fontSize="9" fontFamily="monospace">
            Outbox · Hybrid RRF
          </text>

          {/* Service 3: document-processor :8083 */}
          <rect
            x="216"
            y="148"
            width="156"
            height="68"
            rx="12"
            fill="rgba(16,26,44,0.95)"
            stroke="rgba(137,170,204,0.7)"
            strokeWidth="1.2"
          />
          <text x="294" y="168" textAnchor="middle" fill="#89AACC" fontSize="9" fontFamily="monospace">
            SERVICE · :8083
          </text>
          <text x="294" y="185" textAnchor="middle" fill="#f5f5f5" fontSize="11" fontWeight="600" fontFamily="monospace">
            document-processor
          </text>
          <text x="294" y="202" textAnchor="middle" fill="#9ca3af" fontSize="9" fontFamily="monospace">
            Kafka · PDFBox · Embed
          </text>

          {/* Kafka arrow: knowledge-api -> document-processor */}
          <path d="M294 122 V144" stroke="#f5a05a" strokeWidth="1.4" strokeDasharray="3 2" />
          <polygon points="290,142 294,148 298,142" fill="#f5a05a" />
          <text x="303" y="138" fill="#f5a05a" fontSize="8.5" fontFamily="monospace">
            Kafka (DLT)
          </text>

          {/* Service 4: chat-service :8082 */}
          <rect
            x="216"
            y="246"
            width="156"
            height="72"
            rx="12"
            fill="rgba(16,26,44,0.95)"
            stroke="rgba(137,170,204,0.75)"
            strokeWidth="1.2"
          />
          <text x="294" y="266" textAnchor="middle" fill="#89AACC" fontSize="9" fontFamily="monospace">
            SERVICE · :8082
          </text>
          <text x="294" y="284" textAnchor="middle" fill="#f5f5f5" fontSize="11.5" fontWeight="600" fontFamily="monospace">
            chat-service
          </text>
          <text x="294" y="302" textAnchor="middle" fill="#9ca3af" fontSize="9" fontFamily="monospace">
            RAG · SSE · Resilience4j
          </text>

          {/* Internal Hybrid Search: chat-service -> knowledge-api (curved left-inner) */}
          <path
            d="M372 268 H434 V102 H372"
            stroke="#86efac"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <polygon points="376,98 370,102 376,106" fill="#86efac" />
          <text x="441" y="186" fill="#86efac" fontSize="8.5" fontFamily="monospace" transform="rotate(-90 441 186)" textAnchor="middle">
            Internal Search (~61ms)
          </text>

          {/* RIGHT INFRASTRUCTURE COLUMN */}
          {/* Infra 1: PostgreSQL + pgvector */}
          <rect
            x="496"
            y="42"
            width="166"
            height="62"
            rx="12"
            fill="rgba(16,24,36,0.92)"
            stroke="rgba(255,255,255,0.2)"
          />
          <text x="579" y="66" textAnchor="middle" fill="#f5f5f5" fontSize="11" fontFamily="monospace">
            PostgreSQL 16
          </text>
          <text x="579" y="84" textAnchor="middle" fill="#89AACC" fontSize="9" fontFamily="monospace">
            pgvector HNSW + GIN
          </text>

          {/* Infra 2: MinIO + Kafka */}
          <rect
            x="496"
            y="120"
            width="166"
            height="58"
            rx="12"
            fill="rgba(16,24,36,0.92)"
            stroke="rgba(255,255,255,0.18)"
          />
          <text x="579" y="143" textAnchor="middle" fill="#f5f5f5" fontSize="11" fontFamily="monospace">
            MinIO (S3) + Kafka
          </text>
          <text x="579" y="161" textAnchor="middle" fill="#f5a05a" fontSize="9" fontFamily="monospace">
            Presigned · Outbox Bus
          </text>

          {/* Infra 3: Redis Cache & Rate Limit */}
          <rect
            x="496"
            y="194"
            width="166"
            height="58"
            rx="12"
            fill="rgba(16,24,36,0.92)"
            stroke="rgba(134,239,172,0.35)"
          />
          <text x="579" y="217" textAnchor="middle" fill="#f5f5f5" fontSize="11" fontFamily="monospace">
            Redis 7
          </text>
          <text x="579" y="235" textAnchor="middle" fill="#86efac" fontSize="9" fontFamily="monospace">
            Q&amp;A Cache (9ms) · Limit
          </text>

          {/* Infra 4: Gemini / Ollama */}
          <rect
            x="496"
            y="268"
            width="166"
            height="58"
            rx="12"
            fill="rgba(16,24,36,0.92)"
            stroke="rgba(137,170,204,0.4)"
          />
          <text x="579" y="291" textAnchor="middle" fill="#f5f5f5" fontSize="11" fontFamily="monospace">
            Gemini / Ollama
          </text>
          <text x="579" y="309" textAnchor="middle" fill="#89AACC" fontSize="9" fontFamily="monospace">
            Embed + Streaming LLM
          </text>

          {/* Connectors to Infra */}
          <path d="M372 72 H496" stroke="rgba(137,170,204,0.55)" strokeWidth="1.2" />
          <path d="M372 174 H482 V149 H496" stroke="rgba(245,160,90,0.55)" strokeWidth="1.2" />
          <path d="M372 186 H474 V73 H496" stroke="rgba(137,170,204,0.35)" strokeWidth="1.1" strokeDasharray="3 3" />
          <path d="M372 282 H482 V223 H496" stroke="rgba(134,239,172,0.55)" strokeWidth="1.2" />
          <path d="M372 297 H496" stroke="rgba(137,170,204,0.55)" strokeWidth="1.2" />
        </svg>
      );

    case "omnipos":
      return (
        <svg
          viewBox="0 0 480 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-label="OmniPOS Offline-First Architecture"
        >
          <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
            <path d="M0 105 H480 M0 210 H480 M0 315 H480" />
            <path d="M160 0 V420 M320 0 V420" />
          </g>

          {/* Tablet Node */}
          <rect x="36" y="42" width="196" height="96" rx="16" fill="rgba(20,24,34,0.9)" stroke="rgba(245,160,90,0.45)" />
          <text x="134" y="72" textAnchor="middle" fill="#f5f5f5" fontSize="12" fontFamily="monospace">Tablet POS (Offline-First)</text>
          <text x="134" y="92" textAnchor="middle" fill="#f5a05a" fontSize="10" fontFamily="monospace">React Native · SQLite</text>
          <text x="134" y="112" textAnchor="middle" fill="#9ca3af" fontSize="9.5" fontFamily="monospace">58 tables · UUID Idempotency</text>

          {/* Kotlin Printers */}
          <rect x="272" y="48" width="172" height="84" rx="14" fill="rgba(20,24,34,0.85)" stroke="rgba(255,255,255,0.2)" />
          <text x="358" y="76" textAnchor="middle" fill="#f5f5f5" fontSize="11" fontFamily="monospace">Kotlin Native Module</text>
          <text x="358" y="96" textAnchor="middle" fill="#9ca3af" fontSize="9.5" fontFamily="monospace">3x USB Thermal Printers</text>
          <text x="358" y="114" textAnchor="middle" fill="#89AACC" fontSize="9.5" fontFamily="monospace">Kitchen + Receipt</text>

          <path d="M232 90 H272" stroke="rgba(245,160,90,0.65)" strokeWidth="1.5" strokeDasharray="4 3" />

          {/* Sync Arrow */}
          <path d="M134 138 V192" stroke="#89AACC" strokeWidth="1.5" />
          <polygon points="130,192 134,200 138,192" fill="#89AACC" />
          <text x="148" y="172" fill="#89AACC" fontSize="9.5" fontFamily="monospace">Retry-safe Replay Sync</text>

          {/* Spring Boot Core */}
          <rect x="44" y="204" width="392" height="84" rx="16" fill="rgba(16,24,39,0.92)" stroke="rgba(137,170,204,0.55)" />
          <text x="240" y="232" textAnchor="middle" fill="#f5f5f5" fontSize="12" fontFamily="monospace">Spring Boot · Azure App Service</text>
          <text x="240" y="252" textAnchor="middle" fill="#89AACC" fontSize="10" fontFamily="monospace">Session → Order → Bill → Payment</text>
          <text x="240" y="270" textAnchor="middle" fill="#9ca3af" fontSize="9.5" fontFamily="monospace">Optimistic Lock · EntityGraph · RBAC · Audit Log</text>

          <path d="M240 288 V324" stroke="#89AACC" strokeWidth="1.5" />
          <polygon points="236,324 240,332 244,324" fill="#89AACC" />

          {/* Azure SQL */}
          <rect x="104" y="336" width="272" height="54" rx="12" fill="rgba(18,28,44,0.9)" stroke="rgba(137,170,204,0.4)" />
          <text x="240" y="359" textAnchor="middle" fill="#f5f5f5" fontSize="11.5" fontFamily="monospace">Azure SQL + Flyway</text>
          <text x="240" y="376" textAnchor="middle" fill="#86efac" fontSize="9.5" fontFamily="monospace">4,576 live invoices processed</text>
        </svg>
      );

    case "polaris":
      return (
        <svg
          viewBox="0 0 480 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-label="Polaris Control Plane Architecture"
        >
          <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
            <path d="M0 105 H480 M0 210 H480 M0 315 H480" />
            <path d="M160 0 V420 M320 0 V420" />
          </g>

          <rect x="64" y="38" width="352" height="68" rx="14" fill="rgba(16,24,39,0.9)" stroke="rgba(137,170,204,0.5)" />
          <text x="240" y="65" textAnchor="middle" fill="#f5f5f5" fontSize="12" fontFamily="monospace">Control Plane REST API (JWT)</text>
          <text x="240" y="85" textAnchor="middle" fill="#89AACC" fontSize="10" fontFamily="monospace">Desired-State Lifecycle · Pessimistic Quota Lock</text>

          <path d="M240 106 V142" stroke="#89AACC" strokeWidth="1.5" />
          <polygon points="236,142 240,150 244,142" fill="#89AACC" />

          <rect x="44" y="154" width="392" height="80" rx="14" fill="rgba(20,30,48,0.92)" stroke="rgba(137,170,204,0.65)" />
          <text x="240" y="182" textAnchor="middle" fill="#f5f5f5" fontSize="11.5" fontFamily="monospace">PostgreSQL Reconciliation Queue</text>
          <text x="240" y="201" textAnchor="middle" fill="#86efac" fontSize="10" fontFamily="monospace">FOR UPDATE SKIP LOCKED</text>
          <text x="240" y="219" textAnchor="middle" fill="#9ca3af" fontSize="9.5" fontFamily="monospace">Lease Heartbeats · Expired Recovery · Stale Fencing</text>

          {/* Fan out to workers */}
          <path d="M150 234 V276 M240 234 V276 M330 234 V276" stroke="#89AACC" strokeWidth="1.4" strokeDasharray="3 3" />

          <rect x="44" y="278" width="120" height="54" rx="10" fill="rgba(16,22,34,0.9)" stroke="rgba(255,255,255,0.2)" />
          <text x="104" y="301" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontFamily="monospace">Worker #1</text>
          <text x="104" y="318" textAnchor="middle" fill="#89AACC" fontSize="9" fontFamily="monospace">Docker SDK</text>

          <rect x="180" y="278" width="120" height="54" rx="10" fill="rgba(16,22,34,0.9)" stroke="rgba(255,255,255,0.2)" />
          <text x="240" y="301" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontFamily="monospace">Worker #2..9</text>
          <text x="240" y="318" textAnchor="middle" fill="#89AACC" fontSize="9" fontFamily="monospace">Zero Dup Claims</text>

          <rect x="316" y="278" width="120" height="54" rx="10" fill="rgba(16,22,34,0.9)" stroke="rgba(255,255,255,0.2)" />
          <text x="376" y="301" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontFamily="monospace">Worker #10</text>
          <text x="376" y="318" textAnchor="middle" fill="#89AACC" fontSize="9" fontFamily="monospace">50 Instances</text>

          <rect x="92" y="354" width="296" height="40" rx="20" fill="rgba(134,239,172,0.08)" stroke="rgba(134,239,172,0.35)" />
          <text x="240" y="378" textAnchor="middle" fill="#86efac" fontSize="10" fontFamily="monospace">20 reqs / 5 slots → 5 allocated · 0 over-alloc</text>
        </svg>
      );

    case "kitchen-hub":
      return (
        <svg
          viewBox="0 0 640 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-label="Kitchen Hub AWS Multi-AZ Architecture"
        >
          <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
            <path d="M0 85 H640 M0 170 H640 M0 255 H640" />
            <path d="M160 0 V340 M320 0 V340 M480 0 V340" />
          </g>

          {/* VPC Frame */}
          <rect x="164" y="26" width="448" height="288" rx="18" fill="rgba(14,22,34,0.55)" stroke="rgba(137,170,204,0.3)" strokeDasharray="6 4" />
          <text x="184" y="48" fill="#89AACC" fontSize="10" fontFamily="monospace">AWS VPC · Multi-AZ Public &amp; Private Subnets</text>

          {/* Route 53 */}
          <rect x="24" y="138" width="108" height="62" rx="12" fill="rgba(16,24,39,0.9)" stroke="rgba(137,170,204,0.5)" />
          <text x="78" y="164" textAnchor="middle" fill="#f5f5f5" fontSize="11" fontFamily="monospace">Route 53</text>
          <text x="78" y="182" textAnchor="middle" fill="#9ca3af" fontSize="9.5" fontFamily="monospace">DNS Routing</text>

          <path d="M132 169 H184" stroke="#89AACC" strokeWidth="1.5" />
          <polygon points="184,165 192,169 184,173" fill="#89AACC" />

          {/* ALB */}
          <rect x="194" y="138" width="96" height="62" rx="12" fill="rgba(16,24,39,0.9)" stroke="rgba(137,170,204,0.55)" />
          <text x="242" y="164" textAnchor="middle" fill="#f5f5f5" fontSize="11" fontFamily="monospace">AWS ALB</text>
          <text x="242" y="182" textAnchor="middle" fill="#89AACC" fontSize="9.5" fontFamily="monospace">Public Subnet</text>

          <path d="M290 155 L328 112 M290 183 L328 226" stroke="#89AACC" strokeWidth="1.4" />

          {/* EC2 ASG Nodes */}
          <rect x="330" y="76" width="132" height="72" rx="12" fill="rgba(20,30,48,0.92)" stroke="rgba(137,170,204,0.5)" />
          <text x="396" y="102" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontFamily="monospace">EC2 ASG · AZ-1</text>
          <text x="396" y="120" textAnchor="middle" fill="#89AACC" fontSize="9.5" fontFamily="monospace">Spring Boot Docker</text>
          <text x="396" y="135" textAnchor="middle" fill="#9ca3af" fontSize="9" fontFamily="monospace">20+ APIs · FEFO</text>

          <rect x="330" y="192" width="132" height="72" rx="12" fill="rgba(20,30,48,0.92)" stroke="rgba(137,170,204,0.5)" />
          <text x="396" y="218" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontFamily="monospace">EC2 ASG · AZ-2</text>
          <text x="396" y="236" textAnchor="middle" fill="#89AACC" fontSize="9.5" fontFamily="monospace">Spring Boot Docker</text>
          <text x="396" y="251" textAnchor="middle" fill="#9ca3af" fontSize="9" fontFamily="monospace">GitHub Actions CI/CD</text>

          <path d="M462 112 H494 M462 228 H494" stroke="#89AACC" strokeWidth="1.4" />

          {/* RDS & S3 */}
          <rect x="496" y="76" width="98" height="72" rx="12" fill="rgba(16,26,40,0.92)" stroke="rgba(134,239,172,0.45)" />
          <text x="545" y="104" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontFamily="monospace">RDS PG</text>
          <text x="545" y="122" textAnchor="middle" fill="#86efac" fontSize="9.5" fontFamily="monospace">Multi-AZ</text>

          <rect x="496" y="192" width="98" height="72" rx="12" fill="rgba(16,26,40,0.92)" stroke="rgba(255,255,255,0.22)" />
          <text x="545" y="218" textAnchor="middle" fill="#f5f5f5" fontSize="10.5" fontFamily="monospace">S3 + IAM</text>
          <text x="545" y="236" textAnchor="middle" fill="#9ca3af" fontSize="9.5" fontFamily="monospace">CloudWatch</text>
        </svg>
      );
  }
}
