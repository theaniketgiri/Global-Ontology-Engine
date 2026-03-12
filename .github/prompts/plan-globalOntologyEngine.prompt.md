## Plan: Add Knowledge Graph UI to Global Ontology Engine Prototype

**TL;DR:**  
Integrate a visually interactive knowledge graph UI into the current site, representing the central "Command" node connected to six domain nodes (Netra, Arthas, Chanakya, Nuvotron, Samsarg, Prithvi), inspired by the attached image. The UI will serve as a prototype for the AI ontology engine, improving layout and style for clarity and engagement.

---

**Steps**

### Phase 1: Discovery & Design
1. **Review Current UI Structure**
   - Analyze [index.html](index.html) and [src/style.css](src/style.css) for existing layout, style, and UI components.
   - Identify where the knowledge graph UI can be integrated (main section, sidebar, or modal).

2. **Select Visualization Library**
   - Choose a suitable JS library for interactive graph visualization (e.g., D3.js, Cytoscape.js, or simple SVG/Canvas).
   - Ensure compatibility with current frontend setup.

3. **Design Graph Layout**
   - Central node: "Command"
   - Six domain nodes: Netra, Arthas, Chanakya, Nuvotron, Samsarg, Prithvi
   - Connect each domain node to the central node with lines/edges.
   - Style nodes and edges to match the attached image (circular layout, clean lines, dark theme).

### Phase 2: Implementation
4. **Add Graph Container to HTML**
   - Insert a dedicated `<div>` or section in [index.html](index.html) for the knowledge graph UI.

5. **Implement Graph Rendering Logic**
   - In [src/main.ts](src/main.ts), initialize and render the graph using the chosen library.
   - Position nodes in a circular layout around the central node.
   - Add interactive features (hover, click, tooltips) for each domain node.

6. **Update Styles**
   - Enhance [src/style.css](src/style.css) to support the new graph UI (dark background, node/edge styling, responsive layout).
   - Ensure the graph visually aligns with the attached image and overall site theme.

### Phase 3: UI Improvements & Integration
7. **Refactor Existing Layout**
   - Adjust site layout to accommodate the graph UI without clutter.
   - Optionally, add navigation or highlight the graph as the main feature.

8. **Accessibility & Responsiveness**
   - Ensure the graph UI is accessible (keyboard navigation, ARIA labels).
   - Make the graph responsive for different screen sizes.

---

**Relevant files**
- [index.html](index.html) — Add graph container, adjust layout.
- [src/main.ts](src/main.ts) — Implement graph rendering logic.
- [src/style.css](src/style.css) — Update styles for graph and site.

---

**Verification**
1. Confirm the graph UI renders correctly with central and domain nodes.
2. Check visual alignment with the attached image (circular layout, dark theme).
3. Test interactivity (hover/click/tooltips) for domain nodes.
4. Validate responsiveness and accessibility.
5. Review overall site layout for clarity and usability.

---

**Decisions**
- Use a circular layout with "Command" at the center, domains around.
- Visualization library chosen based on compatibility and ease of use.
- UI improvements focus on clarity, engagement, and prototype quality.

---

**Further Considerations**
1. Should domain nodes link to detailed views or actions? Recommend: Add tooltips or modal popups for each domain.
2. Should the graph be static or allow dynamic updates? Recommend: Start with static, plan for dynamic in future.
3. Should the UI support additional domains or relationships? Recommend: Design for extensibility.

---

