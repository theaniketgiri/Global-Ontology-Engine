import './style.css'

// ============================================
// GLOBAL ONTOLOGY ENGINE — LANDING PAGE
// Monochrome Defense Aesthetic
// ============================================

// SVG Icons for defense visuals & UI
const SVG = {
  // Fighter jet silhouette
  jet: `<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M100 10 L180 50 L100 42 L20 50 Z" stroke-linejoin="round"/>
    <path d="M100 42 L100 90 L85 70 L100 75 L115 70 Z" stroke-linejoin="round"/>
    <path d="M60 48 L40 65 L50 50" stroke-linejoin="round"/>
    <path d="M140 48 L160 65 L150 50" stroke-linejoin="round"/>
    <line x1="100" y1="10" x2="100" y2="42"/>
  </svg>`,

  // Aircraft carrier
  carrier: `<svg viewBox="0 0 300 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 60 L40 40 L260 40 L280 60 L270 70 L30 70 Z" stroke-linejoin="round"/>
    <rect x="80" y="30" width="8" height="10" rx="1"/>
    <rect x="120" y="25" width="6" height="15" rx="1"/>
    <rect x="160" y="28" width="10" height="12" rx="1"/>
    <rect x="200" y="30" width="6" height="10" rx="1"/>
    <line x1="125" y1="15" x2="125" y2="25"/>
    <line x1="165" y1="18" x2="165" y2="28"/>
    <path d="M50 55 L250 55" stroke-dasharray="4 4"/>
  </svg>`,

  // Surveillance drone
  drone: `<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="60" cy="40" rx="15" ry="8"/>
    <line x1="45" y1="40" x2="10" y2="30"/>
    <line x1="75" y1="40" x2="110" y2="30"/>
    <circle cx="10" cy="30" r="8" stroke-dasharray="3 2"/>
    <circle cx="110" cy="30" r="8" stroke-dasharray="3 2"/>
    <line x1="45" y1="42" x2="20" y2="55"/>
    <line x1="75" y1="42" x2="100" y2="55"/>
    <circle cx="20" cy="55" r="6" stroke-dasharray="3 2"/>
    <circle cx="100" cy="55" r="6" stroke-dasharray="3 2"/>
    <circle cx="60" cy="40" r="3"/>
  </svg>`,

  // Satellite
  satellite: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
    <rect x="30" y="30" width="20" height="20" rx="2"/>
    <rect x="5" y="32" width="25" height="16" rx="1" stroke-dasharray="2 2"/>
    <rect x="50" y="32" width="25" height="16" rx="1" stroke-dasharray="2 2"/>
    <circle cx="40" cy="40" r="4"/>
    <line x1="40" y1="22" x2="40" y2="30"/>
    <circle cx="40" cy="18" r="4" stroke-dasharray="2 2"/>
  </svg>`,

  // Radar
  radar: `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
    <circle cx="30" cy="30" r="25" stroke-dasharray="4 3"/>
    <circle cx="30" cy="30" r="17" stroke-dasharray="3 3"/>
    <circle cx="30" cy="30" r="9" stroke-dasharray="2 3"/>
    <circle cx="30" cy="30" r="2"/>
    <line x1="30" y1="30" x2="48" y2="15"/>
  </svg>`,

  // Shield for defense
  shield: `<svg viewBox="0 0 40 48" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 2 L38 12 L38 28 Q38 40 20 46 Q2 40 2 28 L2 12 Z"/>
    <path d="M20 14 L26 20 L20 38 L14 20 Z" stroke-dasharray="2 2"/>
  </svg>`,

  // Globe for geopolitics
  globe: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="20"/>
    <ellipse cx="24" cy="24" rx="10" ry="20"/>
    <line x1="4" y1="24" x2="44" y2="24"/>
    <path d="M8 14 Q24 18 40 14" fill="none"/>
    <path d="M8 34 Q24 30 40 34" fill="none"/>
  </svg>`,

  // Chart for economics
  chart: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <polyline points="4,40 14,28 22,32 30,16 38,20 44,8" fill="none"/>
    <line x1="4" y1="44" x2="44" y2="44"/>
    <line x1="4" y1="4" x2="4" y2="44"/>
    <circle cx="14" cy="28" r="2"/>
    <circle cx="30" cy="16" r="2"/>
    <circle cx="44" cy="8" r="2"/>
  </svg>`,

  // Chip for technology
  chip: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <rect x="12" y="12" width="24" height="24" rx="2"/>
    <rect x="18" y="18" width="12" height="12" rx="1"/>
    <line x1="16" y1="4" x2="16" y2="12"/>
    <line x1="24" y1="4" x2="24" y2="12"/>
    <line x1="32" y1="4" x2="32" y2="12"/>
    <line x1="16" y1="36" x2="16" y2="44"/>
    <line x1="24" y1="36" x2="24" y2="44"/>
    <line x1="32" y1="36" x2="32" y2="44"/>
    <line x1="4" y1="16" x2="12" y2="16"/>
    <line x1="4" y1="24" x2="12" y2="24"/>
    <line x1="4" y1="32" x2="12" y2="32"/>
    <line x1="36" y1="16" x2="44" y2="16"/>
    <line x1="36" y1="24" x2="44" y2="24"/>
    <line x1="36" y1="32" x2="44" y2="32"/>
  </svg>`,

  // Leaf for climate
  leaf: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 40 Q8 8 40 8 Q40 40 8 40 Z"/>
    <path d="M8 40 Q20 28 40 8" fill="none"/>
    <path d="M18 34 Q22 26 32 18" fill="none" stroke-dasharray="2 2"/>
  </svg>`,

  // People for society
  people: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="12" r="6"/>
    <path d="M12 40 Q12 26 24 26 Q36 26 36 40"/>
    <circle cx="10" cy="16" r="4" opacity="0.5"/>
    <path d="M2 38 Q2 28 10 28 Q14 28 16 30" opacity="0.5"/>
    <circle cx="38" cy="16" r="4" opacity="0.5"/>
    <path d="M46 38 Q46 28 38 28 Q34 28 32 30" opacity="0.5"/>
  </svg>`,

  // Lock for security
  lock: `<svg viewBox="0 0 40 48" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="20" width="32" height="24" rx="3"/>
    <path d="M12 20 L12 14 Q12 4 20 4 Q28 4 28 14 L28 20" fill="none"/>
    <circle cx="20" cy="32" r="3"/>
    <line x1="20" y1="35" x2="20" y2="40"/>
  </svg>`,

  // Database for ingestion
  database: `<svg viewBox="0 0 40 48" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="20" cy="10" rx="16" ry="6"/>
    <line x1="4" y1="10" x2="4" y2="38"/>
    <line x1="36" y1="10" x2="36" y2="38"/>
    <ellipse cx="20" cy="38" rx="16" ry="6"/>
    <path d="M4 24 Q20 30 36 24" fill="none" stroke-dasharray="2 2"/>
  </svg>`,

  // Network for ontology
  network: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="5"/>
    <circle cx="8" cy="10" r="3"/>
    <circle cx="40" cy="10" r="3"/>
    <circle cx="8" cy="38" r="3"/>
    <circle cx="40" cy="38" r="3"/>
    <line x1="21" y1="20" x2="10" y2="12"/>
    <line x1="27" y1="20" x2="38" y2="12"/>
    <line x1="21" y1="28" x2="10" y2="36"/>
    <line x1="27" y1="28" x2="38" y2="36"/>
  </svg>`,

  // Brain for AI
  brain: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 4 Q36 4 36 16 Q42 18 42 26 Q42 34 34 36 Q34 44 24 44 Q14 44 14 36 Q6 34 6 26 Q6 18 12 16 Q12 4 24 4 Z" fill="none"/>
    <path d="M24 12 Q28 16 24 24 Q20 32 24 40" fill="none" stroke-dasharray="2 2"/>
    <line x1="16" y1="20" x2="32" y2="20" stroke-dasharray="2 2"/>
    <line x1="14" y1="30" x2="34" y2="30" stroke-dasharray="2 2"/>
  </svg>`,

  // Monitor for UI
  monitor: `<svg viewBox="0 0 48 40" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="44" height="30" rx="2"/>
    <line x1="16" y1="36" x2="32" y2="36"/>
    <line x1="24" y1="32" x2="24" y2="36"/>
    <line x1="8" y1="18" x2="20" y2="18" stroke-dasharray="2 2"/>
    <rect x="8" y="8" width="14" height="6" rx="1" stroke-dasharray="2 2"/>
    <rect x="26" y="8" width="14" height="16" rx="1" stroke-dasharray="2 2"/>
  </svg>`,

  // Logo mark
  logoMark: `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.5">
    <polygon points="16,2 30,10 30,22 16,30 2,22 2,10"/>
    <polygon points="16,8 24,12 24,20 16,24 8,20 8,12" stroke-dasharray="2 2"/>
    <circle cx="16" cy="16" r="3"/>
  </svg>`,

  // Arrow right
  arrowRight: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.5" width="16" height="16">
    <line x1="4" y1="12" x2="20" y2="12"/>
    <polyline points="14,6 20,12 14,18"/>
  </svg>`,
}

// ============================================
// Build the page
// ============================================
function buildPage(): string {
  return `
    <div class="grid-bg"></div>

    <!-- NAVIGATION -->
    <nav class="nav" id="nav">
      <div class="nav-logo">
        ${SVG.logoMark}
        <span> Mindblix - Global Ontology Engine</span>
      </div>
      <div class="nav-links">
        <a href="#vision">Vision</a>
        <a href="#platform">Platform</a>
        <a href="#domains">Domains</a>
        <a href="#ontology">Ontology</a>
        <a href="#architecture">Architecture</a>
        <a href="#stack">Capabilities</a>
        <a href="https://github.com/theaniketgiri/Global-Ontology-Engine" class="nav-cta">Github</a>
      </div>
    </nav>

    <!-- HERO SECTION -->
    <section class="hero" id="hero">
      <canvas class="hero-grid-canvas" id="heroCanvas"></canvas>

      <div class="hero-defense-visuals">
        <div class="defense-svg jet-1">${SVG.jet}</div>
        <div class="defense-svg jet-2">${SVG.jet}</div>
        <div class="defense-svg drone">${SVG.drone}</div>
        <div class="defense-svg carrier">${SVG.carrier}</div>
        <div class="defense-svg satellite">${SVG.satellite}</div>
      </div>

      <div class="hero-content">
        <div class="hero-label">
          <span class="dot"></span>
          Intelligence Operating System
        </div>
        <h1 class="hero-title">
          Decision<br/>
          Dominance.
          <span>Through Unified Intelligence</span>
        </h1>
        <p class="hero-subtitle">
          An AI-powered platform that connects structured data, unstructured content, 
          and real-time feeds across geopolitics, economics, defense, technology, climate, 
          and society — into a single, constantly-updating knowledge graph.
        </p>
        <div class="hero-actions">
          <button class="btn-primary" onclick="document.getElementById('platform').scrollIntoView({behavior:'smooth'})">
            Explore Platform ${SVG.arrowRight}
          </button>
          <button class="btn-secondary" onclick="document.getElementById('architecture').scrollIntoView({behavior:'smooth'})">
            View Architecture
          </button>
        </div>
      </div>

      <div class="hero-stats">
        <div class="hero-stat">
          <span class="hero-stat-value" data-count="6">0</span>
          <span class="hero-stat-label">Intelligence Domains</span>
        </div>
        <div class="hero-stat">
          <span class="hero-stat-value" data-count="100">0</span>
          <span class="hero-stat-label">Open-Source Components</span>
        </div>
        <div class="hero-stat">
          <span class="hero-stat-value">∞</span>
          <span class="hero-stat-label">Data Sources Supported</span>
        </div>
        <div class="hero-stat">
          <span class="hero-stat-value">0</span>
          <span class="hero-stat-label">Vendor Lock-in</span>
        </div>
      </div>
    </section>

    <div class="divider"></div>

    <!-- VISION SECTION -->
    <section id="vision">
      <div class="section-label reveal">01 — Vision</div>
      <h2 class="section-title reveal">The world's information is<br/>fragmented. We unify it.</h2>
      <p class="section-description reveal">
        Governments and enterprises operate on disconnected data — siloed across departments, 
        formats, and systems. Critical connections between geopolitical events, economic shifts, 
        and security threats go unseen until it's too late.
      </p>

      <div class="vision-grid">
        <div class="vision-card reveal reveal-delay-1">
          <div class="vision-card-number">001</div>
          <h3>For India. For the World.</h3>
          <p>
            India's strategic position demands a sovereign intelligence platform — 
            one that doesn't depend on foreign SaaS, doesn't send data abroad, and 
            can be deployed in air-gapped defense networks.
          </p>
        </div>
        <div class="vision-card reveal reveal-delay-2">
          <div class="vision-card-number">002</div>
          <h3>See What Others Miss</h3>
          <p>
            When a border incursion happens, our ontology instantly surfaces its connections 
            to trade routes, tech supply chains, diplomatic relationships, and climate patterns. 
            One event. Six domains. Complete picture.
          </p>
        </div>
        <div class="vision-card reveal reveal-delay-3">
          <div class="vision-card-number">003</div>
          <h3>Built for Action, Not Just Dashboards</h3>
          <p>
            Decision-makers don't need more charts. They need to understand cascading effects, 
            run scenario analysis ("What if China blocks rare earth exports?"), and get 
            AI-synthesized intelligence briefs in seconds.
          </p>
        </div>
        <div class="vision-card reveal reveal-delay-4">
          <div class="vision-card-number">004</div>
          <h3>100% Open Source. Zero Lock-in.</h3>
          <p>
            Every component is OSI-approved open-source. No proprietary databases, no cloud dependency. 
            Deploy on NIC Cloud, private data centers, or air-gapped military networks. 
            Full sovereignty over your intelligence.
          </p>
        </div>
      </div>
    </section>

    <div class="divider"></div>

    <!-- PROBLEM SECTION -->
    <section id="problem">
      <div class="section-label reveal">02 — The Problem</div>
      <h2 class="section-title reveal">Data silos are a<br/>national security risk.</h2>
      <p class="section-description reveal">
        India's intelligence, defense, and policy infrastructure runs on disconnected systems 
        that can't talk to each other — creating blind spots that adversaries exploit.
      </p>

      <div class="problem-stats reveal">
        <div class="problem-stat">
          <div class="problem-stat-value" data-count="50">0</div>
          <div class="problem-stat-desc">Government ministries operating on separate, incompatible data systems</div>
        </div>
        <div class="problem-stat">
          <div class="problem-stat-value">72h</div>
          <div class="problem-stat-desc">Average time to correlate intelligence across departments manually</div>
        </div>
        <div class="problem-stat">
          <div class="problem-stat-value">85%</div>
          <div class="problem-stat-desc">Of actionable intelligence goes unconnected to related events</div>
        </div>
        <div class="problem-stat">
          <div class="problem-stat-value">$0</div>
          <div class="problem-stat-desc">Indian-built sovereign intelligence platforms available today</div>
        </div>
      </div>
    </section>

    <div class="divider"></div>

    <!-- PLATFORM SECTION -->
    <section id="platform">
      <div class="section-label reveal">03 — Platform</div>
      <h2 class="section-title reveal">Five layers.<br/>One operating system.</h2>
      <p class="section-description reveal">
        A modular, self-hostable platform where each layer can be deployed independently 
        or as a complete intelligence operating system.
      </p>

      <div class="platform-layers">
        <div class="platform-layer reveal reveal-delay-1">
          <div class="platform-layer-icon">${SVG.lock}</div>
          <div class="platform-layer-content">
            <div class="platform-layer-name">Layer 01 — Vajrax</div>
            <div class="platform-layer-title">Security & Governance</div>
            <p class="platform-layer-desc">Zero-trust security with Keycloak SSO, OpenBao secrets management, OPA fine-grained policies. End-to-end encryption at rest (AES-256) and in transit (TLS 1.3). Complete audit trail via OpenTelemetry.</p>
          </div>
        </div>

        <div class="platform-layer reveal reveal-delay-2">
          <div class="platform-layer-icon">${SVG.database}</div>
          <div class="platform-layer-content">
            <div class="platform-layer-name">Layer 02 — Srotas</div>
            <div class="platform-layer-title">Data Ingestion Pipeline</div>
            <p class="platform-layer-desc">Apache Kafka for event streaming, PySpark for batch processing TBs of historical data, Apache Flink for real-time stream processing. spaCy + HuggingFace NLP pipeline extracts entities from any language, any format.</p>
          </div>
        </div>

        <div class="platform-layer reveal reveal-delay-3">
          <div class="platform-layer-icon">${SVG.network}</div>
          <div class="platform-layer-content">
            <div class="platform-layer-name">Layer 03 — Vyuha</div>
            <div class="platform-layer-title">Ontology Knowledge Graph</div>
            <p class="platform-layer-desc">The heart of the platform. Apache AGE (graph on PostgreSQL) + JanusGraph for billion-node scale. Apache Jena for RDF/OWL semantic modeling. Every entity, relationship, and event is connected in a living, temporal graph.</p>
          </div>
        </div>

        <div class="platform-layer reveal reveal-delay-4">
          <div class="platform-layer-icon">${SVG.brain}</div>
          <div class="platform-layer-content">
            <div class="platform-layer-name">Layer 04 — Trikal</div>
            <div class="platform-layer-title">AI Reasoning Engine</div>
            <p class="platform-layer-desc">Self-hosted LLMs (LLaMA 3, Mistral) for air-gapped deployments. RAG via LlamaIndex over the ontology graph. PyTorch custom models for conflict prediction, anomaly detection. Qdrant vector database for sub-10ms semantic search.</p>
          </div>
        </div>

        <div class="platform-layer reveal reveal-delay-5">
          <div class="platform-layer-icon">${SVG.monitor}</div>
          <div class="platform-layer-content">
            <div class="platform-layer-name">Layer 05 — Command</div>
            <div class="platform-layer-title">Decision Interface</div>
            <p class="platform-layer-desc">React + TypeScript frontend with Cytoscape.js interactive knowledge graph, MapLibre geospatial maps, Apache ECharts analytics. Real-time WebSocket updates. Role-based views for analysts, commanders, and ministers.</p>
          </div>
        </div>
      </div>
    </section>

    <div class="divider"></div>

    <!-- DOMAINS SECTION -->
    <section id="domains">
      <div class="section-label reveal">04 — Domains</div>
      <h2 class="section-title reveal">Six sovereign intelligence<br/>domains. One unified graph.</h2>
      <p class="section-description reveal">
        Each domain operates as an independent microservice with its own data pipeline, 
        models, and API — but all feed into the shared ontology graph for cross-domain intelligence.
      </p>

      <div class="domains-grid">
        <div class="domain-card reveal">
          <div class="domain-card-icon">${SVG.shield}</div>
          <h3>Defense Intelligence</h3>
          <div class="domain-codename">NETRA</div>
          <p>Military asset tracking, troop movement anomaly detection, satellite imagery analysis. Air-gapped deployment with PostGIS geospatial queries and real-time AIS maritime data.</p>
        </div>

        <div class="domain-card reveal">
          <div class="domain-card-icon">${SVG.globe}</div>
          <h3>Geopolitics Intelligence</h3>
          <div class="domain-codename">CHANAKYA</div>
          <p>Alliance mapping, sanction networks, diplomatic sentiment tracking. GDELT integration with multilingual political NER models and nation-relationship force graphs.</p>
        </div>

        <div class="domain-card reveal">
          <div class="domain-card-icon">${SVG.chart}</div>
          <h3>Economic Intelligence</h3>
          <div class="domain-codename">ARTHASHASTRA</div>
          <p>Trade corridor analysis, currency correlation, recession prediction. Real-time market feed processing via Kafka with XGBoost scoring and Prophet time-series forecasting.</p>
        </div>

        <div class="domain-card reveal">
          <div class="domain-card-icon">${SVG.chip}</div>
          <h3>Technology Intelligence</h3>
          <div class="domain-codename">TECHRADAR</div>
          <p>Patent citation graphs, R&D landscape mapping, semiconductor supply chain tracking. SciBERT NLP for technical document analysis with UMAP+HDBSCAN clustering.</p>
        </div>

        <div class="domain-card reveal">
          <div class="domain-card-icon">${SVG.leaf}</div>
          <h3>Climate Intelligence</h3>
          <div class="domain-codename">PRITHVI</div>
          <p>Monsoon prediction, renewable energy tracking, disaster early warning. NASA Earthdata + Copernicus satellite processing via PySpark with Deck.gl geospatial heatmaps.</p>
        </div>

        <div class="domain-card reveal">
          <div class="domain-card-icon">${SVG.people}</div>
          <h3>Social & Narrative Intelligence</h3>
          <div class="domain-codename">SAMAJ</div>
          <p>Disinformation detection, influence network mapping, public sentiment tracking. BERTopic for dynamic topic discovery with real-time social stream analysis via Kafka.</p>
        </div>
      </div>
    </section>

    <div class="divider"></div>

    <!-- ONTOLOGY GRAPH SECTION -->
    <section id="ontology">
      <div class="section-label reveal">05 — Ontology</div>
      <h2 class="section-title reveal">The Living Graph.<br/>Everything is connected.</h2>
      <p class="section-description reveal">
        Interactive visualization of the core knowledge graph. Hover over domains to see their direct relationships to the central command engine.
      </p>

      <div class="graph-container reveal">
        <canvas id="graphCanvas"></canvas>
        <div class="graph-center" id="graphCenter">
          <div class="center-content">
            <span class="icon">${SVG.brain}</span>
            <span class="title">COMMAND</span>
            <span class="subtitle">Core Engine</span>
          </div>
        </div>
        
        <!-- Domain Nodes -->
        <div class="graph-node" data-domain="netra" data-angle="0" role="button" tabindex="0" aria-label="Netra Defense Intelligence">
          <span class="node-icon">${SVG.shield}</span>
          <span class="node-label">NETRA</span>
          <div class="node-tooltip">Defense Intelligence: Asset tracking, anomaly detection, satellite imagery.</div>
        </div>
        <div class="graph-node" data-domain="chanakya" data-angle="60" role="button" tabindex="0" aria-label="Chanakya Geopolitics">
          <span class="node-icon">${SVG.globe}</span>
          <span class="node-label">CHANAKYA</span>
          <div class="node-tooltip">Geopolitics: Alliance mapping, sanctions, diplomatic sentiment.</div>
        </div>
        <div class="graph-node" data-domain="arthashastra" data-angle="120" role="button" tabindex="0" aria-label="Arthashastra Economics">
          <span class="node-icon">${SVG.chart}</span>
          <span class="node-label">ARTHAS</span>
          <div class="node-tooltip">Economics: Trade corridors, currency, recession prediction.</div>
        </div>
        <div class="graph-node" data-domain="techradar" data-angle="180" role="button" tabindex="0" aria-label="TechRadar Technology">
          <span class="node-icon">${SVG.chip}</span>
          <span class="node-label">NUVOTRON</span>
          <div class="node-tooltip">Technology: Patent graphs, supply chains, R&D.</div>
        </div>
        <div class="graph-node" data-domain="prithvi" data-angle="240" role="button" tabindex="0" aria-label="Prithvi Climate">
          <span class="node-icon">${SVG.leaf}</span>
          <span class="node-label">PRITHVI</span>
          <div class="node-tooltip">Climate: Monsoons, renewable energy, disaster early warning.</div>
        </div>
        <div class="graph-node" data-domain="samaj" data-angle="300" role="button" tabindex="0" aria-label="Samaj Society">
          <span class="node-icon">${SVG.people}</span>
          <span class="node-label">SAMSARG</span>
          <div class="node-tooltip">Society: Influence networks, public sentiment tracking.</div>
        </div>
      </div>
    </section>

    <div class="divider"></div>

    <!-- ARCHITECTURE SECTION -->
    <section id="architecture">
      <div class="section-label reveal">06 — Architecture</div>
      <h2 class="section-title reveal">Designed for sovereignty.<br/>Built for scale.</h2>
      <p class="section-description reveal">
        Every component is open-source, self-hostable, and air-gap ready. 
        No data leaves your infrastructure. No vendor can shut you down.
      </p>

      <div class="arch-visual reveal">
        <img src="/architecture.svg" alt="Global Ontology Engine Architecture Diagram" class="arch-svg-img" />
      </div>
    </section>

    <div class="divider"></div>

    <!-- CAPABILITIES SECTION -->
    <section id="stack">
      <div class="section-label reveal">07 — Capabilities</div>
      <h2 class="section-title reveal">What makes this<br/>different from everything else.</h2>
      <p class="section-description reveal">
        Not another dashboard. Not another analytics tool. 
        A sovereign intelligence operating system built for the institutions that protect nations.
      </p>

      <div class="capability-grid reveal">
        <div class="capability-card">
          <div class="cap-number">01</div>
          <h3>Air-Gap Deployable</h3>
          <p>Every component runs on-premise with zero internet dependency. Built for classified defense networks, sovereign clouds, and air-gapped military installations.</p>
        </div>
        <div class="capability-card">
          <div class="cap-number">02</div>
          <h3>Cross-Domain Fusion</h3>
          <p>A single query connects a border incident to its economic impact, diplomatic context, technology dependencies, climate factors, and social narrative — in under 10 seconds.</p>
        </div>
        <div class="capability-card">
          <div class="cap-number">03</div>
          <h3>Multilingual Intelligence</h3>
          <p>Process and understand intelligence in Hindi, English, Mandarin, Arabic, and 50+ languages. Automatic translation, entity extraction, and sentiment analysis across all feeds.</p>
        </div>
        <div class="capability-card">
          <div class="cap-number">04</div>
          <h3>Self-Hosted AI</h3>
          <p>No data sent to OpenAI, Google, or any external API. Self-hosted LLMs provide the same reasoning capability with complete data sovereignty and zero leakage risk.</p>
        </div>
        <div class="capability-card">
          <div class="cap-number">05</div>
          <h3>Scenario Simulation</h3>
          <p>"What if China blocks rare earth exports?" — Run cascading impact analysis across all six domains and get an AI-synthesized intelligence brief with recommended actions.</p>
        </div>
        <div class="capability-card">
          <div class="cap-number">06</div>
          <h3>Role-Based Command</h3>
          <p>An analyst, a general, and a minister see the same data — presented differently. Each role gets the view, depth, and action framework appropriate to their decision authority.</p>
        </div>
      </div>
      <div class="open-source-banner reveal">
        <p><strong>100+ open-source components</strong> · Zero proprietary dependencies · Apache, MIT, and BSD licenses only</p>
      </div>
    </section>

    <div class="divider"></div>

    <!-- PRINCIPLES SECTION -->
    <section id="principles">
      <div class="section-label reveal">08 — Principles</div>
      <h2 class="section-title reveal">What we stand for.</h2>

      <div class="principles-list">
        <div class="principle-item reveal">
          <div class="principle-number">01</div>
          <div class="principle-content">
            <h3>Sovereignty First</h3>
            <p>No data leaves your infrastructure. No foreign SaaS dependency. No vendor can revoke your access. Your intelligence, your control. Deployable on NIC Cloud, air-gapped networks, or private data centers.</p>
          </div>
        </div>
        <div class="principle-item reveal">
          <div class="principle-number">02</div>
          <div class="principle-content">
            <h3>Intelligence, Not Dashboards</h3>
            <p>We don't build pretty charts. We build systems that surface connections invisible to the human eye — cascading effects across domains that enable preemptive action, not reactive analysis.</p>
          </div>
        </div>
        <div class="principle-item reveal">
          <div class="principle-number">03</div>
          <div class="principle-content">
            <h3>Open by Design</h3>
            <p>Every component is open-source. Not "open-core" with enterprise gates. Not "source-available" with usage restrictions. Truly, irrevocably open. Built on Apache, MIT, and BSD licenses only.</p>
          </div>
        </div>
        <div class="principle-item reveal">
          <div class="principle-number">04</div>
          <div class="principle-content">
            <h3>The Ontology is the Product</h3>
            <p>Raw data is noise. The ontology — the semantic layer that understands what entities mean and how they relate — is what transforms noise into actionable intelligence. This is our unfair advantage.</p>
          </div>
        </div>
        <div class="principle-item reveal">
          <div class="principle-number">05</div>
          <div class="principle-content">
            <h3>Serve the Mission</h3>
            <p>We build for analysts tracking border movements at 3 AM, for ministers making trade decisions under pressure, for commanders who need to see the complete picture before committing resources. The mission dictates the product.</p>
          </div>
        </div>
      </div>
    </section>

    <div class="divider"></div>

    <!-- FOOTER -->
    <footer class="footer" id="contact">
      <div class="footer-top">
        <div class="footer-brand">
          <h3>Global Ontology Engine</h3>
          <p>The intelligence operating system for India and the world. 100% open-source. Zero vendor lock-in. Built for sovereignty.</p>
        </div>
        <div class="footer-col">
          <h4>Platform</h4>
          <a href="#platform">Vajrax Security</a>
          <a href="#platform">Srotas Ingestion</a>
          <a href="#platform">Vyuha Ontology</a>
          <a href="#platform">Trikal AI</a>
          <a href="#platform">Command UI</a>
        </div>
        <div class="footer-col">
          <h4>Domains</h4>
          <a href="#domains">Netra — Defense</a>
          <a href="#domains">Chanakya — Geopolitics</a>
          <a href="#domains">Arthas — Economics</a>
          <a href="#domains">Nuvotron — Technology</a>
          <a href="#domains">Prithvi — Climate</a>
          <a href="#domains">Samsarg — Social</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>India Innovates 2026 — Bharat Mandapam, New Delhi</p>
        <p>Built with conviction.</p>
      </div>
    </footer>
  `
}

// ============================================
// Canvas: Perspective grid with particles
// ============================================
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas') as HTMLCanvasElement
  if (!canvas) return

  const ctx = canvas.getContext('2d')!
  let width = window.innerWidth
  let height = window.innerHeight
  let animationId: number

  function resize() {
    width = window.innerWidth
    height = window.innerHeight
    canvas.width = width * window.devicePixelRatio
    canvas.height = height * window.devicePixelRatio
    canvas.style.width = width + 'px'
    canvas.style.height = height + 'px'
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
  }

  resize()
  window.addEventListener('resize', resize)

  // Particles
  interface Particle {
    x: number; y: number; vx: number; vy: number; size: number; opacity: number; life: number; maxLife: number
  }

  const particles: Particle[] = []
  const maxParticles = 80

  function spawnParticle() {
    if (particles.length >= maxParticles) return
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.3 + 0.05,
      life: 0,
      maxLife: Math.random() * 600 + 200
    })
  }

  // Initialize particles
  for (let i = 0; i < 40; i++) spawnParticle()

  function drawGrid(time: number) {
    ctx.clearRect(0, 0, width, height)

    // Perspective grid
    const vanishY = height * 0.35
    const gridLines = 25
    const horizonFade = 0.6

    // Horizontal lines (going to horizon)
    for (let i = 0; i < gridLines; i++) {
      const t = i / gridLines
      const y = vanishY + (height - vanishY) * Math.pow(t, 1.5)
      const alpha = t * 0.08

      ctx.beginPath()
      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`
      ctx.lineWidth = 0.5
      ctx.moveTo(0, y)
      ctx.lineTo(width, y)
      ctx.stroke()
    }

    // Vertical lines (converging to vanishing point)
    const vx = width * 0.5
    const numVertical = 30
    for (let i = -numVertical / 2; i <= numVertical / 2; i++) {
      const bottomX = vx + i * (width / numVertical) * 1.5
      const topX = vx + i * 4

      ctx.beginPath()
      ctx.strokeStyle = `rgba(255, 255, 255, 0.04)`
      ctx.lineWidth = 0.5
      ctx.moveTo(bottomX, height)
      ctx.lineTo(topX, vanishY * horizonFade)
      ctx.stroke()
    }

    // Grid cross markers
    for (let i = 0; i < gridLines; i += 3) {
      const t = i / gridLines
      const y = vanishY + (height - vanishY) * Math.pow(t, 1.5)
      for (let j = -numVertical / 2; j <= numVertical / 2; j += 3) {
        const frac = (y - vanishY * horizonFade) / (height - vanishY * horizonFade)
        const x = vx + j * (width / numVertical) * 1.5 * frac + j * 4 * (1 - frac)
        const crossAlpha = t * 0.12

        ctx.beginPath()
        ctx.strokeStyle = `rgba(255, 255, 255, ${crossAlpha})`
        ctx.lineWidth = 0.5
        ctx.moveTo(x - 3, y)
        ctx.lineTo(x + 3, y)
        ctx.stroke()
        ctx.moveTo(x, y - 3)
        ctx.lineTo(x, y + 3)
        ctx.stroke()
      }
    }

    // Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]
      p.x += p.vx
      p.y += p.vy
      p.life++

      if (p.life > p.maxLife || p.x < 0 || p.x > width || p.y < 0 || p.y > height) {
        particles.splice(i, 1)
        spawnParticle()
        continue
      }

      const lifeRatio = p.life / p.maxLife
      const fadeIn = Math.min(lifeRatio * 5, 1)
      const fadeOut = Math.min((1 - lifeRatio) * 5, 1)
      const alpha = p.opacity * fadeIn * fadeOut

      ctx.beginPath()
      ctx.fillStyle = `rgba(232, 230, 225, ${alpha})`
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
      ctx.fill()
    }

    // Draw connections between nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x
        const dy = particles[i].y - particles[j].y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 120) {
          const alpha = (1 - dist / 120) * 0.05
          ctx.beginPath()
          ctx.strokeStyle = `rgba(232, 230, 225, ${alpha})`
          ctx.lineWidth = 0.5
          ctx.moveTo(particles[i].x, particles[i].y)
          ctx.lineTo(particles[j].x, particles[j].y)
          ctx.stroke()
        }
      }
    }

    // Subtle scan line effect
    const scanY = (time * 0.02) % height
    const scanGradient = ctx.createLinearGradient(0, scanY - 30, 0, scanY + 30)
    scanGradient.addColorStop(0, 'rgba(255, 255, 255, 0)')
    scanGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.015)')
    scanGradient.addColorStop(1, 'rgba(255, 255, 255, 0)')
    ctx.fillStyle = scanGradient
    ctx.fillRect(0, scanY - 30, width, 60)

    animationId = requestAnimationFrame(drawGrid)
  }

  animationId = requestAnimationFrame(drawGrid)

  // Cleanup
  return () => {
    cancelAnimationFrame(animationId)
    window.removeEventListener('resize', resize)
  }
}

