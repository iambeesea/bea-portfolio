import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-bg px-6 text-center text-ink">
      <p className="text-eyebrow m-0">404</p>
      <h1 className="m-0 text-headline">This page doesn’t exist.</h1>
      <p className="m-0 max-w-[46ch] text-body">The page you were looking for doesn’t exist, or it has moved.</p>
      <Link href="/" className="btn btn-dark">
        Back to the portfolio
      </Link>
    </main>
  );
}
