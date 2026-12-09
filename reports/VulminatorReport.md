# Security Findings Report

## TL;DR
This report outlines several vulnerabilities identified in various packages used within the project. The most critical issues include vulnerabilities in `form-data` and `axios`, which pose risks of unsafe random function usage and potential SSRF and credential leakage, respectively. Immediate remediation actions have been taken for some packages, while others require further attention.

## Risk Overview
- **Critical Risks**: 
  - `form-data`: Uses an unsafe random function for boundary selection (Affected versions: 4.0.0 - 4.0.3).
  
- **High Risks**:
  - `axios`: Vulnerable to SSRF and credential leakage via absolute URLs (Affected versions: 1.0.0 - 1.11.0).
  - `glob`: Command injection vulnerability via CLI options (Affected versions: 10.2.0 - 10.4.5).

- **Moderate Risks**:
  - `@babel/helpers` and `@babel/runtime`: Inefficient RegExp complexity in generated code (Affected versions: <7.26.10).
  - `esbuild`: Allows any website to send requests to the development server (Affected versions: <=0.24.2).
  - `js-yaml`: Prototype pollution in merge (<<) (Affected versions: 4.0.0 - 4.1.0).
  - `vite`: Similar vulnerability as esbuild (Affected versions: 0.11.0 - 6.4.0).

- **Low Risks**:
  - `@eslint/plugin-kit`: Vulnerable to Regular Expression Denial of Service (Affected versions: <0.3.4).
  - `brace-expansion`: Regular Expression Denial of Service vulnerability (Affected versions: 1.0.0 - 1.1.11 || 2.0.0 - 2.0.1).
  - `eslint`: Vulnerability in versions 9.10.0 - 9.26.0.

## Recommended Remediations
1. **Immediate Actions**:
   - Upgrade `form-data` to a version above 4.0.3.
   - Upgrade `axios` to a version above 1.11.0.
   - Upgrade `glob` to a version above 10.4.5.

2. **Further Actions**:
   - Review and upgrade `@babel/helpers` and `@babel/runtime` to versions >=7.26.10.
   - Review and upgrade `esbuild` to a version >0.24.2.
   - Review and upgrade `js-yaml` to a version >4.1.0.
   - Review and upgrade `vite` to a version >6.4.0.
   - Review and upgrade `@eslint/plugin-kit` to a version >=0.3.4.
   - Review and upgrade `brace-expansion` to a version >2.0.1.
   - Review and upgrade `eslint` to a version >9.26.0.

3. **File Path Review**:
   - Refactor `frontend/package-lock.json` and `backend/package-lock.json` as they contain unsupported file types.

## Finding Details
- **Critical**:
  - `form-data`: Uses unsafe random function in form-data for choosing boundary.  
    - **Affected versions**: 4.0.0 - 4.0.3  
    - **Reference**: [GHSA-fjxv-7rqg-78g4](https://github.com/advisories/GHSA-fjxv-7rqg-78g4)

- **High**:
  - `axios`: Requests vulnerable to possible SSRF and credential leakage via absolute URL.  
    - **Affected versions**: 1.0.0 - 1.11.0  
    - **Reference**: [GHSA-jr5f-v2jv-69x6](https://github.com/advisories/GHSA-jr5f-v2jv-69x6)
  - `glob`: Command injection via -c/--cmd executes matches with shell:true.  
    - **Affected versions**: 10.2.0 - 10.4.5  
    - **Reference**: [GHSA-5j98-mcp5-4vw2](https://github.com/advisories/GHSA-5j98-mcp5-4vw2)

- **Moderate**:
  - `@babel/helpers`: Inefficient RegExp complexity in generated code with .replace.  
    - **Affected versions**: <7.26.10  
    - **Reference**: [GHSA-968p-4wvh-cqc8](https://github.com/advisories/GHSA-968p-4wvh-cqc8)
  - `@babel/runtime`: Same as above.
  - `esbuild`: Enables any website to send requests to the development server.  
    - **Affected versions**: <=0.24.2  
    - **Reference**: [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99)
  - `js-yaml`: Prototype pollution in merge (<<).  
    - **Affected versions**: 4.0.0 - 4.1.0  
    - **Reference**: [GHSA-mh29-5h37-fv8m](https://github.com/advisories/GHSA-mh29-5h37-fv8m)
  - `vite`: Same as esbuild.  
    - **Affected versions**: 0.11.0 - 6.4.0  
    - **Reference**: [GHSA-vg6x-rcgg-rjx6](https://github.com/advisories/GHSA-vg6x-rcgg-rjx6)

- **Low**:
  - `@eslint/plugin-kit`: Vulnerable to Regular Expression Denial of Service attacks.  
    - **Affected versions**: <0.3.4  
    - **Reference**: [GHSA-xffm-g5w8-qvg7](https://github.com/advisories/GHSA-xffm-g5w8-qvg7)
  - `brace-expansion`: Regular Expression Denial of Service vulnerability.  
    - **Affected versions**: 1.0.0 - 1.1.11 || 2.0.0 - 2.0.1  
    - **Reference**: [GHSA-v6h2-p8h4-qcjw](https://github.com/advisories/GHSA-v6h2-p8h4-qcjw)
  - `eslint`: Vulnerability in specified versions.  
    - **Affected versions**: 9.10.0 - 9.26.0  

This report should be used to prioritize remediation efforts and ensure the security of the application.