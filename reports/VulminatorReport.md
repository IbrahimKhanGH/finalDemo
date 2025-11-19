# Security Findings Report

## TL;DR
This report summarizes the security vulnerabilities identified in the project dependencies. Key issues include critical vulnerabilities in `form-data` and high vulnerabilities in `axios` and `glob`. Several moderate and low vulnerabilities were also detected. Immediate remediation actions have been taken for some packages, while others require further attention.

## Risk Overview
- **Critical Vulnerabilities**: 2
  - `form-data`: Unsafe random function for choosing boundary.
  
- **High Vulnerabilities**: 3
  - `axios`: Possible SSRF and credential leakage via absolute URL.
  - `glob`: Command injection via CLI options.
  
- **Moderate Vulnerabilities**: 6
  - `@babel/helpers` and `@babel/runtime`: Inefficient RegExp complexity.
  - `esbuild`: Allows any website to send requests to the development server.
  - `js-yaml`: Prototype pollution in merge.
  - `vite`: Similar issue as esbuild.
  
- **Low Vulnerabilities**: 5
  - `@eslint/plugin-kit`, `brace-expansion`, and `eslint`: Various regex denial of service vulnerabilities.

## Recommended Remediations
1. **Critical Vulnerabilities**:
   - Upgrade `form-data` to a version greater than 4.0.3.
   
2. **High Vulnerabilities**:
   - Upgrade `axios` to a version greater than 1.11.0.
   - Upgrade `glob` to a version greater than 10.4.5.

3. **Moderate Vulnerabilities**:
   - Upgrade `@babel/helpers` and `@babel/runtime` to versions >=7.26.10.
   - Upgrade `esbuild` to a version greater than 0.24.2.
   - Upgrade `js-yaml` to a version greater than 4.1.0.
   - Upgrade `vite` to a version greater than 6.4.0.

4. **Low Vulnerabilities**:
   - Upgrade `@eslint/plugin-kit` to a version >=0.3.4.
   - Upgrade `brace-expansion` to a version greater than 2.0.1.
   - Upgrade `eslint` to a version greater than 9.26.0.

## Finding Details
### Critical Vulnerabilities
- **form-data**
  - **Severity**: Critical
  - **Affected Versions**: 4.0.0 - 4.0.3
  - **Details**: Uses unsafe random function in form-data for choosing boundary.
  - **Reference**: [GHSA-fjxv-7rqg-78g4](https://github.com/advisories/GHSA-fjxv-7rqg-78g4)

### High Vulnerabilities
- **axios**
  - **Severity**: High
  - **Affected Versions**: 1.0.0 - 1.11.0
  - **Details**: Requests vulnerable to possible SSRF and credential leakage via absolute URL.
  - **Reference**: [GHSA-jr5f-v2jv-69x6](https://github.com/advisories/GHSA-jr5f-v2jv-69x6)

- **glob**
  - **Severity**: High
  - **Affected Versions**: 10.2.0 - 10.4.5
  - **Details**: Command injection via -c/--cmd executes matches with shell:true.
  - **Reference**: [GHSA-5j98-mcp5-4vw2](https://github.com/advisories/GHSA-5j98-mcp5-4vw2)

### Moderate Vulnerabilities
- **@babel/helpers**
  - **Severity**: Moderate
  - **Affected Versions**: <7.26.10
  - **Details**: Inefficient RegExp complexity in generated code with .replace when transpiling named capturing groups.
  - **Reference**: [GHSA-968p-4wvh-cqc8](https://github.com/advisories/GHSA-968p-4wvh-cqc8)

- **@babel/runtime**
  - **Severity**: Moderate
  - **Affected Versions**: <7.26.10
  - **Details**: Same as above.
  - **Reference**: [GHSA-968p-4wvh-cqc8](https://github.com/advisories/GHSA-968p-4wvh-cqc8)

- **esbuild**
  - **Severity**: Moderate
  - **Affected Versions**: <=0.24.2
  - **Details**: Enables any website to send any requests to the development server and read the response.
  - **Reference**: [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99)

- **js-yaml**
  - **Severity**: Moderate
  - **Affected Versions**: 4.0.0 - 4.1.0
  - **Details**: Prototype pollution in merge (<<).
  - **Reference**: [GHSA-mh29-5h37-fv8m](https://github.com/advisories/GHSA-mh29-5h37-fv8m)

- **vite**
  - **Severity**: Moderate
  - **Affected Versions**: 0.11.0 - 6.4.0
  - **Details**: Similar issue as esbuild.
  - **Reference**: [GHSA-vg6x-rcgg-rjx6](https://github.com/advisories/GHSA-vg6x-rcgg-rjx6)

### Low Vulnerabilities
- **@eslint/plugin-kit**
  - **Severity**: Low
  - **Affected Versions**: <0.3.4
  - **Details**: Vulnerable to Regular Expression Denial of Service attacks through ConfigCommentParser.
  - **Reference**: [GHSA-xffm-g5w8-qvg7](https://github.com/advisories/GHSA-xffm-g5w8-qvg7)

- **brace-expansion**
  - **Severity**: Low
  - **Affected Versions**: 1.0.0 - 1.1.11 || 2.0.0 - 2.0.1
  - **Details**: Regular Expression Denial of Service vulnerability.
  - **Reference**: [GHSA-v6h2-p8h4-qcjw](https://github.com/advisories/GHSA-v6h2-p8h4-qcjw)

- **eslint**
  - **Severity**: Low
  - **Affected Versions**: 9.10.0 - 9.26.0
  - **Details**: Vulnerability details not specified.
  
### Actions Taken
- Upgraded `axios`, `form-data`, and `glob` to their latest versions via npm install. Further upgrades are recommended for other affected packages.