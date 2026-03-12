# MindBlix / Global Ontology Engine

**MindBlix** (Global Ontology Engine) is an AI-powered, modular global intelligence platform built on a federated microservices architecture. It is designed to collect, process, and reason over massive volumes of structured data, unstructured content, and real-time feeds across six strategic domains, connecting all of it into a single, unified, continuously updating intelligence graph. The primary strategic focus is on India and providing a global decision-making advantage.

---

## Architecture Overview

The platform is designed to be fully sovereign, composable, air-gappable, and deployable either as a single module or as a complete unified national intelligence operating system. All inter-module communication happens asynchronously via **Apache Kafka** events so that no domain product ever depends on another.

The platform is organized into five core layers and six domain-specific intelligence products.

### Five Core Layers

1. **MindBlix Vault (Security & Governance)**
   - Handles security, identity, Role-Based Access Control (RBAC), encryption, and governance.
   - Ensures air-gapped deployments for defense use.

2. **MindBlix Srotas (Data Ingestion Engine)**
   - **Powered by:** Apache Kafka, Apache Spark (PySpark), Airflow, Scrapy.
   - **Capabilities:** Multilingual NLP pipelines using spaCy and Hugging Face Transformers. Collects from open-source feeds, satellite APIs, government databases, social media, and real-time streams.

3. **MindBlix Vyuha (Global Ontology Graph Engine)**
   - **Powered by:** Neo4j and Apache Spark GraphX.
   - **Capabilities:** Models every entity — nations, leaders, military assets, companies, treaties, events, resources — as nodes and their relationships as temporally versioned edges in a living knowledge graph.

4. **MindBlix Trikal (AI Reasoning Engine)**
   - **Powered by:** Self-hosted LLMs (LLaMA, Mistral), LangChain, LlamaIndex RAG pipelines, PyTorch predictive models, and vector databases like Weaviate.
   - **Capabilities:** Performs scenario modeling, anomaly detection, threat scoring, influence mapping, and LLM-powered natural language querying over the graph.

5. **MindBlix Command (Decision Intelligence Frontend)**
   - **Powered by:** React, TypeScript, Canvas/D3.js, Cytoscape.js, and Deck.gl.
   - **Capabilities:** Delivers interactive graph exploration, geospatial maps, real-time alert dashboards, strategic briefings, and what-if simulators to analysts and decision-makers.

---

## Six Domain Intelligence Products

On top of the core platform sit six fully sovereign, independently deployable domain intelligence products. Each domain product operates with its own database, API, and UI. They require only **MindBlix Vault** to run, with Srotas, Vyuha, and Trikal acting as optional shared services that amplify each domain when connected.

1. **Netra (Defense)**
   - **Focus:** Defense and military intelligence.
   - **Tech Stack:** TimescaleDB, PostGIS, PyTorch anomaly models.

2. **Chanakya (Geopolitics)**
   - **Focus:** Geopolitical intelligence.
   - **Tech Stack:** GDELT, UN feeds, multilingual sentiment analysis.

3. **EconPulse / Arthashastra (Economics)**
   - **Focus:** Economic intelligence.
   - **Tech Stack:** World Bank, IMF data, time-series forecasting with XGBoost and Prophet.

4. **TechRadar (Technology)**
   - **Focus:** Technology and patent intelligence.
   - **Tech Stack:** arXiv, USPTO, SciBERT.

5. **ClimateNex / Prithvi (Climate)**
   - **Focus:** Climate and resource intelligence.
   - **Tech Stack:** NASA, NOAA, geospatial raster processing.

6. **SocioScope / Samaj (Society)**
   - **Focus:** Social and narrative intelligence.
   - **Tech Stack:** Real-time social ingestion, BERTopic, disinformation detection.

---
