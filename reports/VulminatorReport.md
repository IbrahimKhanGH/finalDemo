# Security Findings Report

## TL;DR
This report outlines several vulnerabilities identified in the project dependencies, including critical vulnerabilities in `form-data` and high vulnerabilities in `axios` and `glob`. Immediate remediation actions have been taken to upgrade affected packages, but further review and refactoring of package-lock files are recommended.

## Risk Overview
The following vulnerabilities have been identified in the project dependencies:

- **Critical Vulnerabilities**:
  - `form-data`: Uses an unsafe random function for choosing boundaries (Affected versions: 4.0.0 - 4.0.3).
  
- **High Vulnerabilities**:
  - `axios`: Vulnerable to possible SSRF and credential leakage via absolute URL (Affected versions: 1.0.0 - 1.11.0).
  - `glob`: Command injection via `-c/--cmd` executes matches with `shell:true` (Affected versions: 10.2.0 - 10.4.5).

- **Moderate Vulnerabilities**:
  - `@babel/helpers` and `@babel/runtime`: Inefficient RegExp complexity in generated code (Affected versions: <7.26.10).
  - `esbuild`: Allows any website to send requests to the development server (Affected versions: <=0.24.2).
  - `js-yaml`: Prototype pollution in merge (<<) (Affected versions: 4.0.0 - 4.1.0).
  - `vite`: Allows websites to send requests to the development server (Affected versions: 0.11.0 - 6.4.0).

- **Low Vulnerabilities**:
  - `@eslint/plugin-kit`: Vulnerable to Regular Expression Denial of Service attacks (Affected versions: <0.3.4).
  - `brace-expansion`: Regular Expression Denial of Service vulnerability (Affected versions: 1.0.0 - 1.1.11 || 2.0.0 - 2.0.1).
  - `eslint`: Vulnerability in versions 9.10.0 - 9.26.0.

## Recommended Remediations
1. **Immediate Actions**:
   - Ensure that the latest versions of `form-data`, `axios`, and `glob` are being used to mitigate critical and high vulnerabilities.
   - Review and refactor the `package-lock.json` files in both the frontend and backend directories to address unsupported file types.

2. **Long-term Actions**:
   - Regularly monitor dependencies for vulnerabilities using tools like Semgrep or npm audit.
   - Implement a dependency management strategy that includes regular updates and vulnerability assessments.

3. **Code Review**:
   - Conduct a thorough code review of areas where the affected packages are utilized, especially focusing on input validation and sanitization to prevent potential exploitation.

## Finding Details
### Critical Vulnerabilities
- **form-data**
  - **Issue**: Uses unsafe random function for choosing boundary.
  - **Affected Versions**: 4.0.0 - 4.0.3
  - **Reference**: [GHSA-fjxv-7rqg-78g4](https://github.com/advisories/GHSA-fjxv-7rqg-78g4)

### High Vulnerabilities
- **axios**
  - **Issue**: Requests vulnerable to possible SSRF and credential leakage via absolute URL.
  - **Affected Versions**: 1.0.0 - 1.11.0
  - **Reference**: [GHSA-jr5f-v2jv-69x6](https://github.com/advisories/GHSA-jr5f-v2jv-69x6)

- **glob**
  - **Issue**: Command injection via `-c/--cmd` executes matches with `shell:true`.
  - **Affected Versions**: 10.2.0 - 10.4.5
  - **Reference**: [GHSA-5j98-mcp5-4vw2](https://github.com/advisories/GHSA-5j98-mcp5-4vw2)

### Moderate Vulnerabilities
- **@babel/helpers**
  - **Issue**: Inefficient RegExp complexity in generated code.
  - **Affected Versions**: <7.26.10
  - **Reference**: [GHSA-968p-4wvh-cqc8](https://github.com/advisories/GHSA-968p-4wvh-cqc8)

- **@babel/runtime**
  - **Issue**: Inefficient RegExp complexity in generated code.
  - **Affected Versions**: <7.26.10
  - **Reference**: [GHSA-968p-4wvh-cqc8](https://github.com/advisories/GHSA-968p-4wvh-cqc8)

- **esbuild**
  - **Issue**: Enables any website to send requests to the development server.
  - **Affected Versions**: <=0.24.2
  - **Reference**: [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99)

- **js-yaml**
  - **Issue**: Prototype pollution in merge (<<).
  - **Affected Versions**: 4.0.0 - 4.1.0
  - **Reference**: [GHSA-mh29-5h37-fv8m](https://github.com/advisories/GHSA-mh29-5h37-fv8m)

- **vite**
  - **Issue**: Allows websites to send requests to the development server.
  - **Affected Versions**: 0.11.0 - 6.4.0
  - **Reference**: [GHSA-vg6x-rcgg-rjx6](https://github.com/advisories/GHSA-vg6x-rcgg-rjx6)

### Low Vulnerabilities
- **@eslint/plugin-kit**
  - **Issue**: Vulnerable to Regular Expression Denial of Service attacks.
  - **Affected Versions**: <0.3.4
  - **Reference**: [GHSA-xffm-g5w8-qvg7](https://github.com/advisories/GHSA-xffm-g5w8-qvg7)

- **brace-expansion**
  - **Issue**: Regular Expression Denial of Service vulnerability.
  - **Affected Versions**: 1.0.0 - 1.1.11 || 2.0.0 - 2.0.1
  - **Reference**: [GHSA-v6h2-p8h4-qcjw](https://github.com/advisories/GHSA-v6h2-p8h4-qcjw)

- **eslint**
  - **Issue**: Vulnerability in specified versions.
  - **Affected Versions**: 9.10.0 - 9.26.0

### Additional Information
- **Upgrade Actions**: The following packages have been auto-installed to their latest versions:
  - `axios`
  - `form-data`
  - `glob`

- **Warnings**: 
  - Refactor `frontend/package-lock.json`: Unsupported file type.
  - Refactor `backend/package-lock.json`: Unsupported file type.