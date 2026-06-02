#  🚀 Virtual Scroll High Performance project

A high-performance Angular demo showcasing custom virtual scrolling, reactive state management, and smooth UX for large datasets.

<img width="900" height="492" alt="preview" src="https://github.com/user-attachments/assets/041142af-3847-45e3-b652-e09be763d769" />


---

##  🚀 Features

- 1,000 users and 10,000 posts (generated client-side)
- Multi-select user filtering
- Debounced full-text search (title + body)
- Sorting (recent / title)
- Deep-linking via URL query params
- Post dialog with generated comments
- Keyboard navigation support
- Reset filters functionality

---

##  🏗 Architecture

The application is built using **Angular 20 standalone components** with a focus on simplicity, performance, and clear separation of concerns.

### 🧩 Key design decisions

- **Feature-based structure**
  - `users/` and `posts/` are isolated feature areas
- **Core layer**
  - `models/` — type definitions
  - `data/` — demo data generation
  - `state/` — lightweight store (signals-based)
- **Shared layer**
  - reusable virtual scroller implementation

---

###  🧠 State management

A small custom store (based on Angular **signals**) is used instead of NgRx.

It manages:

- `usersSelected: Set<number>`
- `postSearch: string`
- `sort: 'recent' | 'title'`

Derived state (e.g. filtered posts) is computed reactively.

State is also synchronized with URL query parameters for deep linking and restoration on reload.

---

### 📜 Virtual Scroller

A custom virtual scrolling solution was implemented without CDK or third-party libraries.

Key features:

- Supports **variable item heights**
- Uses **item recycling** to minimize DOM size
- Maintains a **windowed render range** based on scroll position
- Measures item heights dynamically
- Uses `trackBy` to prevent unnecessary DOM re-creation

This allows smooth scrolling even with large datasets (10,000+ items).

---

## ⚡Performance techniques

- `ChangeDetectionStrategy.OnPush` everywhere
- `trackBy` for stable DOM updates
- Custom virtual scrolling (no full list rendering)
- Debounced search (`200ms`) with cancellation of stale input
- Minimal state updates via signals
- Avoidance of unnecessary reflows and DOM churn

---

##  📊 Performance

- Lighthouse (Desktop): **99 (production build)**
- Smooth scrolling without visible jank
- No large DOM or layout thrashing observed

---
## 🧪 E2E Tests

The project includes Cypress end-to-end tests covering:

- Application bootstrap
- Post search
- User filtering
- Multi-select filtering
- Post dialog interactions
- URL state restoration
---

##  ▶️ How to run locally

```bash
npm install
ng serve
```

Then open:
```http://localhost:4200```

##  ▶️ Production build
```bash
ng build
```

Then open the provided link in your browser.

## 📝 Notes
- All data is generated on the client for simplicity
- No external UI or virtualization libraries were used
- Focus was placed on performance, UX, and maintainability

## 🎯 Possible improvements
- Scroll-to-active item for keyboard navigation
- More advanced accessibility (ARIA roles, focus management)
- Sticky headers refinement
- Unit tests
