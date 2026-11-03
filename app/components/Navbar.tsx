export function Navbar() {
  return (
    <nav className="bg-emerald-500 text-cyan-50 p-4 text-3xl">
      <ul className="flex space-x-10 container mx-auto justify-center">
        <a href="/my-first-page" className="text-cyan-50">
          My First Page
        </a>
        <a href="/cv-perso" className="text-cyan-50">
          Mon CV
        </a>
        <a href="/my-blog" className="text-cyan-50">
          Mon blog
        </a>
      </ul>
    </nav>
  );
}
