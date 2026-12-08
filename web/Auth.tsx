
import { useState } from 'react';

export default function Auth({
  onContinue
}: {
  onContinue: () => void
}) {
  const [signup, setSignup] = useState(false);

  return (
    <div className="auth">
      <div className="auth-logo">🌱</div>
      <h2 className="brand">berkano.</h2>

      <h1>
        {signup ? 'Grow with us.' : 'Welcome back.'}
      </h1>

      <p>
        {signup
          ? 'Create your Berkano account.'
          : 'Welcome to your digital plant assistant.'}
      </p>

      <form onSubmit={event => {
        event.preventDefault();
        onContinue();
      }}>
        {signup && (
          <>
            <label>Full name</label>
            <input
              type="text"
              placeholder="Your name"
            />
          </>
        )}

        <label>Email address</label>
        <input
          type="email"
          placeholder="name@example.com"
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
        />

        <button className="analyze" type="submit">
          {signup ? 'Create account' : 'Sign in'}
        </button>
      </form>

      <div className="auth-switch">
        <p>
          {signup
            ? 'Already have an account?'
            : 'New to Berkano?'}
        </p>

        <button onClick={() => setSignup(!signup)}>
          {signup ? 'Sign in' : 'Create an account'}
        </button>
      </div>

      <button
        className="guest"
        onClick={onContinue}
      >
        Continue as guest →
      </button>

      <small>
        Prototype only. No account is created
        or password stored. Use sample details.
      </small>
    </div>
  );
}
