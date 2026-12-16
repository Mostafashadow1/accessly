<p align="center">
  <img
    src="https://raw.githubusercontent.com/Mostafashadow1/accessly/main/packages/accessly/assets/cover.png"
    alt="Accessly - Explainable access control for React"
    width="100%"
  />
</p>

<h1 align="center">Accessly</h1>

<p align="center">
  Explainable access control for React and Next.js.
</p>

<p align="center">
  <a href="https://accessly.shadow-coding.com/"><strong>Website</strong></a>
  ·
  <a href="https://accessly.shadow-coding.com/docs">Docs</a>
  ·
  <a href="https://accessly.shadow-coding.com/lab">Lab</a>
  ·
  <a href="https://www.npmjs.com/package/accessly">npm</a>
  ·
  <a href="https://bundlephobia.com/package/accessly">Bundle size</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/accessly"><img alt="npm version" src="https://img.shields.io/npm/v/accessly?color=7c5cff" /></a>
  <a href="https://bundlephobia.com/package/accessly"><img alt="bundle size" src="https://img.shields.io/bundlephobia/minzip/accessly?label=minzip&color=22c55e" /></a>
  <a href="https://www.npmjs.com/package/accessly"><img alt="dependencies" src="https://img.shields.io/badge/runtime%20deps-0-22c55e" /></a>
  <a href="https://github.com/Mostafashadow1/accessly/blob/main/packages/accessly/package.json"><img alt="tree shaking" src="https://img.shields.io/badge/tree--shaking-friendly-7c5cff" /></a>
  <a href="https://www.typescriptlang.org/"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-ready-3178c6" /></a>
  <a href="https://github.com/Mostafashadow1/accessly/blob/main/LICENSE"><img alt="license" src="https://img.shields.io/badge/license-MIT-8b95b7" /></a>
</p>

<p align="center">
  <a href="https://accessly.shadow-coding.com/lab">
    <img
      src="https://raw.githubusercontent.com/Mostafashadow1/accessly/main/packages/accessly/assets/demo.gif"
      alt="Accessly Lab demo: the same permission check runs on Laravel and NestJS and explains why it was allowed or denied"
      width="100%"
    />
  </a>
</p>

---

<p align="center">
  <img
    src="./assets/palestine-solidarity-banner.png"
    alt="This project stands with Palestine — Freedom, dignity, and justice."
    width="100%"
  />
</p>

<p align="center">
  <strong>🇵🇸 This project stands with Palestine — freedom, dignity, and justice.</strong>
</p>

---

Accessly is a small React permission layer for rendering UI from a normalized access model. It provides permission components, hooks, backend adapters, navigation filtering, feature flag checks, RBAC expansion, wildcard matching, and explainable allow/deny decisions.

This repository contains the published `accessly` package and the public website/docs/Lab.

Accessly is frontend access control. It controls what React renders for the current authenticated user; it does not replace backend authorization.

## When to use Accessly

- UI must show, hide or disable buttons, pages, sections or menu items based on the current user's roles, permissions or feature flags.
- Your backend returns permissions in its own shape and you want one normalized model in the UI.
- You need to debug why a user cannot see something (`useAccessDecision`, `formatDecision`).

**Not for:** Accessibility (a11y) work: Accessly is about authorization. Server-side authorization of APIs and data. Always enforce permissions on the server too; Accessly only controls what the UI renders. Attribute-based policies with conditions (ABAC expressions). Use CASL or a policy engine.

