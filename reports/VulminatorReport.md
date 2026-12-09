# Security Vulnerability Report

## TL;DR
This report identifies several vulnerabilities in the project dependencies, including critical issues with `form-data` and high-risk vulnerabilities in `axios`. Immediate action is recommended to upgrade affected packages to mitigate risks associated with Regular Expression Denial of Service (ReDoS) and potential Server-Side Request Forgery (SSRF) attacks.

## Risk Overview
The following vulnerabilities have been identified in the project dependencies:

- **Critical Vulnerabilities**:
  - `form-data`: Uses an unsafe random function for choosing boundaries (Affected versions: 4.0.0 - 4.0.3).
  
- **High Vulnerabilities**:
  - `axios`: Vulnerable to possible SSRF and credential leakage via absolute URLs (Affected versions: 1.0.0 - 1.11.0).

- **Moderate Vulnerabilities**:
  - `@babel/helpers` and `@babel/runtime`: Inefficient RegExp complexity in generated code (Affected versions: <7.26.10).
  - `esbuild`: Allows any website to send requests to the development server (Affected versions: <=0.24.2).
  - `js-yaml`: Prototype pollution in merge (Affected versions: <4.1.1).
  - `vite`: Similar to esbuild, allows requests to the development server (Affected versions: 0.11.0 - 6.4.0).

- **Low Vulnerabilities**:
  - `@eslint/plugin-kit`: Vulnerable to ReDoS attacks (Affected versions: <0.3.4).
  - `brace-expansion`: ReDoS vulnerability (Affected versions: 1.0.0 - 1.1.11 || 2.0.0 - 2.0.1).
  - `eslint`: Vulnerability in versions 9.10.0 - 9.26.0.

## Recommended Remediations
1. **Upgrade Critical Dependencies**:
   - Upgrade `form-data` to a version greater than 4.0.3.
   - Upgrade `axios` to a version greater than 1.11.0.

2. **Address Moderate Vulnerabilities**:
   - Upgrade `@babel/helpers` and `@babel/runtime` to versions >=7.26.10.
   - Upgrade `esbuild` to a version greater than 0.24.2.
   - Upgrade `js-yaml` to version >=4.1.1.
   - Upgrade `vite` to a version greater than 6.4.0.

3. **Mitigate Low Vulnerabilities**:
   - Upgrade `@eslint/plugin-kit` to version >=0.3.4.
   - Upgrade `brace-expansion` to a version greater than 2.0.1.
   - Upgrade `eslint` to a version outside the range of 9.10.0 - 9.26.0.

4. **Refactor Unsupported File Types**:
   - Review and refactor `frontend/package-lock.json` and `backend/package-lock.json` due to unsupported file types.

## Finding Details
- **Critical**:
  - **form-data**: Uses unsafe random function in form-data for choosing boundary.
    - Affected versions: 4.0.0 - 4.0.3
    - [Advisory Link](https://github.com/advisories/GHSA-fjxv-7rqg-78g4)

- **High**:
  - **axios**: Requests vulnerable to possible SSRF and credential leakage via absolute URL.
    - Affected versions: 1.0.0 - 1.11.0
    - [Advisory Link](https://github.com/advisories/GHSA-jr5f-v2jv-69x6)

- **Moderate**:
  - **@babel/helpers**: Inefficient RegExp complexity in generated code.
    - Affected versions: <7.26.10
    - [Advisory Link](https://github.com/advisories/GHSA-968p-4wvh-cqc8)
  
  - **@babel/runtime**: Inefficient RegExp complexity in generated code.
    - Affected versions: <7.26.10
    - [Advisory Link](https://github.com/advisories/GHSA-968p-4wvh-cqc8)

  - **esbuild**: Enables any website to send requests to the development server.
    - Affected versions: <=0.24.2
    - [Advisory Link](https://github.com/advisories/GHSA-67mh-4wv8-2f99)

  - **js-yaml**: Prototype pollution in merge.
    - Affected versions: <4.1.1
    - [Advisory Link](https://github.com/advisories/GHSA-mh29-5h37-fv8m)

  - **vite**: Allows requests to the development server.
    - Affected versions: 0.11.0 - 6.4.0
    - [Advisory Link](https://github.com/advisories/GHSA-vg6x-rcgg-rjx6)

- **Low**:
  - **@eslint/plugin-kit**: Vulnerable to ReDoS attacks.
    - Affected versions: <0.3.4
    - [Advisory Link](https://github.com/advisories/GHSA-xffm-g5w8-qvg7)

  - **brace-expansion**: ReDoS vulnerability.
    - Affected versions: 1.0.0 - 1.1.11 || 2.0.0 - 2.0.1
    - [Advisory Link](https://github.com/advisories/GHSA-v6h2-p8h4-qcjw)

  - **eslint**: Vulnerability in versions 9.10.0 - 9.26.0.

**Note**: The findings indicate that `axios` and `form-data` have already been auto-upgraded to their latest versions. Further action is required for the remaining vulnerabilities.