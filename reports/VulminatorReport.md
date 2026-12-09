# Security Vulnerability Report

## TL;DR
This report outlines several vulnerabilities identified in various dependencies of the project. Key findings include critical vulnerabilities in `form-data` and high vulnerabilities in `axios` and `glob`. Immediate remediation actions have been taken to upgrade affected packages to their latest versions. 

## Risk Overview
- **Critical Vulnerabilities**: 
  - `form-data`: Uses an unsafe random function for choosing boundaries, potentially leading to security issues.
  
- **High Vulnerabilities**:
  - `axios`: Vulnerable to Server-Side Request Forgery (SSRF) and credential leakage via absolute URLs.
  - `glob`: Command injection vulnerability via command-line options.

- **Moderate Vulnerabilities**:
  - Several Babel packages and `esbuild` have inefficient RegExp complexities and other issues that could lead to performance degradation or security risks.
  
- **Low Vulnerabilities**:
  - Multiple packages, including `@eslint/plugin-kit` and `brace-expansion`, are susceptible to Regular Expression Denial of Service (ReDoS) attacks.

## Recommended Remediations
1. **Upgrade Critical Packages**: Ensure that `form-data` is upgraded to a version beyond 4.0.3.
2. **Upgrade High-Risk Packages**: Upgrade `axios` and `glob` to their latest versions to mitigate SSRF and command injection risks.
3. **Monitor and Upgrade Moderate and Low-Risk Packages**: Regularly check for updates on Babel packages, `esbuild`, and others to address potential vulnerabilities.
4. **Review Code for Vulnerabilities**: Conduct a thorough review of the codebase to identify any instances where vulnerable packages are used, especially in areas related to user input and external requests.

## Finding Details
- **Critical**:
  - **form-data**: Uses unsafe random function in form-data for choosing boundary.  
    - Affected versions: 4.0.0 - 4.0.3  
    - [Advisory Link](https://github.com/advisories/GHSA-fjxv-7rqg-78g4)

- **High**:
  - **axios**: Requests vulnerable to possible SSRF and credential leakage via absolute URL.  
    - Affected versions: 1.0.0 - 1.11.0  
    - [Advisory Link](https://github.com/advisories/GHSA-jr5f-v2jv-69x6)
  
  - **glob**: Command injection via -c/--cmd executes matches with shell:true.  
    - Affected versions: 10.2.0 - 10.4.5  
    - [Advisory Link](https://github.com/advisories/GHSA-5j98-mcp5-4vw2)

- **Moderate**:
  - **@babel/helpers**: Inefficient RegExp complexity in generated code with .replace when transpiling named capturing groups.  
    - Affected versions: <7.26.10  
    - [Advisory Link](https://github.com/advisories/GHSA-968p-4wvh-cqc8)

  - **@babel/runtime**: Same issue as above.  
    - Affected versions: <7.26.10  
    - [Advisory Link](https://github.com/advisories/GHSA-968p-4wvh-cqc8)

  - **esbuild**: Enables any website to send any requests to the development server and read the response.  
    - Affected versions: <=0.24.2  
    - [Advisory Link](https://github.com/advisories/GHSA-67mh-4wv8-2f99)

  - **js-yaml**: Prototype pollution in merge (<<).  
    - Affected versions: 4.0.0 - 4.1.0  
    - [Advisory Link](https://github.com/advisories/GHSA-mh29-5h37-fv8m)

  - **vite**: Websites able to send any requests to the development server and read the response.  
    - Affected versions: 0.11.0 - 6.4.0  
    - [Advisory Link](https://github.com/advisories/GHSA-vg6x-rcgg-rjx6)

- **Low**:
  - **@eslint/plugin-kit**: Vulnerable to Regular Expression Denial of Service attacks through ConfigCommentParser.  
    - Affected versions: <0.3.4  
    - [Advisory Link](https://github.com/advisories/GHSA-xffm-g5w8-qvg7)

  - **brace-expansion**: Regular Expression Denial of Service vulnerability.  
    - Affected versions: 1.0.0 - 1.1.11 || 2.0.0 - 2.0.1  
    - [Advisory Link](https://github.com/advisories/GHSA-v6h2-p8h4-qcjw)

  - **eslint**: Vulnerability in versions 9.10.0 - 9.26.0.

**Note**: The following packages have been auto-upgraded to their latest versions:
- `axios`
- `form-data`
- `glob`