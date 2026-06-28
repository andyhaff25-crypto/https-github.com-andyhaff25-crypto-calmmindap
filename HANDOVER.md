# Calm Mind - Codex Handover

## Project

- Stack: Vite 5 + React 18 + TypeScript 5 + Tailwind 3 + shadcn/ui + Framer Motion + React Router 6 + TanStack Query. PWA via `vite-plugin-pwa`. Native shells via Capacitor 8 (iOS/Android).
- Backend: Lovable Cloud (managed Supabase) - Postgres + RLS, Auth, Edge Functions (Deno).
- Auth: Supabase email/password + Google OAuth via `@lovable.dev/cloud-auth-js`. Email confirmation currently disabled (re-enable before public launch).
- Payments: Stripe (`create-checkout`, `create-portal-session`, `stripe-webhook`).
- Voice: ElevenLabs via `elevenlabs-tts` edge function.
- Email: Resend via `send-pin-reset`.
- Preview: https://id-preview--002bebd9-bd71-4332-b57d-0d83cdb2fe97.lovable.app
- Published: https://calmmindap.lovable.app
- Custom domain: https://calmmindapp.au

## Getting the code

1. In Lovable: Plus (+) -> GitHub -> Connect project -> Create Repository.
2. `git clone` the new GitHub repo. Two-way sync is automatic - pushes to `main` flow back into Lovable.
3. `npm install` then `npm run dev` (Vite on `http://localhost:8080`). Other scripts: `npm run build`, `npm run build:dev`, `npm run lint`, `npm run preview`.

## Environment variables

Frontend `.env` (publishable, auto-managed by Lovable - do not edit by hand):

```env
VITE_SUPABASE_URL
VITE_SUPABASE_PUBLISHABLE_KEY
VITE_SUPABASE_PROJECT_ID
```

Edge function secrets (already set in Lovable Cloud - `SUPABASE_SERVICE_ROLE_KEY` is not retrievable on Lovable Cloud):

`STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`, `ELEVENLABS_API_KEY`, plus auto-provided `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_DB_URL`.

## Repo map

```text
src/
  App.tsx                       # Router + providers
  pages/                        # Landing, Auth, Index(Home), CalmNow, Focus, Kids,
                                #   Insights, Settings, Frequencies, Billing,
                                #   PremiumSuccess, Education, Install, UpdatePassword,
                                #   ResetKidsPin, legal pages
  components/
    calm/                       # Breathing, BodyScan, GuidedMeditation, Metronome,
                                #   TemperatureReset, Overstimulated/Emotional/BrainFog modes
    focus/                      # TimeBasedTodoList, SubtaskList, GentleReminders
    kids/                       # KidsHome, KidsFeelings, KidsQuietTime, KidsSteadyBeat,
                                #   KidsSounds, KidsStories, SlothMascot, games/, sounds/
    layout/                     # AppLayout, BottomNav, GlobalHeader, KidsModeIndicator
    premium/                    # UpgradeScreen, FeatureLockedModal, PromoCodeInput
    ui/                         # shadcn primitives
  contexts/                     # AuthContext, PremiumContext, SettingsContext, UserRoleContext
  hooks/                        # useRhythmAudio, useBedtimeRoutine, useKidsSounds, ...
  services/AudioService.ts      # Singleton audio playback
  integrations/supabase/        # AUTO-GENERATED - never edit
  integrations/lovable/         # AUTO-GENERATED - never edit
  constants/                    # meditationScripts, kidsStories, comingSoonStories
supabase/
  config.toml                   # AUTO-MANAGED
  functions/                    # create-checkout, create-portal-session, stripe-webhook,
                                #   delete-account, export-user-data, send-pin-reset, elevenlabs-tts
```

## Database

Key tables, all RLS-on:

