# Architecture and roadmap

## Design

The application is a static Vite/React frontend. The local evidence analysis module works only on user-selected browser File objects. It computes SHA-256 with Web Crypto, detects a small set of file signatures, computes Shannon entropy over the byte buffer, and derives a bounded hex preview. The manifest is generated on demand as a JSON Blob.

Version 1.1 adds a session-only case workbench:

- `case.ts`: validates batch size/count, hashes sequentially with cancellation checkpoints, groups equal-content files, parses bounded untrusted metadata references, and compares exact names without guessing when names are repeated.
- `byteAnalysis.ts`: offset-correct, bounded hex pages; contiguous entropy partitions; and bounded ASCII extraction. The interface reads the chosen file locally and never executes file contents.
- Case and comparison exports omit raw bytes and extracted text. Imported manifests are not signed, and this comparison is not a chain-of-custody mechanism.

The existing dashboard, ingestion, reconstruction, intelligence and report pages consume synthetic fixtures. A persistent warning identifies those views as demonstrations. The sample exports include a SIMULATED provenance marker. Rendering the sample report with browser print does not produce a certified report.

## Validation

Unit tests cover known SHA-256 vectors, positive and negative digest comparisons, invalid inputs, file size limits, signature detection, entropy and preview limits. CI installs the exact lockfile, type-checks and builds the application. Tests also cover case cancellation, resource caps, duplicate grouping, strict manifest parsing, comparison status, offset handling, printable string limits and additional magic bytes. Browser smoke testing uses synthetic fixtures. Tests do not claim forensic validity.

## Future work (not implemented)

- Worker-backed, streaming hashing and non-blocking analysis for larger images.
- Persistent case management and authenticated, tamper-evident audit log.
- Independently validated file-carving algorithms and format-specific parsers.
- Browser integration tests and documented reference fixtures.
- Further accessibility review and offline installability.
- Explicitly authorized acquisition adapters following validated forensic procedures.
