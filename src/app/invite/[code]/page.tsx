import type { Metadata } from "next";
import Link from "next/link";
import OpenApp from "@/components/ui/OpenApp";

// A friend's invite link from the Go Qatar app. With the app installed the phone opens
// it there and this page never loads; without it, this page shows who invited them,
// notes the visit so the app picks up the code once it's installed, and sends them to
// their store. The code is shown too, for the sign-in page's "Have a code?" box.
const API = "https://goqatar-api-764248042272.asia-south1.run.app/api/v1/referrals";

type Invite = { code: string; name: string };

// The site lowercases paths, so the code arrives in lowercase
const clean = (code: string) => code.replace(/[^a-z0-9]/gi, "").toUpperCase();

async function getInvite(raw: string): Promise<Invite | null> {
  const code = clean(raw);
  if (!/^[A-Z0-9]{4,12}$/.test(code)) return null;
  try {
    const r = await fetch(`${API}/codes/${code}`, { next: { revalidate: 300 } });
    if (!r.ok) return null;
    return (await r.json()).data as Invite;
  } catch {
    return null;
  }
}

const title = (i: Invite | null) => (i?.name ? `${i.name} invited you to Go Qatar` : "You're invited to Go Qatar");
const ABOUT = "Find any address from its blue plate, plus prayer times, the metro, news and food spots for life in Qatar.";

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const { code } = await params;
  const i = await getInvite(code);
  const t = title(i);
  return {
    title: `${t} — Go Qatar`,
    description: ABOUT,
    robots: { index: false }, // one person's link, not a page for search results
    alternates: { canonical: `/invite/${code}` },
    openGraph: { title: t, description: ABOUT, url: `/invite/${code}` },
    twitter: { card: "summary", title: t, description: ABOUT },
  };
}

export default async function InvitePage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const i = await getInvite(code);
  return (
    <main className="min-h-screen bg-background text-white flex flex-col items-center px-5 py-10">
      <Link href="/" className="text-brand-light font-semibold tracking-wide mb-8">
        Go Qatar
      </Link>
      <div className="w-full max-w-md">
        <div className="rounded-3xl bg-surface border border-white/10 p-6 text-center">
          <h1 className="text-2xl font-extrabold leading-tight">{title(i)}</h1>
          <p className="mt-2 text-white/70">{ABOUT}</p>
          {i ? (
            <div className="mt-5 rounded-2xl bg-panel px-4 py-3">
              <p className="text-sm text-white/50">Invite code</p>
              <p className="text-2xl font-bold tracking-[0.2em] text-brand-light select-all">{i.code}</p>
              <p className="mt-1 text-xs text-white/50">If the app doesn&apos;t pick it up, tap &ldquo;Have a code?&rdquo; when you sign in.</p>
            </div>
          ) : (
            <p className="mt-4 text-sm text-white/50">This invite link isn&apos;t valid any more, but the app is free to get.</p>
          )}
        </div>
        <OpenApp path={`/invite/${i?.code ?? clean(code)}`} visit={i ? `${API}/codes/${i.code}/visit` : undefined} />
      </div>
    </main>
  );
}
