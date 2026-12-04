"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ProduitsRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/products/');
  }, [router]);

  return (
    <main className="container section" style={{ paddingTop: '140px', textAlign: 'center', minHeight: '60vh' }}>
      <p>
        Redirection vers <Link href="/products/">Nos Produits</Link>...
      </p>
    </main>
  );
}
