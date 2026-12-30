# The Luo Odyssey

**Interactive cultural and historical experience | Luo heritage | React, TypeScript and Vite**

The Luo Odyssey is an interactive digital experience exploring Luo history, cultural memory, music and language. The current application includes a visual narrative, a music timeline, map-led storytelling and AI-assisted image generation.

> **Editorial and technical status:** This is a developing cultural experience, not an authoritative history. Oral traditions, scholarly interpretations and archival evidence should be labelled distinctly. Dholuo wording, translations, names and cultural interpretations require review by fluent speakers and knowledgeable community contributors.

## Run locally

Prerequisites: Node.js and npm.

```bash
npm install
npm run dev
```

Build the production bundle:

```bash
npm run build
npm run preview
```

## AI image generation and secret handling

The current client code initialises the Google GenAI SDK in the browser using `process.env.API_KEY`. A browser-delivered application cannot keep a private API key secret. Do not place a production API key in client-side environment variables or commit `.env.local`.

Before enabling AI generation in a public deployment:

1. Move Gemini requests to a server-side API route or trusted backend.
2. Store the API key only in the hosting platform's server-side secret manager.
3. Validate requests, restrict allowed models and response sizes, and apply rate limits.
4. Add abuse monitoring, cost controls and appropriate content safeguards.
5. Provide a graceful static-image fallback when generation is unavailable.

Until that work is complete, treat AI generation as a local development feature and do not deploy with a real secret embedded in the browser bundle.

## Cultural and editorial standards

- Separate oral tradition, scholarly interpretation and documented archival evidence.
- Attribute sources and provide dates, authors and links where available.
- Avoid presenting one clan, region, family or narrative as representative of all Luo communities.
- Review Dholuo spelling, tone, idiom and translation with fluent speakers.
- Obtain consent and give attribution for community-contributed stories, photographs, music and recordings.
- Treat sacred, sensitive or restricted knowledge with appropriate care.
- Make corrections visible through a documented editorial review process.

## Quality and accessibility roadmap

| Priority | Work package | Acceptance evidence |
| --- | --- | --- |
| P0 | Secure AI architecture | No API secrets in built client assets; server-side key storage and rate limits |
| P0 | Reproducible build | Dependency lockfile, supported Node version and successful CI build |
| P1 | Historical source register | Claim-level citations and source-type labels |
| P1 | Dholuo editorial review | Fluent-speaker review log and corrected terminology |
| P1 | Accessibility | Keyboard navigation, semantic headings, contrast and reduced-motion support |
| P2 | Community contribution model | Consent, attribution, moderation and correction workflow |
| P2 | Performance | Image optimisation, lazy loading and graceful low-bandwidth fallback |

## Contributing

For factual corrections, include the affected section, proposed correction, source or community context, and any preferred attribution. For technical issues, include reproduction steps, browser/runtime version and expected versus observed behaviour.

## Licence and media

Review each image, recording, map and third-party asset for its own copyright and licence before redistribution. Do not assume that cultural material is free to reuse merely because it is publicly accessible.

## Project links

[GitHub repository](https://github.com/sage702grier/History-of-the-Luo) · [AI Studio prototype](https://ai.studio/apps/drive/1MuJV5BDZ5KmsQPVzGbVIsXZka5oN2pQm)

**Author:** Lnnx Chng