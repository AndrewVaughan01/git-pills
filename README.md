# Git Pills
<!-- ALL-CONTRIBUTORS-BADGE:START - Do not remove or modify this section -->
[![All Contributors](https://img.shields.io/badge/all_contributors-2-orange.svg?style=flat-square)](#contributors-)
<!-- ALL-CONTRIBUTORS-BADGE:END -->

Git Pills is a small documentation site of short Git lessons: one command or concept at a time. It is a static site built with [VitePress](https://vitepress.vuejs.org/) 0.15 and Vue 3.

The upstream project is [onebeyond/git-pills](https://github.com/onebeyond/git-pills), originally published as `guidesmiths/git-pills`. The live site from that repository is [https://onebeyond.github.io/git-pills/](https://onebeyond.github.io/git-pills/). This fork is [AndrewVaughan01/git-pills](https://github.com/AndrewVaughan01/git-pills).

## Requirements

- Node.js 16 or newer. Install and production build were checked on Node 16, 20, and 22.
- [Yarn 1 (Classic)](https://classic.yarnpkg.com/), matching the committed `yarn.lock`. This repo uses the Yarn v1 lockfile format.

No environment variables are required to install, develop, or build.

## Install

From the repository root:

```bash
yarn install --frozen-lockfile
```

## Develop

```bash
yarn dev
```

VitePress prints the local URL when the dev server starts. Routes are prefixed with `/git-pills/` because `base` in the site config is set for GitHub Pages.

## Build

```bash
yarn build
```

The static site is written to `docs/.vitepress/dist`.

## Preview a production build

```bash
yarn build
yarn serve
```

`yarn serve` hosts `docs/.vitepress/dist` at http://localhost:5000.

## Test

There is no automated test suite and no `yarn test` script. Check a change by running `yarn build`, then `yarn serve`, and reading the page you edited.

## Project structure

```
docs/                         Site content (VitePress)
  index.md                    Home page
  how-to/                     How to add a pill
  pills/                      Lesson pages
  public/                     Files served as-is (favicon and the logos the theme uses)
  .vitepress/config.js        Site title, base path, nav, and edit links
  .vitepress/theme/           Default theme plus brand colors
logos/                        Brand artwork, including variants the site does not display
.github/workflows/            Install, build, and deploy to the gh-pages branch
```

`docs/public/logo_large.png` and `docs/public/logo_small.png` are the same files as the copies in `logos/`. The site serves the `docs/public` copies (the home page hero uses `/logo_small.png`). The home page social image points at `logos/logo_large.png` in the Git repository. The other files in `logos/` (SVG, icon-only, and white variants) are brand sources and are not referenced by the site.

## Configuration

All site settings are in `docs/.vitepress/config.js`. Nothing is read from the environment.

- `base` is `/git-pills/`, the GitHub Pages prefix.
- `themeConfig.repo` is `guidesmiths/git-pills`. That value sets the header GitHub link and the "Edit this page" target. GitHub redirects the old GuideSmiths org to One Beyond, so those links still resolve to the upstream repository.
- `themeConfig.docsDir` is `docs` and `themeConfig.docsBranch` is `main`. Edit links use both.
- `themeConfig.nav` is the Home, Pills, and How to links.

Algolia search is present only as a comment. If you turn it on, the fields are `apiKey` and `indexName`. Both are empty today. Do not commit a real API key.

`.github/workflows/build-deploy.yml` installs dependencies and builds the site on pull requests and on pushes to `main`. A push to `main` also publishes `docs/.vitepress/dist` to the `gh-pages` branch. That publish uses the workflow's built-in `GITHUB_TOKEN` with contents write access. The workflow does not use repository secrets.

## Adding a pill

Add a Markdown file under `docs/pills/`, then link it from `docs/pills/index.md` in alphabetical order within Basic, Medium, or Advanced. The contributor steps are written up in [docs/how-to/index.md](docs/how-to/index.md). That page says `/pills`; the files on disk live in `docs/pills`.

## Contributors ✨

Thanks goes to these wonderful people ([emoji key](https://allcontributors.org/docs/en/emoji-key)):

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tr>
    <td align="center"><a href="https://instagram.com/baumannzone"><img src="https://avatars.githubusercontent.com/u/5422102?v=4?s=100" width="100px;" alt=""/><br /><sub><b>Jorge Baumann</b></sub></a><br /><a href="https://github.com/guidesmiths/git-pills/commits?author=baumannzone" title="Code">💻</a> <a href="#infra-baumannzone" title="Infrastructure (Hosting, Build-Tools, etc)">🚇</a> <a href="#design-baumannzone" title="Design">🎨</a> <a href="#content-baumannzone" title="Content">🖋</a></td>
    <td align="center"><a href="https://github.com/Xexuline"><img src="https://avatars.githubusercontent.com/u/18353937?v=4?s=100" width="100px;" alt=""/><br /><sub><b>Jesus Sabroso</b></sub></a><br /><a href="#content-Xexuline" title="Content">🖋</a></td>
  </tr>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind welcome!
