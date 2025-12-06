import Link from 'next/link';

export default function Nav() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between">
        <Link href="/" className="font-bold text-xl">
          Disha
        </Link>
        <div className="space-x-4">
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/consultants">Consultants</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <Link href="/auth/login">
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              Login
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
