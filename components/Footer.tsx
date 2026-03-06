import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Sweaty Man Lawn Care</h3>
            <p className="mb-4">
              Professional lawn care and landscaping services in the greater Atlanta area.
            </p>
            <p className="text-sm">
              750 Six Flags Rd LOT 318<br />
              Austell, GA 30168
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-green-400">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-green-400">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-green-400">
                  About
                </Link>
              </li>
              <li>
                <Link href="/service-area" className="hover:text-green-400">
                  Service Area
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-green-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
            <p className="mb-2">
              <a href="tel:4044379417" className="hover:text-green-400">
                (404) 437-9417
              </a>
            </p>
            <p className="text-sm mb-4">
              Serving Austell, Mableton, Marietta, Smyrna, Douglasville, and greater Atlanta
            </p>
            <div className="flex items-center space-x-2">
              <span className="text-yellow-400">★★★★★</span>
              <span className="text-sm">4.5 / 57 Google Reviews</span>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Sweaty Man Lawn Care. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
