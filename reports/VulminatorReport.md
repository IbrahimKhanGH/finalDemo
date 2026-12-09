# Security Findings Report

## TL;DR
This report summarizes the security vulnerabilities identified in the project dependencies. Key findings include two critical vulnerabilities in the `form-data` package and high vulnerabilities in the `axios` package, both of which have been auto-upgraded to their latest versions. Other moderate and low vulnerabilities were also identified in various packages, necessitating further review and remediation.

## Risk Overview
The following vulnerabilities were detected in the project dependencies:

- **Critical Vulnerabilities**:
  - `form-data`: Uses an unsafe random function for choosing boundaries (Affected versions: 4.0.0 - 4.0.3).
  
- **High Vulnerabilities**:
  - `axios`: Vulnerable to possible SSRF (Server-Side Request Forgery) and credential leakage via absolute URLs (Affected versions: 1.0.0 - 1.11.0).

- **Moderate Vulnerabilities**:
  - `@babel/helpers` and `@babel/runtime`: Inefficient RegExp complexity in generated code (Affected versions: <7.26.10).
  - `esbuild`: Allows any website to send requests to the development server (Affected versions: <=0.24.2).
  - `js-yaml`: Prototype pollution in merge (Affected versions: <4.1.1).
  - `vite`: Similar issue as `esbuild` (Affected versions: 0.11.0 - 6.4.0).

- **Low Vulnerabilities**:
  - `@eslint/plugin-kit`: Vulnerable to Regular Expression Denial of Service attacks (Affected versions: <0.3.4).
  - `brace-expansion`: Regular Expression Denial of Service vulnerability (Affected versions: 1.0.0 - 1.1.11 || 2.0.0 - 2.0.1).
  - `eslint`: Vulnerability in versions 9.10.0 - 9.26.0.

## Recommended Remediations
1. **Immediate Actions**:
   - Ensure that the latest versions of `form-data` and `axios` are being used, as they have been auto-upgraded.
   
2. **Review and Upgrade**:
   - Upgrade the following packages to their latest versions to mitigate moderate and low vulnerabilities:
     - `@babel/helpers` and `@babel/runtime`: Upgrade to >=7.26.10.
     - `@eslint/plugin-kit`: Upgrade to >=0.3.4.
     - `brace-expansion`: Upgrade to >=2.0.2.
     - `esbuild`: Upgrade to >0.24.2.
     - `js-yaml`: Upgrade to >=4.1.1.
     - `vite`: Upgrade to >6.4.0.
     - `eslint`: Upgrade to >9.26.0.

3. **Monitor**:
   - Regularly check for updates and security advisories related to all dependencies.

## Finding Details
### Critical Vulnerabilities
- **form-data**
  - **Issue**: Uses unsafe random function in form-data for choosing boundary.
  - **Affected Versions**: 4.0.0 - 4.0.3
  - **Reference**: [GitHub Advisory](https://github.com/advisories/GHSA-fjxv-7rqg-78g4)

### High Vulnerabilities
- **axios**
  - **Issue**: Requests vulnerable to possible SSRF and credential leakage via absolute URL.
  - **Affected Versions**: 1.0.0 - 1.11.0
  - **Reference**: [GitHub Advisory](https://github.com/advisories/GHSA-jr5f-v2jv-69x6)

### Moderate Vulnerabilities
- **@babel/helpers**
  - **Issue**: Inefficient RegExp complexity in generated code.
  - **Affected Versions**: <7.26.10
  - **Reference**: [GitHub Advisory](https://github.com/advisories/GHSA-968p-4wvh-cqc8)

- **@babel/runtime**
  - **Issue**: Inefficient RegExp complexity in generated code.
  - **Affected Versions**: <7.26.10
  - **Reference**: [GitHub Advisory](https://github.com/advisories/GHSA-968p-4wvh-cqc8)

- **esbuild**
  - **Issue**: Enables any website to send requests to the development server.
  - **Affected Versions**: <=0.24.2
  - **Reference**: [GitHub Advisory](https://github.com/advisories/GHSA-67mh-4wv8-2f99)

- **js-yaml**
  - **Issue**: Prototype pollution in merge (<<).
  - **Affected Versions**: <4.1.1
  - **Reference**: [GitHub Advisory](https://github.com/advisories/GHSA-mh29-5h37-fv8m)

- **vite**
  - **Issue**: Allows websites to send requests to the development server.
  - **Affected Versions**: 0.11.0 - 6.4.0
  - **Reference**: [GitHub Advisory](https://github.com/advisories/GHSA-vg6x-rcgg-rjx6)

### Low Vulnerabilities
- **@eslint/plugin-kit**
  - **Issue**: Vulnerable to Regular Expression Denial of Service attacks.
  - **Affected Versions**: <0.3.4
  - **Reference**: [GitHub Advisory](https://github.com/advisories/GHSA-xffm-g5w8-qvg7)

- **brace-expansion**
  - **Issue**: Regular Expression Denial of Service vulnerability.
  - **Affected Versions**: 1.0.0 - 1.1.11 || 2.0.0 - 2.0.1
  - **Reference**: [GitHub Advisory](https://github.com/advisories/GHSA-v6h2-p8h4-qcjw)

- **eslint**
  - **Issue**: Vulnerability in specified versions.
  - **Affected Versions**: 9.10.0 - 9.26.0

### Additional Notes
- **INFO**: Semgrep completed with no findings for the selected preset.
- **INFO**: Auto-installed latest versions of `axios` and `form-data` via npm install.