import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Service Area | Sweaty Man Lawn Care',
  description: 'Serving Austell, Mableton, Marietta, Smyrna, Douglasville, and greater Atlanta area with professional lawn care and landscaping services.',
};

export default function ServiceArea() {
  const cities = [
    'Austell',
    'Mableton',
    'Marietta',
    'Smyrna',
    'Douglasville',
    'Acworth',
    'Powder Springs',
    'Lithia Springs',
    'Villa Rica',
    'Hiram',
    'Dallas',
    'Kennesaw',
    'Greater Atlanta Metro',
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-50 to-green-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Service Area
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Serving the greater Atlanta area with professional lawn care and landscaping services
          </p>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-gray-100 rounded-lg overflow-hidden shadow-lg mb-12" style={{ height: '500px' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3310.5!2d-84.6!3d33.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDQ4JzAwLjAiTiA4NMKwMzYnMDAuMCJX!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sweaty Man Lawn Care Service Area"
              />
            </div>

            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                We Serve These Communities
              </h2>
              <p className="text-xl text-gray-700">
                Based in Austell, GA, we're proud to serve homeowners and businesses throughout the greater Atlanta area.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
              {cities.map((city) => (
                <div
                  key={city}
                  className="bg-green-50 rounded-lg p-4 text-center hover:bg-green-100 transition-colors"
                >
                  <div className="font-semibold text-gray-900">{city}</div>
                </div>
              ))}
            </div>

            <div className="bg-gray-50 rounded-lg p-8 md:p-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                Not Sure If We Service Your Area?
              </h3>
              <p className="text-gray-700 text-lg text-center mb-6">
                Give us a call or request a quote. We're always expanding our service area and may be able to help even if you're outside our primary coverage zone.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors text-center"
                >
                  Request Quote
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

      {/* Address */}
      <section className="py-12 bg-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Location</h3>
          <p className="text-gray-700">
            750 Six Flags Rd LOT 318, Austell, GA 30168
          </p>
        </div>
      </section>
    </div>
  );
}
