import { Suspense } from "react";
import Link from "next/link";
import { UserMenu } from "./UserMenu";

export function Navbar() {
  return (
    <nav className="bg-emerald-500 text-cyan-50 p-4 text-3xl">
      <ul className="flex space-x-10 container mx-auto justify-center items-center">
        <li>
          <Link href="/my-first-page" className="text-cyan-50">
            My First Page
          </Link>
        </li>
        <li>
          <Link href="/cv-perso" className="text-cyan-50">
            Mon CV
          </Link>
        </li>
        <li>
          <Link href="/my-blog" className="text-cyan-50">
            Mon blog
          </Link>
        </li>
        <li>
          {/* Lit le cookie : rendu à la requête, d'où le Suspense */}
          <Suspense fallback={null}>
            <UserMenu />
          </Suspense>
        </li>
      </ul>
    </nav>
  );
}