> **Using an AI coding agent?** This package ships an [`AGENTS.md`](https://github.com/Mostafashadow1/accessly/blob/main/packages/accessly/AGENTS.md) and an [`llms.txt`](https://github.com/Mostafashadow1/accessly/blob/main/packages/accessly/llms.txt) with usage rules and examples. Agents with the Context7 MCP can fetch these docs directly.

---

## Why Accessly?

Frontend access logic often starts as simple conditionals and grows into scattered role checks, permission strings, feature flag branches, and duplicated navigation rules.

Accessly gives React apps one consistent way to ask access questions:

- Can this user see this UI?
- Which permission matched?
- Was access granted directly, through a role, by wildcard, or by feature flag?
- Which permission is missing?
- Can this backend response be normalized without changing the backend?

## Package Features

- **PermissionProvider** for supplying access data to React.
- **Can, Cannot, ProtectedRoute** for declarative UI gating (with render props support).
- **usePermission** for boolean permission checks.
- **usePermissions** for concurrent batch permission & flag evaluations.
- **useAccessDecision** for inspectable allow/deny decisions.
- **useAccessModel** for reading the normalized model.
- **RBAC expansion** with `rolePermissions`.
- **Wildcard permissions** such as `users.*`, `reports.*`, and `*`.
- **Feature flag checks** with `{ flag: "features.new-dashboard" }`.
- **Backend adapters** with `createAdapter`.
- **Built-in adapters** for flat permissions, grouped actions, pages, nested modules, and feature flags.
- **Navigation filtering** with `any`, `all`, `flag`, and nested menu pruning.
- **Debug utilities** for formatting decisions and inspecting access models.
- **TypeScript declarations** for ESM and CJS consumers.
- **Zero runtime dependencies**: no regular `dependencies`; React is a peer dependency.
- **Tree-shaking friendly**: ESM build, package exports, and `"sideEffects": false`.

## Installation

```bash
npm install accessly
```

Other package managers:

```bash
pnpm add accessly
yarn add accessly
bun add accessly
```

## Quick Start

```tsx
import { PermissionProvider, Can } from "accessly";

export function App() {
  return (
    <PermissionProvider
      access={{
        user: { id: "user_1", roles: ["admin"] },
        permissions: ["users.create", "reports.view"],
        flags: ["features.new-dashboard"],
      }}
    >
      <Can permission="users.create" fallback={<span>Read only</span>}>
        <button>Create user</button>
      </Can>
    </PermissionProvider>
  );
}
```

## Important Model Rules

- `AccessModel` is for the current authenticated user/session only.
- Do not pass every user in your system to `PermissionProvider`.
- `PermissionProvider` stores access data in React Context.
- `usePermission` reads from `PermissionProvider`.
- `checkPermission` is pure and requires access data manually.
- Wildcards are optional and segment-based.
- Feature flags are exact-match only.
- `ProtectedRoute` renders children, loading, or fallback UI; it does not redirect automatically.

## Explainable Decisions

Accessly does not only return `true` or `false`. It returns a decision object that explains the result.

```tsx
import { useAccessDecision } from "accessly";

export function ExportButton() {
  const decision = useAccessDecision("reports.export");

  if (!decision.allowed) {
    return <span>Missing: {decision.missing?.join(", ")}</span>;
  }

  return <button>Export report</button>;
}
```

Example decision:

```json
{
  "allowed": true,
  "reason": "allowed",
  "requested": ["reports.export"],
  "matched": ["reports.*"],
  "checkedFrom": "wildcard"
}
```

## Debugging Access Decisions

Use `useAccessDecision` when a React component needs to explain hidden UI.

```tsx
import { formatDecision, useAccessDecision } from "accessly";

export function ExportDebugPanel() {
  const decision = useAccessDecision("reports.export");

  return <pre>{formatDecision(decision)}</pre>;
}
```

Use `checkPermission` outside React when you already have an access model.

```ts
import { checkPermission, formatDecision, inspectAccess } from "accessly";

const access = {
  permissions: ["reports.*"],
  flags: ["features.beta"],
};

const allowed = checkPermission(access, { permission: "reports.export" });
const denied = checkPermission(access, { permission: "billing.manage" });

console.log(formatDecision(allowed));
console.log(formatDecision(denied));
console.log(inspectAccess(access));
```

Allowed decisions show `allowed`, `requested`, `matched`, and `checkedFrom`.
Denied decisions show `reason`, `requested`, `missing`, and `checkedFrom`.
Loading decisions use `reason: "not_ready"`.

For local development, you can copy this small debug component into your app:

```tsx
import { formatDecision, useAccessDecision } from "accessly";
import type { PermissionCheckInput } from "accessly";

export function AccessDecisionDebug({
  permission,
  label = "Access decision",
}: {
  permission: string | PermissionCheckInput;
  label?: string;
}) {
  const decision = useAccessDecision(permission);

  return (
    <section aria-label={label}>
      <strong>{label}</strong>
      <pre>{formatDecision(decision)}</pre>
    </section>
  );
}
```

Accessly does not export this component so production UI stays yours to design.

## TypeScript DX

All public APIs and types are imported from the root package.

```ts
import {
  Can,
  PermissionProvider,
  checkPermission,
  createAccessChecker,
  isAccessModel,
} from "accessly";
import type {
  AccessDecision,
  AccessModel,
  PermissionCheckInput,
} from "accessly";
```

Invalid permission inputs are caught by TypeScript:

```ts
const access: AccessModel = { permissions: ["users.create"] };

checkPermission(access, { permission: "users.create" });
checkPermission(access, { any: ["users.create", "users.invite"] });
checkPermission(access, { all: ["reports.view", "reports.export"] });
checkPermission(access, { flag: "features.beta" });

// TypeScript error: use `permission`, not `permissions`.
checkPermission(access, { permissions: "users.create" });
```

Lightweight type guards help when receiving unknown JSON. They are practical
shape checks, not a full validation framework.

```tsx
import { PermissionProvider, isAccessModel } from "accessly";

const data: unknown = await response.json();

if (!isAccessModel(data)) {
  throw new Error("Invalid access model");
}

<PermissionProvider access={data}>
  <App />
</PermissionProvider>;
```

## Outside React Usage

`checkPermission` is pure. It requires an access model every time because it
does not read React Context or any global store.

```ts
import { checkPermission, createAccessChecker } from "accessly";

const access = { permissions: ["users.create"] };

checkPermission(access, { permission: "users.create" });

const checker = createAccessChecker(access);

checker.can("users.create");
checker.decision({ flag: "features.beta" });
```

If your app has its own auth/session store, wrap `checkPermission` or
`createAccessChecker` at the edge of that store and keep backend authorization
separate.

## Backend Adapter Example

Use `createAdapter` when your backend returns a shape that is not already an Accessly `AccessModel`.

```tsx
import { PermissionProvider, createAdapter } from "accessly";

type BackendUser = {
  id: string;
  roles: string[];
  permissions: string[];
  featureFlags: string[];
};

const backendAdapter = createAdapter((source: BackendUser) => ({
  user: {
    id: source.id,
    roles: source.roles,
  },
  permissions: source.permissions,
  flags: source.featureFlags,
}));

export function Product({ user }: { user: BackendUser }) {
  return (
    <PermissionProvider source={user} adapter={backendAdapter}>
      <App />
    </PermissionProvider>
  );
}
```

## Website

The public website is deployed here:

[https://accessly.shadow-coding.com/](https://accessly.shadow-coding.com/)

Useful routes:

- Docs: [https://accessly.shadow-coding.com/docs](https://accessly.shadow-coding.com/docs)
- AI prompts: [https://accessly.shadow-coding.com/docs/ai](https://accessly.shadow-coding.com/docs/ai)
- Use cases: [https://accessly.shadow-coding.com/docs/use-cases](https://accessly.shadow-coding.com/docs/use-cases)
- Lab: [https://accessly.shadow-coding.com/lab](https://accessly.shadow-coding.com/lab)

## Monorepo Structure

This repository is a pnpm monorepo.

```text
apps/
  website/       Website, docs, and Accessly Lab
packages/
  accessly/      Published accessly package
```

## Development

Install dependencies:

```bash
pnpm install
```

Run all workspace builds:

```bash
pnpm build
```

Run package build:

```bash
pnpm --filter accessly build
```

Run website build:

```bash
pnpm --filter website build
```

Run tests:

```bash
pnpm test
```

## Package Links

- npm: [https://www.npmjs.com/package/accessly](https://www.npmjs.com/package/accessly)
- Bundle size: [https://bundlephobia.com/package/accessly](https://bundlephobia.com/package/accessly)
- Package README: [packages/accessly/README.md](packages/accessly/README.md)
- Package source: [packages/accessly/src](packages/accessly/src)

## Security Note

Accessly controls frontend rendering. It helps React apps hide, show, explain, and organize UI based on access data.

It does **not** replace server-side authorization. Sensitive actions, private API routes, data fetching, mutations, billing operations, and admin actions must still be authorized on the server.

## License

MIT © [Mostafa Mohamed Abdalla](https://github.com/Mostafashadow1)
