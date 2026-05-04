# ✅ AADD Validation Checklist

> **PROTOCOL:** Execute this checklist before marking any task complete.

## 1. DareDash Integration
- [ ] Is `daredash` installed and configured as a Nuxt module?
- [ ] Is the chosen prefix documented and used consistently in examples, templates, and CSS variable references?
- [ ] If the prefix is not `dd`, were component tags and `--prefix-*` variable references updated?
- [ ] Are `appConfig.daredash.icons` overrides centralized in `app.config.ts` when customization is needed?

## 2. DareDash API Discipline
- [ ] Are all components used through the public auto-registered API only?
- [ ] Did I avoid imports from `runtime/components/*`, `runtime/shared/utils/*`, `#dd/*`, `useBaseComponent`, and `useThemeEditor`?
- [ ] Did I avoid invented props, emits, slots, and attrs?
- [ ] Did I avoid `variant="primary"` and use recognized attrs instead?

## 3. Templates & Composition
- [ ] Is the template written in Pug?
- [ ] Are component tags consistently `kebab-case`?
- [ ] Did I start page/component structure with DareDash layout primitives where appropriate?
- [ ] Did I use `tag` and semantics correctly on layout primitives?

## 4. Forms & Feedback
- [ ] Are `dd-form-*` components used only inside `vee-validate`-driven flows?
- [ ] Are standalone forms using primitives such as `dd-input`, `dd-select`, and `dd-textarea`?
- [ ] Is there exactly one `dd-toaster` in the app shell?
- [ ] Are inline vs transient feedback patterns using `dd-alert` vs `useToaster` correctly?

## 5. Architecture & Logic
- [ ] Does the data flow follow `API -> Store -> Component`?
- [ ] Does the store state follow the shape `{ data, loading, error }` where applicable?
- [ ] Is SSR hydration using `await useAsyncData(() => store.action())` where initial route data is required?
- [ ] Did I avoid direct API calls from components?

## 6. Styling Strategy
- [ ] Did I first try DareDash component choice, attrs, tokens, and exposed variables before custom CSS?
- [ ] If custom CSS exists, is it minimal and clearly justified?
- [ ] Are CSS variable overrides using the active prefix correctly?

## 7. Quality
- [ ] Are TypeScript types strict and intentional?
- [ ] Are tests present for logic and state behavior?
- [ ] Are loading, error, empty, ideal, and partial states visibly handled for data-driven screens?
