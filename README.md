# HerbWise frontend

```
npm install
cp .env.local.example .env.local   # then fill in the two keys
npm run dev                        # http://localhost:3000
```

## Keys

| Variable | What it powers | Where to get it | Cost |
|---|---|---|---|
| `GEMINI_API_KEY` | AI doctor chat (Google Gemini) | aistudio.google.com/apikey | Free tier |
| `GROQ_API_KEY` | AI doctor chat (Groq, open models) | console.groq.com/keys | Free tier |
| `ANTHROPIC_API_KEY` | AI doctor chat (Claude Opus 5.5), used first when set | console.anthropic.com | Paid |
| `UNSPLASH_ACCESS_KEY` | Real photos of each fruit and herb (`/api/photos`) | unsplash.com/developers | Free |

The AI doctor needs only one of the three AI keys. Free tiers have rate limits; when one is hit, the chat says so and asks the person to try again shortly.
Note: on Gemini's free tier Google may use prompts to improve its products, so tell users not to enter names or other identifying details.

Both are optional: without them the site still works, showing emoji art instead of photos and a setup message in the chat.

Unsplash's free "demo" tier allows 50 requests an hour. Photo results are cached for a day, so one page load uses at most 15.
To go live, apply for production access in the Unsplash dashboard. The photographer credit on each photo is required by Unsplash; keep it.

To change which photo an item gets, edit its search term in `lib/photos.ts`.
