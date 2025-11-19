# Security Vulnerability Report

## TL;DR
This report identifies several vulnerabilities in various dependencies, including critical issues in `form-data` and high-risk vulnerabilities in `axios` and `glob`. Immediate remediation is recommended for the critical and high-risk findings. The report also notes successful upgrades for some packages, but additional actions are required for others.

## Risk Overview
- **Critical Vulnerabilities**: 
  - `form-data`: Uses an unsafe random function for boundary selection (Affected versions: 4.0.0 - 4.0.3).
  
- **High Vulnerabilities**: 
  - `axios`: Vulnerable to SSRF and credential leakage via absolute URLs (Affected versions: 1.0.0 - 1.11.0).
  - `glob`: Command injection via command line options (Affected versions: 10.2.0 - 10.4.5).

- **Moderate Vulnerabilities**: 
  - Multiple packages including `@babel/helpers`, `@babel/runtime`, `esbuild`, `js-yaml`, and `vite` have moderate vulnerabilities that should be addressed.

- **Low Vulnerabilities**: 
  - Packages like `@eslint/plugin-kit` and `brace-expansion` are susceptible to Regular Expression Denial of Service (ReDoS) attacks.

## Recommended Remediations
1. **Critical**:
   - Upgrade `form-data` to a version greater than 4.0.3.
   
2. **High**:
   - Upgrade `axios` to a version greater than 1.11.0.
   - Upgrade `glob` to a version greater than 10.4.5.
   
3. **Moderate**:
   - Upgrade `@babel/helpers` and `@babel/runtime` to versions greater than 7.26.10.
   - Upgrade `esbuild` to a version greater than 0.24.2.
   - Upgrade `js-yaml` to a version greater than 4.1.0.
   - Upgrade `vite` to a version greater than 6.4.0.
   
4. **Low**:
   - Upgrade `@eslint/plugin-kit` to a version greater than 0.3.4.
   - Upgrade `brace-expansion` to a version greater than 2.0.1.
   - Upgrade `eslint` to a version greater than 9.26.0.

5. **File Refactoring**:
   - Review and refactor `frontend/package-lock.json` and `backend/package-lock.json` due to unsupported file types.

## Finding Details
- **Critical**:
  - `form-data`: Uses unsafe random function in form-data for choosing boundary. 
    - Affected versions: 4.0.0 - 4.0.3
    - [Advisory Link](https://github.com/advisories/GHSA-fjxv-7rqg-78g4)

- **High**:
  - `axios`: Requests vulnerable to possible SSRF and credential leakage via absolute URL.
    - Affected versions: 1.0.0 - 1.11.0
    - [Advisory Link](https://github.com/advisories/GHSA-jr5f-v2jv-69x6)
  - `glob`: Command injection via -c/--cmd executes matches with shell:true.
    - Affected versions: 10.2.0 - 10.4.5
    - [Advisory Link](https://github.com/advisories/GHSA-5j98-mcp5-4vw2)

- **Moderate**:
  - `@babel/helpers`: Inefficient RegExp complexity in generated code with .replace.
    - Affected versions: <7.26.10
    - [Advisory Link](https://github.com/advisories/GHSA-968p-4wvh-cqc8)
  - `@babel/runtime`: Inefficient RegExp complexity in generated code with .replace.
    - Affected versions: <7.26.10
    - [Advisory Link](https://github.com/advisories/GHSA-968p-4wvh-cqc8)
  - `esbuild`: Enables any website to send any requests to the development server and read the response.
    - Affected versions: <=0.24.2
    - [Advisory Link](https://github.com/advisories/GHSA-67mh-4wv8-2f99)
  - `js-yaml`: Prototype pollution in merge (<<).
    - Affected versions: 4.0.0 - 4.1.0
    - [Advisory Link](https://github.com/advisories/GHSA-mh29-5h37-fv8m)
  - `vite`: Websites able to send any requests to the development server and read the response.
    - Affected versions: 0.11.0 - 6.4.0
    - [Advisory Link](https://github.com/advisories/GHSA-vg6x-rcgg-rjx6)

- **Low**:
  - `@eslint/plugin-kit`: Vulnerable to Regular Expression Denial of Service attacks through ConfigCommentParser.
    - Affected versions: <0.3.4
    - [Advisory Link](https://github.com/advisories/GHSA-xffm-g5w8-qvg7)
  - `brace-expansion`: Regular Expression Denial of Service vulnerability.
    - Affected versions: 1.0.0 - 1.1.11 || 2.0.0 - 2.0.1
    - [Advisory Link](https://github.com/advisories/GHSA-v6h2-p8h4-qcjw)
  - `eslint`: Vulnerability.
    - Affected versions: 9.10.0 - 9.26.0

### Notes
- Semgrep completed with no findings for the selected preset.
- Multiple packages were auto-upgraded via npm install, including `axios`, `form-data`, and `glob`.
- Warnings were issued regarding unsupported file types in `package-lock.json` files.