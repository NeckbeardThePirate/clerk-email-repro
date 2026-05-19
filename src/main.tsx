import { createRoot } from 'react-dom/client'
import { ClerkProvider, SignUp } from '@clerk/clerk-react'
import './index.css'

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string | undefined

function App() {
  if (!publishableKey) {
    return (
      <main className="shell">
        <h1>Missing Clerk publishable key</h1>
        <p>Create <code>.env.local</code> with <code>VITE_CLERK_PUBLISHABLE_KEY</code>.</p>
      </main>
    )
  }

  return (
    <ClerkProvider
      publishableKey={publishableKey}
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      signInFallbackRedirectUrl="/"
      signUpFallbackRedirectUrl="/"
    >
      <main className="shell">
        <section className="debug">
          <h1>Clerk duplicate signup email reproduction</h1>
          <p>Path: <code>{window.location.pathname}</code></p>
          <p>SDK: <code>@clerk/clerk-react</code></p>
          <p>React StrictMode: <code>disabled</code></p>
        </section>
        <SignUp
          routing="path"
          path="/sign-up"
          signInUrl="/sign-in"
          fallbackRedirectUrl="/"
          forceRedirectUrl="/"
        />
      </main>
    </ClerkProvider>
  )
}

createRoot(document.getElementById('root')!).render(
  <App />,
)
