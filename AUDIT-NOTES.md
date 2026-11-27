# TBS Website – Public-facing review notes (27 November 2026)

## Scope and limitations
This is a limited review of publicly accessible pages and indexed content. No authenticated access, source-code review, server configuration review, port scan, vulnerability scan, exploit attempt or penetration test was performed. No security control should be considered verified from this review alone.

## Public observations
1. The current institutional homepage presents TBS International Campus, six faculties, campus information, featured programmes and Academic Heads. It lists the Faculty of Computing and its Academic Head.
2. The Course Finder lists “Diploma In Software Engineering with AI” with a six-month duration and “Certificate” classification. This should be reconciled against the approved course specification and actual award.
3. The Course Finder describes “Robotics, Arduino & Embedded Systems” using a description mentioning mobile/web development, algorithms, project management, cybersecurity and AI concepts. This appears inconsistent with the programme title and should be corrected after academic review.
4. A publicly indexed site at studio1plus.biz has similar TBS content. Confirm whether it is a development/staging or agency preview domain. If so, restrict access and prevent indexing; ensure the canonical public site is tbs.lk.
5. The www.tbs.lk URL could not be independently opened through the research interface. Verify HTTP status, redirects, canonical tags and DNS/hosting configuration using authorised administrative access.

## Recommended next technical audit
- Asset inventory: domains, subdomains, CMS/framework, hosting, DNS, CDN/WAF, analytics, forms and external systems.
- TLS: certificate chain, expiry, TLS versions, HTTP-to-HTTPS redirects, HSTS.
- Headers: CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame protections.
- Application: authentication, access control, session handling, CSRF, XSS, SQL injection, file upload validation, input validation, error handling.
- Infrastructure: patching, exposed admin interfaces, backups, restore tests, logging, monitoring, least privilege.
- Privacy: form data minimisation, consent, retention, access controls, third-party processors.
- Connected systems: LMS/ERP, admissions, exam management, convocation and any Apps Script systems, under explicit written authorisation.

## Risk register – initial priorities (not confirmed vulnerabilities)
| Priority | Issue to verify | Why it matters |
|---|---|---|
| Critical | www / apex domain and canonical redirects | Avoid duplicate public versions and inconsistent trust |
| High | studio1plus.biz staging exposure | Prevent accidental disclosure and search-index confusion |
| High | Computing programme metadata | Protect accuracy of public academic claims |
| High | Robotics programme description | Prevent misleading programme information |
| High | Website form and privacy controls | Protect prospective student information |
| High | Connected ERP/LMS and admin access | Protect institutional/student systems |

## Standards
Use OWASP ASVS 5.0 and OWASP Web Security Testing Guide for an authorised application assessment. Use a recognised TLS and security-header baseline. Record evidence, severity, remediation owner and retest result for every confirmed finding.


## Faculty landing page content update
The revised faculty page now includes a first-party photo gallery using six supplied TBS event/workshop photographs, category filters, featured image navigation and a modal lightbox. A Research & Innovation section groups proposed themes under Robotics Research and Software & IoT Research. All research entries are explicitly marked as concepts or feasibility study directions rather than completed products. The ion propulsion wording includes a technical caveat distinguishing spacecraft ion propulsion from atmospheric electrohydrodynamic propulsion.
