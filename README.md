# RecovAI Forensics Suite

**Version 1.1 · Multi-file case workbench**

A browser-based digital evidence inspection workbench and an interactive digital forensics case-study prototype.

![CI](https://github.com/manyavasu2006/recovai-forensics-suite/actions/workflows/ci.yml/badge.svg)

RecovAI separates **actual local file inspection** from **simulated forensic recovery workflows**. It is intended as an educational portfolio project, not as certified forensic software.

![Case workbench with synthetic evidence](docs/case-workbench.png)

[Single-file workspace screenshot](docs/workbench.png)

## Getting started

**Requirements:** Node.js 24 and npm. No API key, database, or backend is required.

```sh
git clone https://github.com/manyavasu2006/recovai-forensics-suite.git
cd recovai-forensics-suite
npm ci
npm run dev
```

Open the localhost URL printed by Vite. Use HTTPS for a deployed build; browser cryptography requires a secure context.

## Case workbench (new in 1.1)

- Inspect up to 16 selected files, with a 32 MiB per-file and 128 MiB total limit. Batch hashing runs sequentially and can be cancelled between files.
- Group identical content by SHA-256 and byte size; the original files are never modified.
- Import a version-1 local evidence or case manifest (up to 1 MiB) and compare exact names, sizes and digests. Results distinguish matching, changed, added, missing and ambiguous names.
- Browse 256-byte hex pages by decimal or hexadecimal offset. View up to 32 entropy blocks and scan a bounded printable-ASCII preview (first 1 MiB, six-byte minimum, maximum 100 strings).
- Export metadata-only case inventory and comparison JSON. Raw bytes and printable strings are not exported.

The case is held in memory, not persisted to storage. A reload clears the workspace. Imported references are untrusted and unauthenticated. Equal file hashes do not establish provenance. For individual expected-digest verification, use **Single file**.

## Core functionality

| Local evidence workspace (real) | Sample case workflows (simulated) |
| --- | --- |
| SHA-256 fingerprint of selected file bytes | Investigation dashboard with case telemetry |
| Comparison against an optional trusted digest | Evidence ingestion and hardware write-block UI |
| Basic leading-byte signature recognition | Fragment reconstruction and prioritization visualization |
| Shannon byte entropy and 128-byte hex preview | Evidence intelligence and sample artifact filtering |
| JSON inspection manifest download | Fictional recovery report, JSON sample exports and browser printing |

### Workflow

1. Open **Single file** and select a file you are authorized to inspect (up to 32 MiB).
2. Optionally supply a SHA-256 digest from an independently trusted source.
3. Run inspection to obtain the computed hash, comparison result, signature and entropy.
4. Download the JSON manifest, which contains metadata but excludes raw file bytes.
5. Open **Explore sample case** to see the fictional recovery workflow.

The sample case remains separate from real local inspection. No AI inference, file carving, physical disk access, hardware write-blocking, AFF4 packaging, or chain-of-custody verification is implemented.

## Architecture

```mermaid
flowchart LR
    A[Selected local file] --> B[Browser file reader]
    B --> C[Web Crypto SHA-256]
    B --> D[Signature, entropy, hex preview]
    C --> E[JSON manifest]
    D --> E
    F[Synthetic case fixtures] --> G[Sample case views]
```

- `src/views/LocalEvidenceView.tsx` — local inspection interface
- `src/lib/evidence.ts` — pure analysis functions and verification
- `src/lib/case.ts` — bounded case inventory and reference comparison
- `src/lib/byteAnalysis.ts` — paginated hex formatting, block entropy and bounded ASCII previews
- `src/views/CaseWorkspace.tsx` — real case workbench and byte explorer
- `src/lib/download.ts` — browser-generated JSON export
- `src/data/mockData.ts` — fictional sample-case data
- `src/views/` — dashboard, ingestion, reconstruction, intelligence and reporting views
- `tests/` — deterministic unit tests
- `docs/` — design, limitations and contribution guidance

## Development

```sh
npm ci
npm test
npm run typecheck
npm run build
npm run preview
```

The build output is in `dist/`. The workflow in `.github/workflows/ci.yml` runs the test, type-check and build steps for pull requests and pushes to main.

## Privacy and limitations

- The browser reads files selected by the user. No file contents are transmitted by the inspection code.
- Typography and Material Symbols are bundled with the application; the file inspector does not need an external API.
- A local manifest or comparison report contains filenames, metadata and computed SHA-256; review it before sharing. Printable ASCII may reveal sensitive data; it stays on screen until hidden or the session is cleared.
- A file digest identifies bytes, not provenance. A matching digest only verifies equality to the supplied reference.
- File type identification relies on limited magic bytes. Entropy is descriptive, not proof of encryption, damage or authenticity.
- The 32 MiB cap bounds browser memory use. Larger disk images are not supported.
- All sample case values, credentials-related examples, simulated analyst identities, standards and claims are fictional. Do not rely on them for real investigations.

See [architecture and roadmap](docs/architecture.md), [contributing](CONTRIBUTING.md), and [security](SECURITY.md).

## Licensing

See [licensing status](LICENSE.md). The proposed MIT license requires explicit rights-holder approval.
