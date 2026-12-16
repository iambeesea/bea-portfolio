'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

/** Old links opened case studies as /#work/<slug>; they now live at /work/<slug>. */
export function HashRedirect() {
  const router = useRouter();
  useEffect(() => {
    const match = window.location.hash.match(/^#work\/([a-z0-9-]+)$/);
    if (match) router.replace(`/work/${match[1]}`);
  }, [router]);
  return null;
}