- `profiles` - 1:1 with `auth.users` (`handle_new_user` trigger).
- `user_roles` - `role app_role`, `kids_mode_enabled`, `kids_mode_pin`. FORCE RLS.
- `subscriptions` - Stripe source of truth. Users SELECT-only; INSERT/UPDATE/DELETE policies dropped; all writes via service role in `stripe-webhook`.
- `tasks`, `subtasks`, `session_usage`, `user_favorites`, `feelings_log` - FORCE RLS.
- `kids_mode_pin_resets` - short-lived tokens for email PIN reset.
- Helper functions (security definer, `search_path=public`): `get_user_role`, `is_kids_mode_enabled`, `verify_kids_mode_pin`, `validate_pin_reset_token`, `handle_new_user`, `handle_new_user_role`, `update_updated_at_column`.

## Recent state

Most recent first:

1. Google OAuth migrated to `lovable.auth.signInWithOAuth`; `/~oauth` excluded from PWA navigateFallback denylist (`vite.config.ts`).
2. `UpdatePassword.tsx` waits for the recovery session from URL hash before allowing submit; invalid links toast + redirect to `/auth`.
3. Email confirmation disabled for low-friction onboarding (re-enable before launch).
4. `subscriptions` write policies dropped; `stripe-webhook` hard-fails without `STRIPE_WEBHOOK_SECRET`.
5. FORCE RLS enabled on `tasks`, `subtasks`, `session_usage`, `user_favorites`.
6. `NodeJS.Timeout` types replaced with `ReturnType<typeof setTimeout>` across the codebase.
7. Kids rewards/stars removed; sloth/frog/monkey mascots redrawn as original art; Steady Beat uses breathing-pulse animation; Toolkit + Guided Calm icons unified; `useRhythmAudio` shared by Metronome + Steady Beat; calming sounds in 2-col grid; Body Scan voice-overlap fixed; global Back button standardised; `Landing.tsx` redirects to `/auth`.

## Design rules

Do not break these:

- All colour/gradient/shadow values are semantic tokens in `src/index.css`. Never hardcode `text-white`, `bg-black`, or hex utilities - use shadcn variants.
- Theme colour `#8fbc8f` (sage green) on bg `#1a1a2e` (deep night).
- Kids area: no rewards, no stars, no streaks, no achievement language. Static character, one animated element per breathing game. Inhale = settle/in, Exhale = expand/out.
- Toolkit/Guided Calm icons: mature minimal Lucide (`strokeWidth={1.75}`) with soft tinted backgrounds - one icon language across app.
- Single fixed Back control per screen (top pane). Do not add inline back arrows.
- Audio: never reintroduce sharp click tones; only one ElevenLabs voice plays at a time.

## Known watch-outs

- No automated tests - verify changes manually or with Playwright.
- Capacitor native builds need local Xcode / Android Studio (see `NATIVE_AUDIO_SETUP.md`, `PUSH_NOTIFICATIONS_SETUP.md`, `SPLASH_SCREEN_SETUP.md` at repo root).
- Auto-generated files - never edit: `src/integrations/supabase/client.ts`, `src/integrations/supabase/types.ts`, `src/integrations/lovable/index.ts`, `.env`, `supabase/config.toml`.
- `SUPABASE_SERVICE_ROLE_KEY` and DB password are inaccessible on Lovable Cloud.

## First files to inspect

`src/App.tsx`, `src/contexts/AuthContext.tsx`, `src/contexts/PremiumContext.tsx`, `src/pages/CalmNow.tsx`, `src/components/calm/*`, `src/components/kids/*`, `supabase/functions/stripe-webhook/index.ts`, `src/services/AudioService.ts`, `src/hooks/useRhythmAudio.ts`.

## Suggested next steps

1. Connect GitHub and confirm sync.
2. End-to-end smoke test: signup -> Google sign-in -> password reset -> Stripe checkout -> webhook updates `subscriptions`.
3. Re-enable email confirmation before public launch.
4. Wire up entries from `src/constants/comingSoonStories.ts` to expand the story library.
