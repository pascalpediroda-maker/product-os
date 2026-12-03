# The marketing library: which file for which request

> Annex of `pos-gtm`. Read in full when a production needs a method of the library,
> `${CLAUDE_PLUGIN_ROOT}/skills/marketing/<name>/SKILL.md`.

- **The file is opened with Read, never by the Skill tool:** the library is nested, so it is not in
  the list of skills, and another plugin may list skills with the same names that know nothing of the
  product.
- The `SKILL.md` is enough. Its `references/` are read when the `SKILL.md` points to them; `evals/`
  never.
- **The pivot stands for the context file** each library skill expects
  (`product-marketing-context.md`). Read the GTM pivot; do not ask the owner, and do not draft a new
  context at the library's default path.
- The constraints of `facts-and-promises.md` win over what the opened file says.

| Request | File or skill |
|---|---|
| "write a cold email to X", a sequence, a mail of the sequence, a 1:1 message | **`pos-campaign`** (its writing chain is mandatory) |
| a personal post, a company page post | `social-content` + `copywriting` (and its avatar review grid) + `marketing-psychology`, then the owner's voice of section 7 when the owner posts in person; the image: `pos-social-visual` |
| "improve this site copy" | `copywriting` or `copy-editing` |
| "how do I price?", freemium, paywall | `pricing-strategy` + `paywall-upgrade-cro` |
| "structure the referral partnership" | `referral-program` |
| "frame a paid training or workshop offer" | `customer-research` + `marketing-ideas` |
| SEO audit, long-tail search | `seo-audit`, `ai-seo` |
| comparison page against an alternative | `competitor-alternatives` |
| "dig into a competitor" | `competitor-profiling` |
| a free acquisition tool | `free-tool-strategy` |
| value perception, "how they see us" | `customer-research` + `marketing-psychology` |
| sales deck, sales playbook | `sales-enablement` |
| sales ops, pipeline | `revops` |
| a request one of the product's own GTM skills answers | that skill (appendix "Canonical sources") |

Any other request, by family:

| Family | Library skills |
|---|---|
| Positioning, research | `product-marketing-context` (its method only), `customer-research`, `marketing-psychology`, `competitor-profiling`, `competitor-alternatives` |
| Prospecting and sales | `cold-email`, `email-sequence`, `sales-enablement`, `revops`, `referral-program` |
| Content and social | `copywriting`, `copy-editing`, `social-content`, `content-strategy`, `image`, `video`, `community-marketing` |
| Launch and growth ideas | `launch-strategy`, `marketing-ideas`, `free-tool-strategy`, `lead-magnets` |
| SEO and discovery | `seo-audit`, `ai-seo`, `programmatic-seo`, `site-architecture`, `schema-markup`, `directory-submissions`, `aso-audit` |
| Conversion | `page-cro`, `signup-flow-cro`, `onboarding-cro`, `form-cro`, `popup-cro` |
| Paid | `paid-ads`, `ad-creative` |
| Measurement | `analytics-tracking`, `ab-test-setup` |
| Retention | `churn-prevention` |
