import Link from "next/link";
import Image from "next/image";
import LocalizedText from "@/components/LocalizedText";
import { listPhotoKeys, presignGet } from "@/lib/system-storage";

export const dynamic = "force-dynamic";

// Home page ("/"). Only the first photo is needed for the hero; avoid calling
// our own API route, which lists and signs every photo for the gallery.
async function getFeaturePhoto(): Promise<string | null> {
  const demoPhoto = process.env.DEMO_PHOTO_URLS?.split(",")[0]?.trim();
  if (demoPhoto) return demoPhoto;

  if (!process.env.RUSTFS_ACCESS_KEY || !process.env.RUSTFS_SECRET_KEY) {
    return null;
  }

  try {
    const [key] = await listPhotoKeys();
    return key ? await presignGet(key) : null;
  } catch (error) {
    console.error("[home] failed to load featured photo:", error);
    return null;
  }
}

export default async function Home() {
  const feature = await getFeaturePhoto();

  return (
    <section className="relative overflow-hidden">
      {/* Decorative gradient orbs + grid */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="orb absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="orb absolute -right-16 top-10 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl" style={{ animationDelay: "1.5s" }} />
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(70%_60%_at_50%_30%,#000,transparent)]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-24 sm:py-32 lg:grid-cols-2">
        <div className="stagger">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-500">
            <LocalizedText text="Staff Engineer & Azure Architect" />
          </p>
          <h1 className="mt-3 text-5xl font-bold tracking-tight sm:text-7xl">
            <span className="text-gradient">Japnam Singh</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-zinc-600">
            <LocalizedText text="A Staff Engineer and Azure Architect with 10 years of software engineering experience. I design resilient cloud platforms, lead platform teams, and still love shipping code — this portfolio is one of them." />
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/projects" className="btn-primary">
              <LocalizedText text="View my projects" />
            </Link>
            <Link href="/contact" className="btn-ghost">
              <LocalizedText text="Get in touch" />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 text-sm">
            {[
              ["Certifications", "/certificates"],
              ["Photography", "/photography"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="rounded-full border border-zinc-200 bg-white/60 px-4 py-1.5 font-medium text-zinc-700 backdrop-blur transition-colors hover:border-blue-300 hover:text-blue-600"
              >
                <LocalizedText text={label} />
              </Link>
            ))}
          </div>
        </div>

        {/* Featured photo from the bucket */}
        <div className="stagger">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/60 shadow-2xl">
            {feature ? (
              <Image
                src={feature}
                alt="Featured photography by Japnam Singh"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-100 via-indigo-100 to-fuchsia-100 text-zinc-400">
                <LocalizedText text="Featured photo" />
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
