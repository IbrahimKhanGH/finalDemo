# Security Findings Report

## TL;DR
This report outlines several security vulnerabilities identified in various dependencies of the project. Notably, critical vulnerabilities were found in the `form-data` package, and high vulnerabilities were identified in the `axios` package. Immediate remediation is recommended for these issues, along with addressing moderate and low vulnerabilities in other packages.

## Risk Overview
The findings indicate a mix of vulnerabilities across different severity levels:
- **Critical**: 1 finding in `form-data` (unsafe random function).
- **High**: 2 findings in `axios` (possible SSRF and credential leakage).
- **Moderate**: 5 findings across packages like `@babel/helpers`, `@babel/runtime`, `esbuild`, `js-yaml`, and `vite`.
- **Low**: 4 findings in `@eslint/plugin-kit`, `brace-expansion`, and `eslint`.

The presence of critical and high vulnerabilities poses a significant risk to the application, potentially leading to severe security breaches.

## Recommended Remediations
1. **Upgrade Critical Dependencies**:
   - Upgrade `form-data` to a version greater than 4.0.3 to mitigate the critical vulnerability.
   - Upgrade `axios` to a version greater than 1.11.0 to address the high vulnerabilities.

2. **Address Moderate Vulnerabilities**:
   - Upgrade `@babel/helpers` and `@babel/runtime` to versions greater than 7.26.10.
   - Upgrade `esbuild` to a version greater than 0.24.2.
   - Upgrade `js-yaml` to a version greater than 4.1.1.
   - Upgrade `vite` to a version greater than 6.4.0.

3. **Mitigate Low Vulnerabilities**:
   - Upgrade `@eslint/plugin-kit` to a version greater than 0.3.4.
   - Upgrade `brace-expansion` to a version greater than 2.0.1.
   - Upgrade `eslint` to a version greater than 9.26.0.

4. **Review Unsupported File Types**:
   - Investigate and refactor `frontend/package-lock.json` and `backend/package-lock.json` as they are flagged as unsupported file types.

## Finding Details
### Critical Vulnerabilities
- **form-data**: 
  - **Severity**: Critical
  - **Description**: Uses unsafe random function in form-data for choosing boundary.
  - **Affected Versions**: 4.0.0 - 4.0.3
  - **Reference**: [GHSA-fjxv-7rqg-78g4](https://github.com/advisories/GHSA-fjxv-7rqg-78g4)

### High Vulnerabilities
- **axios**: 
  - **Severity**: High
  - **Description**: Requests vulnerable to possible SSRF and credential leakage via absolute URL.
  - **Affected Versions**: 1.0.0 - 1.11.0
  - **Reference**: [GHSA-jr5f-v2jv-69x6](https://github.com/advisories/GHSA-jr5f-v2jv-69x6)

### Moderate Vulnerabilities
- **@babel/helpers**: 
  - **Severity**: Moderate
  - **Description**: Inefficient RegExp complexity in generated code with .replace when transpiling named capturing groups.
  - **Affected Versions**: <7.26.10
  - **Reference**: [GHSA-968p-4wvh-cqc8](https://github.com/advisories/GHSA-968p-4wvh-cqc8)

- **@babel/runtime**: 
  - **Severity**: Moderate
  - **Description**: Same as above.
  - **Affected Versions**: <7.26.10
  - **Reference**: [GHSA-968p-4wvh-cqc8](https://github.com/advisories/GHSA-968p-4wvh-cqc8)

- **esbuild**: 
  - **Severity**: Moderate
  - **Description**: Enables any website to send any requests to the development server and read the response.
  - **Affected Versions**: <=0.24.2
  - **Reference**: [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99)

- **js-yaml**: 
  - **Severity**: Moderate
  - **Description**: Has prototype pollution in merge (<<).
  - **Affected Versions**: <4.1.1
  - **Reference**: [GHSA-mh29-5h37-fv8m](https://github.com/advisories/GHSA-mh29-5h37-fv8m)

- **vite**: 
  - **Severity**: Moderate
  - **Description**: Websites can send any requests to the development server and read the response.
  - **Affected Versions**: 0.11.0 - 6.4.0
  - **Reference**: [GHSA-vg6x-rcgg-rjx6](https://github.com/advisories/GHSA-vg6x-rcgg-rjx6)

### Low Vulnerabilities
- **@eslint/plugin-kit**: 
  - **Severity**: Low
  - **Description**: Vulnerable to Regular Expression Denial of Service attacks through ConfigCommentParser.
  - **Affected Versions**: <0.3.4
  - **Reference**: [GHSA-xffm-g5w8-qvg7](https://github.com/advisories/GHSA-xffm-g5w8-qvg7)

- **brace-expansion**: 
  - **Severity**: Low
  - **Description**: Regular Expression Denial of Service vulnerability.
  - **Affected Versions**: 1.0.0 - 1.1.11 || 2.0.0 - 2.0.1
  - **Reference**: [GHSA-v6h2-p8h4-qcjw](https://github.com/advisories/GHSA-v6h2-p8h4-qcjw)

- **eslint**: 
  - **Severity**: Low
  - **Description**: Vulnerability in eslint.
  - **Affected Versions**: 9.10.0 - 9.26.0

### Additional Information
- **INFO**: Semgrep completed with no findings for the selected preset.
- **INFO**: Upgraded axios and form-data: Auto-installed latest version via npm install.
- **WARNING**: Refactor `frontend/package-lock.json` and `backend/package-lock.json`: Unsupported file type.