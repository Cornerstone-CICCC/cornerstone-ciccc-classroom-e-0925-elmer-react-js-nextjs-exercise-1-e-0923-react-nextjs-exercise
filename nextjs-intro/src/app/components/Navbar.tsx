import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-pink-500 text-white p-4">
      <ul className="flex gap-6 justify-center">
        <li>
          <Link href="/">Home</Link>
        </li>

        <li>
          <Link href="/about">About</Link>
        </li>

        <li>
          <Link href="/services">Services</Link>
        </li>

        <li>
          <Link href="/contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
}