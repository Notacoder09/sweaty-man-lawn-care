import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | Sweaty Man Lawn Care',
  description: 'Learn about Sweaty Man Lawn Care - 5+ years of hardworking, local lawn care and landscaping services in Austell, GA. 4.5 stars, 57 Google reviews.',
};

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-50 to-green-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Sweaty Man Lawn Care
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Hardworking, local, no-BS lawn care and landscaping
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
                <p className="text-gray-700 mb-4 text-lg">
                  Sweaty Man Lawn Care has been serving the greater Atlanta area for over 5 years. We started with a simple mission: provide honest, hardworking lawn care services without the corporate fluff.
                </p>
                <p className="text-gray-700 mb-4 text-lg">
                  Our name says it all—we're not afraid to work hard and get our hands dirty. We show up, do the job right, and treat your property like it's our own.
                </p>
                <p className="text-gray-700 text-lg">
                  What sets us apart? We're local, we're reliable, and we care about the results. No fancy sales pitches, just quality work at fair prices.
                </p>
              </div>
              <div className="relative h-80 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80"
                  alt="Professional lawn care service"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-8 md:p-12 mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Why Choose Us?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">5+ Years Experience</h3>
                  <p className="text-gray-700">
                    We've been in business long enough to know what works and what doesn't. Experience matters when it comes to lawn care.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">4.5 Star Rating</h3>
                  <p className="text-gray-700">
                    With 57 Google reviews and a 4.5-star rating, our customers trust us to deliver quality service every time.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Local & Reliable</h3>
                  <p className="text-gray-700">
                    Based in Austell, GA, we're your neighbors. We understand the local climate, soil, and what works best in our area.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">No-BS Approach</h3>
                  <p className="text-gray-700">
                    Straightforward pricing, honest communication, and quality work. That's our promise.
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Service Area</h2>
              <p className="text-gray-700 text-lg text-center mb-8">
                We proudly serve the following communities and surrounding areas:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <div className="font-semibold text-gray-900">Austell</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <div className="font-semibold text-gray-900">Mableton</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <div className="font-semibold text-gray-900">Marietta</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <div className="font-semibold text-gray-900">Smyrna</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <div className="font-semibold text-gray-900">Douglasville</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <div className="font-semibold text-gray-900">Greater Atlanta</div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Work With Us?</h2>
              <p className="text-gray-700 text-lg mb-8">
                Get in touch for a free quote. We'll respond quickly and give you honest pricing.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors text-center"
                >
                  Get Free Quote
                </Link>
                <a
                  href="tel:4044379417"
                  className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition-colors text-center"
                >
                  Call (404) 437-9417
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
