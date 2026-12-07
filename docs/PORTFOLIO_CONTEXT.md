# Portfolio handover — approved decisions and project evidence

Internal documentation. Read alongside AGENTS.md and CAREER_CONTEXT.md. Canonical published copy is in src/projects/*.json and src/runtime.js; do not copy this internal history into the website. Current repository uses the approved V50 visual/content baseline, restructured for deployment as V51.

## Case order and facts to preserve
| ID | Case | Core value |
|---|---|---|
| website-one | B2B IT services website | 100+ pages, complete visual identity, information architecture, SEO/CRO collaboration |
| saas-suite | SaaS Learning & Business Platform | Product module redesign, new features, complex flows, responsive UI |
| website-three | Modular IT services website | 100+ pages, eight reusable page types, scalable architecture |
| website-four | Dark technology website | 100+ pages, distinctive visual identity, art direction and conversion paths |
| editorial | Case study landing pages | Reusable editorial UX and publishing structure |
| editorial-two | Case study — structured client success story | Outcome-led B2B evidence presentation and sales enablement |
| mcp | AI-powered design workflow automation | Claude Skills, Figma MCP, design-system production and handoff |
| content | End-to-end AI-powered landing page automation | Testimonial-to-page generation using reusable templates |
| crm | AI-powered call classification & CRM lead automation | Zapier/Excel/Nexus CRM integration and qualified lead tracking |

### Design details
- B2B IT website: Jane designed all pages, branding, palette, typography, CTA patterns, lead forms, service/location coverage and reusable sections. Worked with Content and SEO to represent services and geography and support local organic acquisition. Eight strategic target keywords and 20 monthly inbound leads are objectives, not verified achieved outcomes. No post-launch uplift should be invented.
- Modular and dark websites: independently owned design of large B2B websites; distinguish visual design/prototyping from implementation. Modular case focuses on reusable page types, dark case on technology art direction and practical inquiry paths. No quantified efficiency or conversion result established.
- SaaS: contribution overview comes before modules. Preserve order: Calendar & Booking Management, Helpdesk Inbox, Marketplace, Website Creation Process. Marketplace designed from the ground up; operational modules redesigned; reusable UI, desktop/mobile flows and high-fidelity prototypes. Selected designs implemented and others progressed to development, per approved copy. No invented launch/adoption metrics.
- Editorial template: narrative hierarchy, proof modules, CTAs and repeatable content structure; developer collaboration. Structured client success story: customer KPIs shown are evidence about the customer's story, not metrics achieved by Jane's design.

### AI Automation details and evidence boundaries
- MCP: Jane authored a comprehensive prompt, converted it into custom Claude Skills, integrated Claude with Figma via MCP and specified existing company branding/templates, spacing and padding rules, execution and downstream asset-export instructions. A short natural-language request produces editable Figma design within minutes (reported, not benchmarked). Assets are prepared for subsequent WordPress development; do not claim automated website coding, deployment or exact time savings. The example request and architecture are illustrative, not proprietary Skill code or execution logs.
- Content: three reusable case-study templates; Claude transforms a real testimonial into structured content and applies a template, combining content and design production. Zapier and developers involved in the WordPress publishing workflow; exact triggers/publication mechanism and measured time savings not documented. The approved testimonial is stored in content.json; the output is an anonymized desktop reconstruction of a real published page, not an original browser screenshot. Keep the existing scrollable desktop preview and its disclosure; do not restore identifying URL or brand.
- CRM: Jane reported building the Zapier–Nexus CRM integration from scratch, connecting call records/Excel, setting up and technically checking the integration. AI classification separates real_sales_lead, not_sales_lead, existing_customer, no answer, competitor. Qualified leads are tagged/registered with associated timing in CRM. Excel screenshot provides original classification evidence; CRM screenshot shows separate lead details, source and conversion tags, not a matched record for the Excel example. Exact model, audio/transcript access, triggers, field mapping and accuracy unknown. Diagrams are functional descriptions, not actual node configurations.

## Owner decisions — keep unless explicitly changed
- V41 froze Design cases, homepage, skills, navigation and contacts; subsequent automation edits were scoped. V50 incorporates the later specifically approved editorial anonymization. Do not revert to earlier versions or redesign the site on a general request.
- Home: green/off-white editorial style; large sans typography paired with italic serif, capital Jane. with green dot; equal emphasis on Design and AI Automation; headline “Digital experiences. Intelligent automation.” Keep approved copy and palette. Skills include Product Design and n8n; prior owner edits removed HTML/CSS Templates and Make (learning). Do not reinsert them or claim learning credentials without checking.
- Uniform pale-green project cover fields, native image proportions. SaaS cover is laptop/phone composition with gradient. Do not rearrange the SaaS modules or alter its assets: owner explicitly asked to leave SaaS branding and screens untouched.
- Removed projects not to restore automatically: Digital Marketing Assets, agency rebrand, Sovereign website. Retain the nine approved cases and current order.
- CRM evidence layout: two separate images on the same desktop row, each on a separate pale-green background with matching stroke and enough gap; preserve full-resolution source proportions, no clipping or destructive downsampling, static previews without internal scrolling, expansion available. On narrow screens stacking is acceptable if needed for usability, subject to owner approval if changing existing behavior. V49 redacted company mentions, transcript column, phones, contact information and recording links. Never restore redacted material.
- V50: only Structured Client Success Story (editorial-two) full layout and cover modified to replace real client identifiers with Manufacturing & Packaging Client and Nonprofit Organization. Leave NEXOR IT/NEXORA IT and other existing anonymized labels unchanged. SaaS remains untouched per explicit owner decision. Do not record removed real client identifiers or original raw materials in new docs.
- Owner repeatedly requested minimal scoped changes, complete updated portfolio rather than isolated images, exact change location and preservation of unaffected files. Always compare diffs and verify artifact or repository state before claiming success.

## Confidentiality and publication
- Only approved, redacted assets belong in the site. Keep raw customer files, recordings, client URLs, unpublished proprietary workflows, secrets and removed identifiers out of the repository. Do not reconstruct masked content.
- SaaS branding was explicitly retained; user/demo names may still appear in original SaaS screens. A complete audit of every image pixel and permission to disclose all materials publicly has not been independently established. Before making the site public, flag residual confidentiality and rights risks for the owner without modifying the SaaS case unasked.
- Published website is meant to be indexable; repository is private. Indexing is not guaranteed. Avoid unrequested LinkedIn Featured publication. Publicly accessible content includes existing contact details and must be treated as public once deployed.
- Historical review found the original monolithic HTML heavy (about 58 MB) and JavaScript-rendered cases; V51 separated assets and created static case URLs. Browser equivalence and live Cloudflare deployment still need verification.

## Deployment and maintenance
- Source: src/; shared runtime, CSS, project JSON and home/header/footer/dialog templates. Generated HTML is output, not editing source. All 111 original publication-package assets now reside in public/assets/; the move preserved Git blob identities.
- Private GitHub repository JinForYoda/jane-portfolio, production branch main. Cloudflare Pages planned with no framework, build command node build.mjs, output directory public. SITE_URL should be the actual production HTTPS origin for canonical URLs and sitemap. Do not invent a URL.
- Initial V51 build reportedly passed locally; full browser audit was blocked in the prior environment. Do not claim live deployment, successful indexing or visual parity before testing.
- For future work: read AGENTS.md and both context documents, inspect exact relevant files, keep scope narrow, run build and verify desktop/mobile visual behavior, links, asset references and diffs. Update internal docs when owner makes new lasting decisions. Keep docs outside public/.
