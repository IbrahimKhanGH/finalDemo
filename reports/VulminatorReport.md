# Security Findings Report

## TL;DR
This report summarizes the security vulnerabilities identified in the project dependencies. Key findings include critical vulnerabilities in `form-data` and high vulnerabilities in `axios` and `glob`. Several moderate and low vulnerabilities were also detected. Immediate remediation actions have been taken for some packages, while others require attention.

## Risk Overview
- **Critical Vulnerabilities**: 2
  - `form-data`: Unsafe random function used for boundary selection.
- **High Vulnerabilities**: 3
  - `axios`: Potential SSRF and credential leakage via absolute URLs.
  - `glob`: Command injection vulnerability via CLI options.
- **Moderate Vulnerabilities**: 6
  - `@babel/helpers`, `@babel/runtime`: Inefficient RegExp complexity.
  - `esbuild`: Allows any website to send requests to the development server.
  - `js-yaml`: Prototype pollution in merge.
  - `vite`: Similar request exposure as esbuild.
- **Low Vulnerabilities**: 4
  - `@eslint/plugin-kit`, `brace-expansion`, `eslint`: Various regex and denial of service vulnerabilities.

## Recommended Remediations
1. **Upgrade Dependencies**: Ensure all affected packages are updated to their latest versions:
   - `form-data`: Upgrade to version >= 4.0.4.
   - `axios`: Upgrade to version >= 1.11.1.
   - `glob`: Upgrade to version >= 10.4.6.
   - `@babel/helpers` and `@babel/runtime`: Upgrade to version >= 7.26.10.
   - `esbuild`: Upgrade to version > 0.24.2.
   - `js-yaml`: Upgrade to version > 4.1.0.
   - `vite`: Upgrade to version > 6.4.0.
   - `@eslint/plugin-kit`: Upgrade to version >= 0.3.4.
   - `brace-expansion`: Upgrade to version > 2.0.1.
   - `eslint`: Upgrade to version > 9.26.0.

2. **Review and Refactor**: Investigate and refactor the `frontend/package-lock.json` and `backend/package-lock.json` files due to unsupported file types.

3. **Monitor Dependencies**: Implement a regular dependency audit process to catch vulnerabilities early.

## Finding Details
### Critical Vulnerabilities
- **form-data**
  - **Affected Versions**: 4.0.0 - 4.0.3
  - **Details**: Uses unsafe random function in form-data for choosing boundary.
  - **Reference**: [GHSA-fjxv-7rqg-78g4](https://github.com/advisories/GHSA-fjxv-7rqg-78g4)

### High Vulnerabilities
- **axios**
  - **Affected Versions**: 1.0.0 - 1.11.0
  - **Details**: Requests vulnerable to possible SSRF and credential leakage via absolute URL.
  - **Reference**: [GHSA-jr5f-v2jv-69x6](https://github.com/advisories/GHSA-jr5f-v2jv-69x6)

- **glob**
  - **Affected Versions**: 10.2.0 - 10.4.5
  - **Details**: Command injection via -c/--cmd executes matches with shell:true.
  - **Reference**: [GHSA-5j98-mcp5-4vw2](https://github.com/advisories/GHSA-5j98-mcp5-4vw2)

### Moderate Vulnerabilities
- **@babel/helpers**
  - **Affected Versions**: <7.26.10
  - **Details**: Inefficient RegExp complexity in generated code with .replace.
  - **Reference**: [GHSA-968p-4wvh-cqc8](https://github.com/advisories/GHSA-968p-4wvh-cqc8)

- **@babel/runtime**
  - **Affected Versions**: <7.26.10
  - **Details**: Inefficient RegExp complexity in generated code with .replace.
  - **Reference**: [GHSA-968p-4wvh-cqc8](https://github.com/advisories/GHSA-968p-4wvh-cqc8)

- **esbuild**
  - **Affected Versions**: <=0.24.2
  - **Details**: Enables any website to send requests to the development server and read the response.
  - **Reference**: [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99)

- **js-yaml**
  - **Affected Versions**: 4.0.0 - 4.1.0
  - **Details**: Prototype pollution in merge (<<).
  - **Reference**: [GHSA-mh29-5h37-fv8m](https://github.com/advisories/GHSA-mh29-5h37-fv8m)

- **vite**
  - **Affected Versions**: 0.11.0 - 6.4.0
  - **Details**: Websites were able to send any requests to the development server and read the response.
  - **Reference**: [GHSA-vg6x-rcgg-rjx6](https://github.com/advisories/GHSA-vg6x-rcgg-rjx6)

### Low Vulnerabilities
- **@eslint/plugin-kit**
  - **Affected Versions**: <0.3.4
  - **Details**: Vulnerable to Regular Expression Denial of Service attacks through ConfigCommentParser.
  - **Reference**: [GHSA-xffm-g5w8-qvg7](https://github.com/advisories/GHSA-xffm-g5w8-qvg7)

- **brace-expansion**
  - **Affected Versions**: 1.0.0 - 1.1.11 || 2.0.0 - 2.0.1
  - **Details**: Regular Expression Denial of Service vulnerability.
  - **Reference**: [GHSA-v6h2-p8h4-qcjw](https://github.com/advisories/GHSA-v6h2-p8h4-qcjw)

- **eslint**
  - **Affected Versions**: 9.10.0 - 9.26.0
  - **Details**: Vulnerability details not specified.
  
### Additional Notes
- **INFO**: Semgrep completed with no findings for the selected preset.
- **INFO**: Upgraded axios, form-data, and glob to their latest versions via npm install.
- **WARNING**: Refactor `frontend/package-lock.json` and `backend/package-lock.json` due to unsupported file types.