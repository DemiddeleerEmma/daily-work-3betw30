export function Footer() {
  return (
    <nav className="bg-emerald-500 text-cyan-50 p-4">
      <ul className="flex space-x-4 container mx-auto justify-center">
        <li>
          <a href="tel:+32499844479" className="hover:underline">
            (+32) 499 84 44 79
          </a>
        </li>
        <li>
          <a href="mailto:emma@demiddeleer.be" className="hover:underline">
            emma@demiddeleer.be
          </a>
        </li>

        <li>All rights reserved.</li>
      </ul>
    </nav>
  );
}