// ============================================
// Scroll reveal animations
// ============================================
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  )

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
}

// ============================================
// Navigation scroll effect
// ============================================
function initNavScroll() {
  const nav = document.getElementById('nav')
  if (!nav) return

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled')
    } else {
      nav.classList.remove('scrolled')
    }
  })
}

// ============================================
// Knowledge Graph Interactive Logic
// ============================================
function initKnowledgeGraph() {
  const container = document.querySelector('.graph-container') as HTMLElement;
  const canvas = document.getElementById('graphCanvas') as HTMLCanvasElement;
  const centerNode = document.getElementById('graphCenter') as HTMLElement;
  const domainNodes = document.querySelectorAll('.graph-node');

  if (!container || !canvas || !centerNode) return;

  const ctx = canvas.getContext('2d')!;
  let width = container.clientWidth;
  let height = 700;
  let animationId: number | null = null;
  let time = 0;

  const center = { x: 0, y: 0 };

  function resize() {
    width = container.clientWidth;
    height = window.innerWidth < 768 ? 800 : 700;
    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    center.x = width / 2;
    center.y = height / 2;
    updateNodePositions();
  }

  function updateNodePositions() {
    const currentRadius = window.innerWidth < 768 ? Math.min(width, height) * 0.35 : Math.min(width, height) * 0.35;

    domainNodes.forEach(node => {
      const el = node as HTMLElement;
      const angleDeg = parseFloat(el.getAttribute('data-angle') || '0');
      const angleRad = (angleDeg - 90) * (Math.PI / 180);

      let x = center.x + currentRadius * Math.cos(angleRad);
      let y = center.y + currentRadius * Math.sin(angleRad);

      if (window.innerWidth < 768) {
        y = center.y + currentRadius * 1.5 * Math.sin(angleRad);
        x = center.x + currentRadius * 0.8 * Math.cos(angleRad);
      }

      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
    });
  }

  let hoveredDomain: string | null = null;
  let isCenterHovered = false;

  domainNodes.forEach(node => {
    node.addEventListener('mouseenter', () => hoveredDomain = node.getAttribute('data-domain'));
    node.addEventListener('mouseleave', () => hoveredDomain = null);
  });

  centerNode.addEventListener('mouseenter', () => isCenterHovered = true);
  centerNode.addEventListener('mouseleave', () => isCenterHovered = false);

  function drawGraph() {
    ctx.clearRect(0, 0, width, height);
    time += 0.015;

    drawSphere(time);

    const currentRadius = window.innerWidth < 768 ? Math.min(width, height) * 0.35 : Math.min(width, height) * 0.35;

    domainNodes.forEach(node => {
      const el = node as HTMLElement;
      const angleDeg = parseFloat(el.getAttribute('data-angle') || '0');
      const domain = el.getAttribute('data-domain');
      const angleRad = (angleDeg - 90) * (Math.PI / 180);

      let targetX = center.x + currentRadius * Math.cos(angleRad);
      let targetY = center.y + currentRadius * Math.sin(angleRad);

      if (window.innerWidth < 768) {
        targetY = center.y + currentRadius * 1.5 * Math.sin(angleRad);
        targetX = center.x + currentRadius * 0.8 * Math.cos(angleRad);
      }

      const isHighlighted = hoveredDomain === domain || isCenterHovered;

      ctx.beginPath();
      // Start line at edge of center node roughly
      const centerEdgeX = center.x + 80 * Math.cos(angleRad);
      const centerEdgeY = center.y + 80 * Math.sin(angleRad);

      ctx.moveTo(centerEdgeX, centerEdgeY);

      const cp1x = center.x + (targetX - center.x) * 0.3 + Math.cos(time + angleRad) * 15;
      const cp1y = center.y + (targetY - center.y) * 0.3 + Math.sin(time + angleRad) * 15;
      const cp2x = center.x + (targetX - center.x) * 0.7 - Math.cos(time + angleRad) * 15;
      const cp2y = center.y + (targetY - center.y) * 0.7 - Math.sin(time + angleRad) * 15;

      ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, targetX, targetY);

      ctx.strokeStyle = isHighlighted ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = isHighlighted ? 1.5 : 1;

      if (!isHighlighted) {
        ctx.setLineDash([4, 4]);
      } else {
        ctx.setLineDash([]);
        ctx.shadowColor = 'rgba(255, 255, 255, 0.4)';
        ctx.shadowBlur = 8;
      }

      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.setLineDash([]);

      // Particles on the edges
      if (isHighlighted || Math.random() < 0.03) {
        const t = (time * 0.8 + angleDeg) % 1;
        const px = Math.pow(1 - t, 3) * centerEdgeX + 3 * Math.pow(1 - t, 2) * t * cp1x + 3 * (1 - t) * Math.pow(t, 2) * cp2x + Math.pow(t, 3) * targetX;
        const py = Math.pow(1 - t, 3) * centerEdgeY + 3 * Math.pow(1 - t, 2) * t * cp1y + 3 * (1 - t) * Math.pow(t, 2) * cp2y + Math.pow(t, 3) * targetY;

        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fillStyle = isHighlighted ? 'rgba(255, 255, 255, 1)' : 'rgba(255, 255, 255, 0.6)';
        ctx.fill();
        if (isHighlighted) {
          ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
          ctx.shadowBlur = 6;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }
    });

    animationId = requestAnimationFrame(drawGraph);
  }

  function drawSphere(t: number) {
    const sphereRadius = 140; // match image scale roughly
    const lines = 36;
    const pointsPerLine = 72;

    ctx.save();
    ctx.translate(center.x, center.y);

    const rotY = t * 0.15;
    const rotZ = t * 0.05;

    for (let i = 0; i <= lines; i++) {
      const phi = (i / lines) * Math.PI;

      ctx.beginPath();
      for (let j = 0; j <= pointsPerLine; j++) {
        const theta = (j / pointsPerLine) * Math.PI * 2;

        let x = sphereRadius * Math.sin(phi) * Math.cos(theta);
        let y = sphereRadius * Math.cos(phi);
        let z = sphereRadius * Math.sin(phi) * Math.sin(theta);

        // noise creates the wavy effect seen in concept
        const noise = Math.sin(theta * 6 + t * 2) * Math.cos(phi * 5 - t * 2) * 12;
        x += x / sphereRadius * noise;
        y += y / sphereRadius * noise;
        z += z / sphereRadius * noise;

        const x1 = x * Math.cos(rotY) - z * Math.sin(rotY);
        const z1 = x * Math.sin(rotY) + z * Math.cos(rotY);
        x = x1;
        z = z1;

        const x2 = x * Math.cos(rotZ) - y * Math.sin(rotZ);
        const y2 = x * Math.sin(rotZ) + y * Math.cos(rotZ);
        x = x2;
        y = y2;

        const fov = 400;
        const scale = fov / (fov + z + 150);
        const projectedX = x * scale;
        const projectedY = y * scale;

        if (j === 0) {
          ctx.moveTo(projectedX, projectedY);
        } else {
          ctx.lineTo(projectedX, projectedY);
        }
      }

      const depthAlpha = 0.05 + Math.sin(phi) * 0.15;
      ctx.strokeStyle = `rgba(255, 255, 255, ${depthAlpha})`;
      ctx.lineWidth = 1;

      if (isCenterHovered) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${depthAlpha * 2})`;
        ctx.lineWidth = 1.2;
      }

      ctx.stroke();
    }

    ctx.restore();
  }

  resize();
  window.addEventListener('resize', resize);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (!animationId) animationId = requestAnimationFrame(drawGraph);
      } else {
        if (animationId) {
          cancelAnimationFrame(animationId);
          animationId = null;
        }
      }
    });
  });

  observer.observe(container);
}

// ============================================
// Counter animation
// ============================================
function initCounters() {
  const counters = document.querySelectorAll('[data-count]')

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement
          const target = parseInt(el.dataset.count || '0')
          let current = 0
          const increment = target / 40
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              el.textContent = target.toString()
              clearInterval(timer)
            } else {
              el.textContent = Math.floor(current).toString()
            }
          }, 30)
          observer.unobserve(el)
        }
      })
    },
    { threshold: 0.5 }
  )

  counters.forEach((el) => observer.observe(el))
}

// ============================================
// Initialize
// ============================================
document.querySelector<HTMLDivElement>('#app')!.innerHTML = buildPage()
initHeroCanvas()
initScrollReveal()
initNavScroll()
initCounters()
initKnowledgeGraph()
