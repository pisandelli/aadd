# 📋 Project Specification (AADD PRD)

> **Instructions:** Fill this document with implementation-level detail.
> **Protocol:** Align the solution with `SKILL.md`, `rules.md`, and DareDash docs (`modules/daredash/docs/LLM.md` and `modules/daredash/llms.md`).

## 1. 🎯 Overview & Objectives
**Project Name:** [Name]
**Main Objective:** [Describe what the software does and for whom]
**Key Differentiator:** [What makes it unique?]

---

## 2. 👤 Personas & User Stories
| Persona | Wants (Action) | For (Benefit) |
| :--- | :--- | :--- |
| **Admin** | Manage users | Maintain system security |
| **Client** | View dashboard | Track metrics in real time |

---

## 3. 🗺️ Sitemap & Navigation
Expected folder structure in `app/pages/`.

* `/`
* `/auth/*`
* `/dashboard`
* Additional routes: [Describe]

Also define:

* Protected vs public routes
* Layout usage (`layouts/default.vue`, dashboard shell, etc.)
* Where `dd-toaster` lives

---

## 4. 💾 Data Modeling
Define main entities and relationships.

If a database is required, draft the schema direction.
If not, explicitly state that Prisma is excluded.

```prisma
model User {
  id    String @id @default(cuid())
  email String @unique
}
```

---

## 5. 🔌 API Requirements (Layer 1)
List key API modules.

### UserModule
* `login(email, password)`
* `register(data)`
* `getProfile()`

### ExampleDomainModule
* `list(filters)`
* `create(data)`

---

## 6. 🧠 State Strategy (Layer 2)
For each major domain, define:

* store name
* state shape (`data`, `loading`, `error`)
* SSR hydration points
* optimistic vs pessimistic updates
* retry and empty-state behavior

---

## 7. 🎨 DareDash UI Strategy (Layer 3)
* **Prefix:** [Default `dd` or custom]
* **Component Naming Convention:** `kebab-case` in Pug
* **Layout Primitives:** [Which of `dd-layout`, `dd-sidebar`, `dd-stack`, `dd-grid`, etc. will structure the app]
* **Forms Strategy:** [`dd-form-*` with `vee-validate` / primitives only / mixed]
* **Feedback Strategy:** [`dd-alert`, `dd-loading`, `useToaster`, `dd-modal`, `dd-drawer`, etc.]
* **Tables / Menus / Tabs / Navigation:** [Planned components]
* **Custom CSS Policy:** [What cannot be solved directly by DareDash and why]

---

## 8. 🎛️ Tokens, Themes, and Icons
* **Tokens Source:** [Default tokens / custom directory / merged]
* **Theme Model:** [Single theme / light-dark / custom branded themes]
* **Icon Overrides:** [Document `app.config.ts` keys to override]
* **Prefix Impact:** Describe how token references and examples change if prefix changes.

---

## 9. 🛡️ Critical Business Rules
1. [Rule 1]
2. [Rule 2]
3. [Rule 3]

---

## 10. ✅ Validation & Test Plan
* Unit tests for stores and pure logic
* Component tests for critical rendering and interaction paths
* Validation that DareDash public APIs only were used
* Validation that forms use wrapper vs primitive correctly
* Validation that prefix usage is consistent across markup and CSS variables
