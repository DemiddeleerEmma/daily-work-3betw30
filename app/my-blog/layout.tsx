import Link from "next/link";

export default function BlogLayout({ children }: LayoutProps<"/my-blog">) {
  return (
    <main className="min-h-screen bg-gray-950 px-4 py-12 text-gray-100">
      <div className="mx-auto max-w-4xl">
        <header className="mb-10 text-center">
          <h1 className="text-5xl font-extrabold tracking-tight">
            <Link
              href="/my-blog"
              className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
            >
              Mon blog
            </Link>
          </h1>
        </header>
        {children}
      </div>
    </main>
  );
}
