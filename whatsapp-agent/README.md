# ScaleItUp WhatsApp assistant

Answers customers on the business WhatsApp (+880 1863-615267) in Bangla, Banglish, English or Hindi, qualifies them, books the free demo call, logs leads to the existing leads Google Sheet, and steps back for a human when it should. The WhatsApp Business app on the phone keeps working (Meta "coexistence").

Cost: ৳0 to run at our volume. Gemini free tier, Render free plan, and WhatsApp replies to customers who message first are free (service messages). Only messages *we* start with templates cost money, and this assistant never starts chats.

## What it does

| Situation | What happens |
|---|---|
| Customer asks a question | Instant answer from `src/knowledge.md` in their language. Never quotes prices (fixed quote after the free demo). |
| Customer sends 3 messages quickly | Waits 4 seconds, answers once. Shows blue ticks and "typing…". |
| Voice note | Transcribed, then answered. |
| Business + need known | Row in the Leads sheet: `WhatsApp lead`, plus the usual email to faisalbiswas.me. |
| Wants the demo / call | Row: `WhatsApp: DEMO CALL requested`, with the time they asked for. Team confirms the time. |
| Angry, payment, discount, custom deal, partnership, "human please" | Polite handoff line, row `HUMAN NEEDED (WhatsApp): reason` (emails you), assistant goes quiet for that chat for 12 hours. |
| You reply from the phone app | Assistant goes quiet for that chat for 12 hours automatically. |
| AI down or out of quota | Safe "team will reply shortly" message + `HUMAN NEEDED` row. |

Control from your personal WhatsApp (number listed in `ADMIN_NUMBERS`), by messaging the business number:
`bot off 8801XXXXXXXXX`, `bot on 8801XXXXXXXXX`, `bot status`. To switch the whole assistant off, set `BOT_ENABLED=false` in Render. Test mode: set `ONLY_NUMBERS` to a few numbers and only they get replies; empty it to go live.

To change what it says, edit `src/knowledge.md` and push. Render redeploys by itself.

## Test it first (no WhatsApp needed)

```bash
cd whatsapp-agent
npm test                              # offline tests, no keys needed
GEMINI_API_KEY=your_key npm run chat  # chat with it in the terminal, as a customer
```

## Setup, step by step

Total time: about 1 to 2 hours. Steps 1 to 3 are safe and change nothing for customers. Step 6 is the moment the assistant starts answering real customers.

### 1. Gemini key (free, 2 minutes)
1. Open https://aistudio.google.com/apikey signed in as **faisalbiswas.me@gmail.com**.
2. Create API key. Keep it for step 3.

Note: on the free tier Google may use chats to improve its products. Don't let the assistant collect sensitive data (it is told never to ask for PINs/OTPs). Switch to a paid key later if a client asks.

### 2. Meta app (free, 20 minutes)
1. https://developers.facebook.com → My Apps → Create app → use case **"Connect with customers through WhatsApp"** → select the business portfolio that owns the ScaleItUp Facebook page.
2. Business portfolio must be **verified** for production use (Business Settings → Security Center → Start verification). Use the trade licence or a utility bill with the business name. Takes 1 to 5 days; you can build and test while it's pending.
3. App settings → Basic: copy **App ID** and **App secret**. Add `scaleitup-whatsapp.onrender.com` (from step 3) to App domains, add a privacy policy URL (https://scaleitupbd.com/privacy/).
4. Facebook Login for Business → Configurations → Create → template **"WhatsApp Embedded Signup"** → copy the **Configuration ID**. Add `https://scaleitup-whatsapp.onrender.com/` to Valid OAuth redirect URIs and Allowed domains for the JavaScript SDK.

### 3. Host on Render (free, 10 minutes)
1. https://render.com → sign up with GitHub (Ariiyxnn) → New → **Blueprint** → pick `Ariiyxnn/scaleitupbd`. It reads `render.yaml`.
2. Fill in: `GEMINI_API_KEY`, `META_APP_ID`, `APP_SECRET`, `META_CONFIG_ID`, `ADMIN_NUMBERS` (your personal number, digits only, e.g. `8801XXXXXXXXX`). Leave `WHATSAPP_TOKEN` and `PHONE_NUMBER_ID` empty for now. `VERIFY_TOKEN` and `ADMIN_KEY` are generated; open them and copy both.
3. Set `BOT_ENABLED` to `false` for now, so nothing answers until step 6.
4. Open `https://scaleitup-whatsapp.onrender.com/health`, it should show `{"ok":true,...}`.
5. Free Render sleeps after 15 minutes idle; the first message after that is answered ~30–60 seconds late. Fix for free: https://cron-job.org → new job → URL `https://scaleitup-whatsapp.onrender.com/health` every 10 minutes.

### 4. Webhook (5 minutes)
Meta app → WhatsApp → Configuration → Webhook:
- Callback URL `https://scaleitup-whatsapp.onrender.com/webhook`
- Verify token = `VERIFY_TOKEN` from Render → Verify and save.
- Subscribe to fields: `messages`, `smb_message_echoes`, `history`, `smb_app_state_sync`, `account_update`.

### 5. Link the WhatsApp Business app number (coexistence, 10 minutes)
Requirements: WhatsApp Business app version 2.24.17 or newer on the phone, the number has been active in the app (Meta wants some history), phone in hand.

1. Open `https://scaleitup-whatsapp.onrender.com/connect?key=ADMIN_KEY` on a laptop.
2. Click the button → Facebook → choose **"Connect your existing WhatsApp Business app"** → scan the QR with the phone (WhatsApp Business → the prompt Meta shows).
3. Approve sharing chat history (gives the assistant context).
4. The page prints `phone_number_id` and `business_token`. In Render, set `PHONE_NUMBER_ID` and `WHATSAPP_TOKEN` to them. The page also starts contact + history sync (must happen within 24 hours, once only).

After linking, these phone features stop on that number: broadcast lists (become read-only), disappearing / view-once messages, live location, and linked WhatsApp for Windows/WearOS. WhatsApp Web on a laptop and the phone app keep working. Voice/video calls still ring on the phone.

### 6. Go live (only when you say go)
1. Test: from your personal number send `bot status` → it should answer. From a friend's number send `hi, price koto?`.
2. If good: Render → `BOT_ENABLED=true`. Done.

## If step 5 is refused by Meta
Meta documents coexistence for Tech Providers / Solution Partners. Some businesses can self-onboard with their own app; some get an error. If it fails:
- **Plan B (free, works today):** put the assistant on a second SIM number (a new Grameenphone/Robi SIM, ~৳300) registered directly in Cloud API (Meta app → WhatsApp → API Setup → Add phone number). Then the phone app stays on +880 1863-615267 for humans, and ads / the website "Chat on WhatsApp" button point to the assistant number. Use a System User token (Business Settings → System users → Generate token with `whatsapp_business_messaging`, `whatsapp_business_management`) as `WHATSAPP_TOKEN`.
- **Plan C:** apply as a Meta Tech Provider (free, needs business verification) and retry step 5. Worth doing anyway: it's how we'd sell this same assistant to clients.

Not recommended: unofficial "WhatsApp Web" bot libraries. They break Meta's terms and can get the business number banned.

## Files
- `src/knowledge.md`: everything the assistant knows. Edit freely.
- `src/agent.js`: rules, voice, handoff rules, Gemini call (auto-picks the newest free flash model, falls back on quota errors).
- `src/brain.js`: memory per chat, batching, pause/handoff, sheet logging.
- `src/server.js`: webhook, signature check, `/connect` page.
- Chat memory is in RAM: it resets when Render restarts (fine for a sales chat; the sheet keeps the leads).
