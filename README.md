# EDN UI Registry

A collection of reusable UI components built with Next.js, React, Base UI, and Tailwind CSS. This public GitHub repository is configured as a shadcn registry.

## Install components

List the available registry items:

```bash
npx shadcn@latest list EDnotSheeran/ui
```

Add a component to a project that has shadcn configured:

```bash
npx shadcn@latest add EDnotSheeran/ui/button
```

Replace `button` with another item name, such as `accordion`, `input-group`, or `sidebar`.

## Validate the registry

```bash
npm run registry:validate
```

Registry items and their source files are declared in [`registry.json`](./registry.json). The CLI reads this manifest directly from GitHub, so no registry server or generated JSON output is required.

## Local development

```bash
npm install
npm run dev
```

## Component development and tests

Start Storybook to browse the component stories:

```bash
npm run storybook
```

Run the Storybook stories as browser tests with Vitest and Playwright:

```bash
npm run test:storybook
```

Build a static Storybook site:

```bash
npm run build-storybook
```
