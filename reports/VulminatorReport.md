# Security Vulnerability Report

## TL;DR
This report identifies several vulnerabilities in the project dependencies, including critical issues in `form-data` and high-risk vulnerabilities in `axios` and `glob`. Immediate remediation is recommended for critical and high vulnerabilities, while moderate and low vulnerabilities should be addressed in the next development cycle. Some dependencies have been auto-upgraded to their latest versions.

## Risk Overview
The following vulnerabilities were identified in the project dependencies:

- **Critical Vulnerabilities**:
  - `form-data`: Uses an unsafe random function for choosing boundaries (Affected versions: 4.0.0 - 4.0.3) [More Info](https://github.com/advisories/GHSA-fjxv-7rqg-78g4)

- **High Vulnerabilities**:
  - `axios`: Vulnerable to possible SSRF and credential leakage via absolute URL (Affected versions: 1.0.0 - 1.11.0) [More Info](https://github.com/advisories/GHSA-jr5f-v2jv-69x6)
  - `glob`: Command injection via `-c/--cmd` executes matches with `shell:true` (Affected versions: 10.2.0 - 10.4.5) [More Info](https://github.com/advisories/GHSA-5j98-mcp5-4vw2)

- **Moderate Vulnerabilities**:
  - `@babel/helpers` and `@babel/runtime`: Inefficient RegExp complexity in generated code (Affected versions: <7.26.10) [More Info](https://github.com/advisories/GHSA-968p-4wvh-cqc8)
  - `esbuild`: Allows any website to send requests to the development server (Affected versions: <=0.24.2) [More Info](https://github.com/advisories/GHSA-67mh-4wv8-2f99)
  - `js-yaml`: Prototype pollution in merge (<<) (Affected versions: 4.0.0 - 4.1.0) [More Info](https://github.com/advisories/GHSA-mh29-5h37-fv8m)
  - `vite`: Similar issue as esbuild (Affected versions: 0.11.0 - 6.4.0) [More Info](https://github.com/advisories/GHSA-vg6x-rcgg-rjx6)

- **Low Vulnerabilities**:
  - `@eslint/plugin-kit`: Vulnerable to Regular Expression Denial of Service attacks (Affected versions: <0.3.4) [More Info](https://github.com/advisories/GHSA-xffm-g5w8-qvg7)
  - `brace-expansion`: Regular Expression Denial of Service vulnerability (Affected versions: 1.0.0 - 1.1.11 || 2.0.0 - 2.0.1) [More Info](https://github.com/advisories/GHSA-v6h2-p8h4-qcjw)
  - `eslint`: Vulnerability in versions 9.10.0 - 9.26.0

## Recommended Remediations
1. **Immediate Actions**:
   - Upgrade `form-data` to a version greater than 4.0.3 to mitigate the critical vulnerability.
   - Upgrade `axios` to a version greater than 1.11.0 to address the high-risk SSRF and credential leakage vulnerability.
   - Upgrade `glob` to a version greater than 10.4.5 to resolve the command injection vulnerability.

2. **Next Development Cycle**:
   - Address moderate vulnerabilities by upgrading `@babel/helpers`, `@babel/runtime`, `esbuild`, `js-yaml`, and `vite` to their latest versions.
   - Review and upgrade low-risk dependencies like `@eslint/plugin-kit`, `brace-expansion`, and `eslint` as necessary.

3. **File Path Refactoring**:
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
  - `glob`: Command injection via `-c/--cmd` executes matches with `shell:true`.  
    - Affected versions: 10.2.0 - 10.4.5  
    - [Advisory Link](https://github.com/advisories/GHSA-5j98-mcp5-4vw2)

- **Moderate**:
  - `@babel/helpers`: Inefficient RegExp complexity in generated code.  
    - Affected versions: <7.26.10  
    - [Advisory Link](https://github.com/advisories/GHSA-968p-4wvh-cqc8)
  - `@babel/runtime`: Same as above.  
    - Affected versions: <7.26.10  
    - [Advisory Link](https://github.com/advisories/GHSA-968p-4wvh-cqc8)
  - `esbuild`: Enables any website to send requests to the development server.  
    - Affected versions: <=0.24.2  
    - [Advisory Link](https://github.com/advisories/GHSA-67mh-4wv8-2f99)
  - `js-yaml`: Prototype pollution in merge (<<).  
    - Affected versions: 4.0.0 - 4.1.0  
    - [Advisory Link](https://github.com/advisories/GHSA-mh29-5h37-fv8m)
  - `vite`: Same as above.  
    - Affected versions: 0.11.0 - 6.4.0  
    - [Advisory Link](https://github.com/advisories/GHSA-vg6x-rcgg-rjx6)

- **Low**:
  - `@eslint/plugin-kit`: Vulnerable to Regular Expression Denial of Service attacks.  
    - Affected versions: <0.3.4  
    - [Advisory Link](https://github.com/advisories/GHSA-xffm-g5w8-qvg7)
  - `brace-expansion`: Regular Expression Denial of Service vulnerability.  
    - Affected versions: 1.0.0 - 1.1.11 || 2.0.0 - 2.0.1  
    - [Advisory Link](https://github.com/advisories/GHSA-v6h2-p8h4-qcjw)
  - `eslint`: Vulnerability in versions 9.10.0 - 9.26.0.