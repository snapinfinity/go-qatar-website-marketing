import type { Metadata } from "next";
import Link from "next/link";
import OpenApp from "@/components/ui/OpenApp";

// A dish someone shared from the Go Qatar app. With the app installed the phone opens
// it there and this page never loads; without it, this page shows the dish and sends
// the person to their store. The app opens the same dish after it's installed.
const API = "https://goqatar-api-764248042272.me-central1.run.app/api/v1/food";

type Post = {
  id: string;
  dish_name: string;
  rating: number;
  price_qar: number | null;
  note: string;
  photo_url: string;
  status: string;
  restaurant: { name: string };
  author: { name: string };
};

async function getPost(id: string): Promise<Post | null> {
  if (!/^[a-f0-9]{24}$/.test(id)) return null;
  try {
    const r = await fetch(`${API}/posts/${id}`, { next: { revalidate: 300 } });
    if (!r.ok) return null;
    const p = (await r.json()).data as Post;
    return p?.status === "published" ? p : null; // one still being checked isn't shown
  } catch {
    return null;
  }
}

const stars = (n: number) => "★".repeat(n) + "☆".repeat(5 - n);
const price = (p: Post) => (p.price_qar ? ` · QAR ${p.price_qar % 1 ? p.price_qar.toFixed(2) : p.price_qar}` : "");

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = await getPost(id);
  if (!p) {
    return {
      title: "Food in Qatar — Go Qatar",
      description: "Real dishes, real photos, rated by people in Qatar. On the Go Qatar app.",
      robots: { index: false },
    };
  }
  const title = `${p.dish_name} at ${p.restaurant.name}`;
  const description = `${stars(p.rating)}${price(p)}${p.note ? ` · ${p.note.split("\n")[0]}` : ""}`;
  return {
    title: `${title} — Go Qatar`,
    description,
    alternates: { canonical: `/food/${id}` },
    openGraph: { title, description, url: `/food/${id}`, type: "article", images: [{ url: p.photo_url, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [p.photo_url] },
  };
}

export default async function FoodPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = await getPost(id);
  return (
    <main className="min-h-screen bg-background text-white flex flex-col items-center px-5 py-10">
      <Link href="/" className="text-brand-light font-semibold tracking-wide mb-8">
        Go Qatar
      </Link>
      <div className="w-full max-w-md">
        {p ? (
          <article className="rounded-3xl overflow-hidden bg-surface border border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element -- a photo from the app's storage */}
            <img src={p.photo_url} alt={`${p.dish_name} at ${p.restaurant.name}`} className="w-full aspect-square object-cover" />
            <div className="p-5">
              <h1 className="text-2xl font-extrabold leading-tight">{p.dish_name}</h1>
              <p className="text-white/70 mt-1">at {p.restaurant.name}</p>
              <p className="mt-3 text-brand-light text-xl tracking-wider" aria-label={`${p.rating} out of 5 stars`}>
                {stars(p.rating)}
                <span className="text-white/70 text-base tracking-normal">{price(p)}</span>
              </p>
              {p.note && <p className="mt-3 text-white/85 whitespace-pre-line">{p.note}</p>}
              {p.author?.name && <p className="mt-4 text-sm text-white/50">Shared by {p.author.name}</p>}
            </div>
          </article>
        ) : (
          <div className="rounded-3xl bg-surface border border-white/10 p-6 text-center">
            <h1 className="text-2xl font-extrabold">Food in Qatar</h1>
            <p className="mt-2 text-white/70">
              Real dishes and real photos, rated by people in Qatar. See what to eat and where, in the Go Qatar app.
            </p>
          </div>
        )}
        <OpenApp path={`/food/${id}`} visit={/^[a-f0-9]{24}$/.test(id) ? `${API}/links/${id}/visit` : undefined} />
      </div>
    </main>
  );
}
