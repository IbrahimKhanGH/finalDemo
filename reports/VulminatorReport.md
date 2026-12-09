# Security Vulnerability Report

## TL;DR
This report identifies several vulnerabilities in various dependencies, with critical issues found in `form-data` and high-risk vulnerabilities in `axios` and `glob`. Immediate remediation is recommended for critical and high vulnerabilities, while moderate and low vulnerabilities should be addressed in due course. Upgrades have been auto-installed for some packages, but further action is required for others.

## Risk Overview
- **Critical Vulnerabilities**: 
  - `form-data`: Unsafe random function used for boundary selection.
  
- **High Vulnerabilities**: 
  - `axios`: Potential SSRF and credential leakage via absolute URLs.
  - `glob`: Command injection vulnerability through CLI options.

- **Moderate Vulnerabilities**: 
  - `@babel/helpers`, `@babel/runtime`: Inefficient RegExp complexity in generated code.
  - `esbuild`: Allows any website to send requests to the development server.
  - `js-yaml`: Prototype pollution in merge function.
  - `vite`: Similar request vulnerability as esbuild.

- **Low Vulnerabilities**: 
  - `@eslint/plugin-kit`, `brace-expansion`, `eslint`: Various regex denial of service vulnerabilities.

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
  - `@babel/runtime`: Same as above.
  - `esbuild`: Enables any website to send requests to the development server.
    - Affected versions: <=0.24.2 
    - [Advisory Link](https://github.com/advisories/GHSA-67mh-4wv8-2f99)
  - `js-yaml`: Prototype pollution in merge (<<).
    - Affected versions: 4.0.0 - 4.1.0 
    - [Advisory Link](https://github.com/advisories/GHSA-mh29-5h37-fv8m)
  - `vite`: Same as esbuild.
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

## Conclusion
It is crucial to address the identified vulnerabilities promptly to mitigate potential security risks. Regular updates and audits of dependencies are recommended to maintain a secure environment.