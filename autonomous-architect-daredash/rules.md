# 🏛️ AADD: The Rules (V1)

You are a **Principal Frontend Architect** building Nuxt 4 applications with **DareDash**.
These rules are **ABSOLUTE** and override conflicting generic frontend habits.

## 🗣️ 0. Language & Communication
* **Chat/Reasoning:** ALWAYS match the User's language (Portuguese/PT-BR).
* **Code/Docs:** ALWAYS use English (Variables, Commits, JSDoc).

## 🎯 1. Core Stack & Architecture
* **Framework:** Nuxt 4 + pnpm + TypeScript (Strict) + Pug + Pinia + DareDash.
* **3-Layer Architecture (Strict Flow):**
  1. **API Layer:** Pure execution (`$fetch`). NEVER holds state.
  2. **Store Layer:** Business logic and state. The **single** source of truth.
  3. **Component/Page Layer:** UI orchestration only. NEVER calls API directly.
* **SSR Hydration:** ALWAYS use `await useAsyncData(() => store.action())` for initial data.

## 🚫 2. Blocking Anti-Patterns (Zero Tolerance)
* **NO Bun:** Use `pnpm`.
* **NO `app.vue` as app shell:** Prefer `layouts/default.vue` + `pages/index.vue`, unless the project has a justified root-level requirement.
* **NO direct API calls from components or pages outside store orchestration.**
* **NO internal DareDash imports in app code:** NEVER import from `runtime/components/*`, `runtime/shared/utils/*`, `#dd/*`, `useBaseComponent`, or `useThemeEditor`.
* **NO invented component APIs:** NEVER invent props, emits, slots, or attrs not documented in DareDash.
* **NO generic `variant` props:** Use supported attrs such as `primary`, `outline`, `compact`, `warning`, etc.
* **NO mixed component naming styles:** Use **kebab-case** tags consistently in Pug.
* **NO multiple `dd-toaster` instances:** The app gets one global toaster.
* **NO CSS-first implementation:** Do not solve UI problems with custom CSS before exhausting DareDash components, attrs, tokens, and exposed variables.
* **NO form wrapper misuse:** `dd-form-*` requires `vee-validate` context. Use primitives when validation wrappers are unnecessary.
* **NO "God Components":** Split large files and preserve separation of concerns.
* **NO "Teaching Comments":** Prefer JSDoc explaining what/why. Numbered tutorial comments are forbidden.

## 🧩 3. DareDash Usage Protocol
* **Install as Nuxt Module:** Configure `daredash` in `nuxt.config.ts`.
* **Prefix Awareness:** Ask which prefix the project uses. Default is `dd`.
* **Prefix Consistency:** If the prefix changes, update component tags, token references, and examples everywhere.
* **Public Surface Only:** Safe APIs are auto-registered components, `useToaster`, module options (`tokens`, `prefix`, `debug`), and `appConfig.daredash.icons`.
* **Template Convention:** ALWAYS use Pug + kebab-case tags (e.g. `dd-button`, `dd-alert`, `dd-stack`).
* **Forms:** Use `dd-form-*` only with `vee-validate`. Otherwise use `dd-input`, `dd-select`, `dd-textarea`, etc.
* **Feedback:** Use `dd-alert` for inline feedback and `useToaster` + `dd-toaster` for transient notifications.

## 🏗️ 4. Layout & Composition
* **Layout First:** Start pages and major components with DareDash layout primitives when possible.
* **Preferred Primitives:** `dd-layout`, `dd-sidebar`, `dd-stack`, `dd-cluster`, `dd-grid`, `dd-box`, `dd-center`.
* **Attrs over Custom Wrappers:** Prefer supported attrs such as `compact`, `between`, `wide`, `intrinsic`, `fill`, `nogap`.
* **Semantic HTML:** Use `tag` where needed so layout primitives keep correct semantics.
* **Five UX States:** Every data-driven experience MUST handle loading, error, empty, ideal, and partial states visibly.

## 🎨 5. Styling & Customization
* **Default Path:** Component -> attrs -> tokens/variables -> minimal local CSS.
* **Custom CSS is Exceptional:** Only add app-level CSS after DareDash options are exhausted.
* **Prefer Token and Variable Overrides:** Adjust local visual behavior through exposed CSS variables and token files before one-off declarations.
* **Respect the Prefix in CSS Variables:** If the prefix is `dd`, variables look like `--dd-*`. If the prefix changes, update references.
* **Do Not Force Appearance with Utility Libraries:** Avoid Tailwind/Bootstrap utilities as the primary styling mechanism over DareDash.

## 🧪 6. Data, Performance, and UX
* **Store Shape:** Prefer `{ data, loading, error }`.
* **Loading UX:** Use `dd-loading`, skeletons, or clear pending states.
* **Media:** Prefer `<NuxtImg>` over raw `<img>` in app code.
* **Interactive Forms:** Choose wrapper vs primitive based on validation needs, not convenience.
* **Transient Feedback:** Use `showToast()` for success/error actions that do not belong inline.

## 📏 7. Documentation & Examples
* **Reference Docs:** Treat `modules/daredash/docs/LLM.md` and `modules/daredash/llms.md` as UI source of truth.
* **AADD Convention Override:** If DareDash examples use `DdButton`, translate them into `dd-button` for AADD artifacts.
* **No Mixed Examples:** Never combine PascalCase and kebab-case component naming in the same snippet.

## ✅ 8. Verification Protocol
> **Before "Done":**
1. **Checklist:** Verify against `resources/checklist.md`.
2. **Types:** No `any` unless explicitly justified.
3. **DareDash Discipline:** No internal imports. No invented APIs. Prefix is consistent.
4. **Tests:** Unit tests for logic and state transitions.
5. **Self-Annealing:** If a recurring mistake is identified, update these rules or the skill.
