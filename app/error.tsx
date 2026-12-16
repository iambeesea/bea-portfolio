'use client';

import { useEffect } from 'react';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-bg px-6 text-center text-ink">
      <p className="text-eyebrow m-0">Something went wrong</p>
      <h1 className="m-0 text-headline">That didn’t load.</h1>
      <p className="m-0 max-w-[46ch] text-body">The page hit an unexpected problem. Trying again usually fixes it.</p>
      <button type="button" onClick={reset} className="btn btn-dark">
        Try again
      </button>
    </main>
  );
}
