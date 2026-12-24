# Validation guide

## Automated checks

Use Node.js 24 and the committed dependency lockfile.

```sh
npm ci
npm test
npm run typecheck
npm run build
```

Version 1.1 was validated with 15 deterministic unit tests, TypeScript and a Vite production build. Tests use synthetic data, not private evidence.

## Browser smoke checklist

Start the application with `npm run dev`, then use a modern Chromium-based browser on localhost.

1. Select two synthetic files with equal contents and one with different contents; inspect the case.
2. Confirm one identical-content group, then export the case manifest. Compare a digest with a trusted independent tool, such as `shasum -a 256 file` on macOS.
3. Import a manifest with one matching file, one changed digest and one missing entry; verify that the additional current file is marked added.
4. Inspect a file longer than 256 bytes, advance to the next hex page and confirm the offset begins at hexadecimal 100. Verify the entropy profile is limited to 32 partitions.
5. Scan printable strings using a synthetic ASCII fixture, then hide the results. Verify the exported manifest excludes the strings.
6. Switch to Single file and back to Case workbench; confirm the session state is retained. Set the viewport to 390px wide and check horizontal overflow.
7. Clear case and confirm the previous inventory, reference and results are gone.

These workflows passed a local automated Chromium smoke run using synthetic files, including validation of downloaded JSON and no page errors. This is not independent forensic certification.
