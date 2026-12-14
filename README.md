# Iota website

Static project site built with Deno tasks, Vite, and Tailwind CSS 4.

## Requirements

- Deno 2.x
- Internet access for initial npm dependency resolution

## Run locally

```sh
deno task dev
```

Vite prints the local preview URL.

## Build

```sh
deno task build
```

The static site is generated in `dist/`.

To inspect the production build locally:

```sh
deno task preview
```

## GitHub Pages setup

3. Push the project to the `main` branch.
4. In GitHub repository settings, go to **Pages** and set the source to **GitHub Actions**.
5. The workflow at `.github/workflows/deploy.yml` builds using Deno and publishes `dist/`.

The example code snippets on the page are illustrative; confirm them against the current Iota syntax before publishing.
