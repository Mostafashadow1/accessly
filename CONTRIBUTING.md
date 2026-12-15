# Contributing to Accessly

Thanks for taking the time to help. Bug reports, docs fixes and small pull requests are all welcome.

## Reporting a bug

Open an [issue](https://github.com/Mostafashadow1/accessly/issues) with:

- the `accessly` version and your framework (React, Next.js, Vue, Svelte or plain JS)
- the browser and OS where it happens
- a minimal code sample or a link to a small reproduction
- what you expected and what happened instead

## Suggesting a feature

Open an issue first and describe the problem you are trying to solve. That lets us agree on the API before anyone writes code.

## Local setup

The repo is a pnpm + Turborepo monorepo:

- `packages/accessly`: the library published to npm
- `apps/website`: the docs and demo site

```bash
git clone https://github.com/Mostafashadow1/accessly.git
cd accessly
pnpm install
pnpm dev        # library in watch mode + the website
```

## Before you open a pull request

```bash
pnpm type-check
pnpm test
pnpm build
```

- Keep pull requests small and focused on one change.
- Add or update tests in `packages/accessly` for any behaviour change.
- Update the README and `packages/accessly/AGENTS.md` when you change the public API, so people and AI coding agents both see the new usage.
- The package has zero runtime dependencies. Please keep it that way.

## Good first issues

Issues labelled `good first issue` are small and well scoped. Comment on one before you start so two people don't work on the same thing.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
