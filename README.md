# siyolang.org

The official website for the [Siyo programming language](https://github.com/urunsiyabend/SiyoCompiler).

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npm run typecheck
npm test # builds the production page and checks release content
```

Built with Next.js, React, TypeScript, and Tailwind CSS.

## Deploy

The repository includes a Netlify build configuration. Import the GitHub
repository in Netlify and assign `siyolang.org` as the production domain.
