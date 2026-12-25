import Link from "next/link";

export const metadata = { title: "Page introuvable, Kendy Jerome" };

export default function NotFound() {
  return (
    <main style={{minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '18px', padding: '32px 16px', textAlign: 'center', color: '#eef1f0'}}>
      <p style={{margin: '0', fontFamily: "var(--font-fragment-mono), monospace", fontSize: '12.5px', letterSpacing: '0.08em', color: '#2dd8b8'}}>
        ERREUR 404
      </p>
      <h1 style={{margin: '0', fontSize: 'clamp(28px, 6vw, 44px)', letterSpacing: '-0.015em'}}>
        Page introuvable
      </h1>
      <p style={{margin: '0', color: '#b4bcc2', lineHeight: '1.6'}}>
        Cette adresse ne mène nulle part sur ce site.
      </p>
      <Link href="/" style={{display: 'inline-flex', alignItems: 'center', height: '48px', padding: '0 24px', background: '#2dd8b8', color: '#06120f', fontWeight: '700', borderRadius: '4px'}}>
        Retour à l'accueil
      </Link>
    </main>
  );
}
