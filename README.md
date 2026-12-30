# The Luo Odyssey

An interactive cultural experience exploring Luo migration narratives, music and philosophy. The project is designed as a digital starting point for learning and cultural preservation, not as a definitive historical authority.

## Experience

- **Migration journey:** a visual introduction to commonly told accounts of Luo movement from the Upper Nile region through northern Uganda towards the Lake Victoria basin.
- **Music evolution:** a short timeline connecting older nyatiti traditions, the growth of benga and contemporary Luo-influenced music.
- **Luo philosophy:** a carousel of Dholuo expressions and English interpretations.

The migration dates and route currently shown are an introductory narrative. They should be treated as approximate and interpreted alongside oral histories, linguistic research and published scholarship; migration histories are complex and not reducible to a single uncontested timeline. Proverbs and translations should be reviewed with fluent Dholuo speakers before being presented as authoritative.

## Technology

- React 19 and TypeScript
- Vite
- Framer Motion
- Google GenAI image generation for the music timeline

## Run locally

**Requirements:** Node.js 20 or later and npm.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` in the project root:

   ```env
   GEMINI_API_KEY=your_api_key
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite (the project defaults to port 3000).

To create a production build:

```bash
npm run build
npm run preview
```

## API-key and deployment note

The current Vite configuration injects the Gemini key into the browser bundle so the image-generation calls can run from the client. A browser-visible key is not a secret. For public deployment, use a server-side endpoint or a managed proxy, apply API restrictions and quotas, and never commit `.env.local` or a real key.

If image generation is unavailable, the cultural timeline should still remain usable. A future improvement is to add locally hosted, rights-cleared images and a graceful fallback state.

## Research and editorial standards

This is a living cultural project. Before expanding the historical content:

- distinguish oral tradition, scholarly interpretation and documented archival evidence;
- cite the source, author, publication date and page or section for historical claims;
- identify uncertainty and competing interpretations rather than presenting one migration chronology as settled fact;
- obtain permission and attribution for contributed photographs, recordings, songs and oral histories;
- review Dholuo spelling, idiom and translation with knowledgeable speakers and community contributors.

## Roadmap

- [ ] Add a bibliography and source notes for the migration narrative.
- [ ] Review every proverb and translation with Dholuo speakers.
- [ ] Add an interactive map with clearly labelled approximate routes and uncertainty.
- [ ] Add artist biographies and properly attributed music references.
- [ ] Replace or supplement generated imagery with rights-cleared cultural material.
- [ ] Add automated build and type-check workflows.

## Related work

- [Portfolio](https://github.com/sage702grier/Portfolio)
- [History and cultural projects](https://github.com/sage702grier/History-of-the-Luo)

## Licence and contributions

Please check the repository licence before reusing content or media. Contributions that improve historical sourcing, Dholuo accuracy, accessibility and cultural representation are especially welcome. Open an issue before making substantial changes.
