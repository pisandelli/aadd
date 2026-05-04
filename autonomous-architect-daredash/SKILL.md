---
name: autonomous-architect-daredash
description: Reference Manual and Implementation Guide for the Autonomous Architect DareDash stack.
---

# 📘 AADD: Reference Manual

## 📖 Overview
This document is the implementation guide for **Autonomous Architect DareDash (AADD)**.
It preserves the original Autonomous Architect philosophy around Nuxt architecture, state flow, SSR, and verification, but replaces the custom Stylus-driven UI layer with the **DareDash** UI library.

The UI source of truth is:

* [`modules/daredash/docs/LLM.md`](../../modules/daredash/docs/LLM.md)
* [`modules/daredash/llms.md`](../../modules/daredash/llms.md)

When those documents and generic frontend instincts conflict, prefer the DareDash docs.

---

## 🚀 1. Initialization & Setup

### 1.1. Install and Configure
1.  Use **pnpm**, not Bun.
2.  Install DareDash as a **Nuxt module**.
3.  Use [`resources/nuxt.config.template.ts`](./resources/nuxt.config.template.ts) as the base `nuxt.config.ts`.
4.  Decide the component/token prefix up front.
    * Default: `dd`
    * If the prefix changes, update **component names, token references, and examples** consistently.
5.  Restart the dev server after changing the prefix.

### 1.2. Public DareDash Surface
Safe public APIs for generated app code:

* Auto-registered DareDash components
* `useToaster`
* Module options: `tokens`, `prefix`, `debug`
* `appConfig.daredash.icons`

Do **not** generate app code that imports from:

* `runtime/components/*`
* `runtime/shared/utils/*`
* `#dd/*`
* `useBaseComponent`
* `useThemeEditor`

---

## 🏗️ 2. Architectural Patterns

### 2.1. The 3-Layer Architecture
Data flow remains strictly unidirectional.

1.  **Layer 1: API Modules (`app/api/`)**
    * Raw network execution only
    * Stateless
    * Returns typed payloads or throws
    * Reference: [api-dna.ts](./examples/api-dna.ts)
2.  **Layer 2: Stores (`app/stores/`)**
    * Business logic and source of truth
    * Owns `data`, `loading`, `error`
    * Reference: [store-dna.ts](./examples/store-dna.ts)
3.  **Layer 3: Components / Pages**
    * Visual orchestration only
    * Consume stores, never call API directly
    * Reference: [component-dna.vue](./examples/component-dna.vue)

### 2.2. Store-First SSR
Use `await useAsyncData(() => store.action())` in pages and route-level shells so the first render is SSR-safe and hydrated from the store.

### 2.3. Pinia
* Use store HMR with `acceptHMRUpdate`
* Keep the store shape consistent
* Add persistence only when explicitly needed

---

## 🎨 3. DareDash UI Strategy

### 3.1. Template Convention
AADD uses:

* **Pug**
* **kebab-case tags**

This is the official AADD writing convention, even though some DareDash LLM examples use `DdButton` and similar PascalCase forms.

Example:

```pug
dd-button(primary) Save
```

Do not mix `DdButton` and `dd-button` in the same artifact.

### 3.2. Layout First, via DareDash
Prefer DareDash layout primitives before custom wrappers:

* `dd-layout`
* `dd-sidebar`
* `dd-stack`
* `dd-cluster`
* `dd-grid`
* `dd-box`
* `dd-center`

Begin page and component structure with layout primitives when possible.

### 3.3. Variants and Attributes
DareDash styling is attr-driven.

Preferred:

```pug
dd-button(primary outline) Save
dd-stack(compact)
dd-cluster(between)
```

Forbidden:

```pug
dd-button(variant="primary") Save
```

Use only recognized attrs documented by DareDash.

### 3.4. Forms
Use:

* `dd-form-input`
* `dd-form-select`
* `dd-form-textarea`
* `dd-form-checkbox`
* `dd-form-radio`
* `dd-form-toggle`

only when the form is integrated with `vee-validate`.

Otherwise use the primitives directly:

* `dd-input`
* `dd-select`
* `dd-textarea`
* `dd-checkbox`
* `dd-radio`
* `dd-toggle`

### 3.5. Feedback and Notifications
* Use `dd-alert` for inline feedback
* Use `dd-loading` for loading indicators
* Use `useToaster` with a **single** `dd-toaster` near the app root for transient global notifications

### 3.6. Customization Policy
Customization order is strict:

1.  Choose the correct DareDash component
2.  Activate supported attrs
3.  Adjust tokens or exposed CSS variables
4.  Only then consider small local CSS overrides

Custom CSS in app code is an exception, not the default path.

---

## 🧬 4. Code DNA
Use these files as the AADD gold standard:

* [api-dna.ts](./examples/api-dna.ts)
* [store-dna.ts](./examples/store-dna.ts)
* [component-dna.vue](./examples/component-dna.vue)
* [page-dna.vue](./examples/page-dna.vue)
* [test-dna.spec.ts](./examples/test-dna.spec.ts)

---

## 🧪 5. Quality Assurance Strategy

### 5.1. Testing Scope
* Utils: high coverage for pure logic
* Stores: mock API and validate state transitions
* Components: test rendering, props, events, and state handling

### 5.2. Validation Routine
Before declaring success:

1.  Run through [`resources/checklist.md`](./resources/checklist.md)
2.  Ensure no invented DareDash props, attrs, or internal imports were used
3.  Ensure component prefix usage is consistent
4.  Ensure types are strict and tests cover logic changes

### 5.3. Self-Annealing
If a recurring DareDash misuse or architectural gap is discovered, update this skill or the rules so future generations avoid the same error.
