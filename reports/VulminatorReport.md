# Vulminator Security Report (fallback)

OpenAI API key missing or summarization failed. Here is a direct listing of findings:

- **INFO** | Semgrep: Semgrep completed with no findings for the selected preset.
- **MODERATE** | @babel/helpers (moderate) (frontend/package-lock.json): Babel has inefficient RegExp complexity in generated code with .replace when transpiling named capturing groups — Affected versions: <7.26.10 — https://github.com/advisories/GHSA-968p-4wvh-cqc8
- **MODERATE** | @babel/runtime (moderate) (frontend/package-lock.json): Babel has inefficient RegExp complexity in generated code with .replace when transpiling named capturing groups — Affected versions: <7.26.10 — https://github.com/advisories/GHSA-968p-4wvh-cqc8
- **LOW** | @eslint/plugin-kit (low) (frontend/package-lock.json): @eslint/plugin-kit is vulnerable to Regular Expression Denial of Service attacks through ConfigCommentParser — Affected versions: <0.3.4 — https://github.com/advisories/GHSA-xffm-g5w8-qvg7
- **HIGH** | axios (high) (frontend/package-lock.json): axios Requests Vulnerable To Possible SSRF and Credential Leakage via Absolute URL — Affected versions: 1.0.0 - 1.11.0 — https://github.com/advisories/GHSA-jr5f-v2jv-69x6
- **LOW** | brace-expansion (low) (frontend/package-lock.json): brace-expansion Regular Expression Denial of Service vulnerability — Affected versions: 1.0.0 - 1.1.11 || 2.0.0 - 2.0.1 — https://github.com/advisories/GHSA-v6h2-p8h4-qcjw
- **MODERATE** | esbuild (moderate) (frontend/package-lock.json): esbuild enables any website to send any requests to the development server and read the response — Affected versions: <=0.24.2 — https://github.com/advisories/GHSA-67mh-4wv8-2f99
- **LOW** | eslint (low) (frontend/package-lock.json): eslint vulnerability — Affected versions: 9.10.0 - 9.26.0
- **CRITICAL** | form-data (critical) (frontend/package-lock.json): form-data uses unsafe random function in form-data for choosing boundary — Affected versions: 4.0.0 - 4.0.3 — https://github.com/advisories/GHSA-fjxv-7rqg-78g4
- **MODERATE** | js-yaml (moderate) (frontend/package-lock.json): js-yaml has prototype pollution in merge (<<) — Affected versions: <4.1.1 — https://github.com/advisories/GHSA-mh29-5h37-fv8m
- **MODERATE** | vite (moderate) (frontend/package-lock.json): Websites were able to send any requests to the development server and read the response in vite — Affected versions: 0.11.0 - 6.4.0 — https://github.com/advisories/GHSA-vg6x-rcgg-rjx6
- **HIGH** | axios (high) (backend/package-lock.json): axios Requests Vulnerable To Possible SSRF and Credential Leakage via Absolute URL — Affected versions: 1.0.0 - 1.11.0 — https://github.com/advisories/GHSA-jr5f-v2jv-69x6
- **LOW** | brace-expansion (low) (backend/package-lock.json): brace-expansion Regular Expression Denial of Service vulnerability — Affected versions: 1.0.0 - 1.1.11 — https://github.com/advisories/GHSA-v6h2-p8h4-qcjw
- **CRITICAL** | form-data (critical) (backend/package-lock.json): form-data uses unsafe random function in form-data for choosing boundary — Affected versions: 4.0.0 - 4.0.3 — https://github.com/advisories/GHSA-fjxv-7rqg-78g4
- **INFO** | Upgraded axios (frontend/package-lock.json): Auto-installed latest version via npm install.
- **INFO** | Upgraded form-data (frontend/package-lock.json): Auto-installed latest version via npm install.
- **INFO** | Upgraded axios (backend/package-lock.json): Auto-installed latest version via npm install.
- **INFO** | Upgraded form-data (backend/package-lock.json): Auto-installed latest version via npm install.