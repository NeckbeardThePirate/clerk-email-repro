# Clerk duplicate sign-up email reproduction

This is a minimal React/Vite reproduction for a Clerk issue where one sign-up attempt sends two identical Clerk emails.

The app intentionally contains only:

- React 19
- Vite
- `@clerk/clerk-react@5.61.6`
- one `ClerkProvider`
- one `<SignUp />`
- no React `StrictMode`
- no router
- no custom Clerk API calls
- no application backend
- no third-party email provider

## Observed behavior

In the original application, a user enters an email address on Clerk's sign-up form and receives two identical emails from Clerk.

Development instance:

- App: affected Clerk application
- Instance: affected development instance
- Symptom: duplicate Clerk verification code emails
- Relevant config from `clerk config pull`:

```json
{
  "auth_email": {
    "required_for_sign_up": true,
    "sign_in_strategies": ["email_code", "email_link"],
    "used_for_sign_in": true,
    "used_for_sign_up": true,
    "verification_strategies": ["email_code"],
    "verify_at_sign_up": true
  }
}
```

Production instance:

- App: affected Clerk application
- Instance: affected production instance
- Symptom: duplicate Clerk emails with subject `Your sign up link`
- Relevant config from `clerk config pull --instance <production_instance_id>`:

```json
{
  "auth_email": {
    "required_for_sign_up": true,
    "sign_in_strategies": ["email_code", "email_link"],
    "used_for_sign_in": true,
    "used_for_sign_up": true,
    "verification_strategies": ["email_code", "email_link"],
    "verify_at_sign_up": true
  }
}
```

## Run locally

1. Install dependencies:

```bash
pnpm install
```

2. Create `.env.local`:

```bash
cp .env.example .env.local
```

3. Set `VITE_CLERK_PUBLISHABLE_KEY` in `.env.local`.

Use the publishable key from the affected development instance first:

```bash
VITE_CLERK_PUBLISHABLE_KEY=pk_test_replace_me
```

Optionally test the affected production instance:

```bash
VITE_CLERK_PUBLISHABLE_KEY=pk_live_replace_me
```

4. Start the app:

```bash
pnpm dev
```

5. Open the local URL, normally `http://localhost:5173`.

## Reproduction steps

1. Open the app in a fresh/private browser session.
2. Enter an unused email address in the Clerk sign-up form.
3. Submit the first sign-up step.
4. Check the inbox for that email address.

Expected:

- Clerk sends one sign-up or verification email.

Actual:

- Clerk sends two identical emails for the same sign-up attempt.
- In development, the duplicates are code-based emails.
- In production, the duplicates have the same subject: `Your sign up link`.

## Notes

The original application was checked for duplicate client-side causes:

- one `ClerkProvider`
- one `SignUp` component path
- no React `StrictMode`
- no custom sign-up calls
- no custom signup email sender
- one `magic_link_sign_up` Clerk email template in production
- one production Clerk domain

This reproduction keeps the same constraints so the duplicate delivery can be tested against Clerk's sign-up flow directly.
