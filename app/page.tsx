import Image from 'next/image';
import Link from 'next/link';
import LeadForm from '@/components/LeadForm';

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section with Split Layout */}
      <section className="relative min-h-screen flex">
        {/* Left Side - Background Image with Overlay Content */}
        <div className="relative w-full md:w-[60%] min-h-screen">
          <div className="absolute inset-0">
            <Image
              src="/images/lawn-clean.jpg"
              alt="Professional lawn care service"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40" />
          </div>
          <div className="relative z-10 h-full flex flex-col justify-center p-8 md:p-12 lg:p-16 text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Professional Lawn Care That Works Hard
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-xl">
              Serving Austell, Mableton, Marietta, Smyrna, Douglasville, and greater Atlanta for over 5 years. No BS, just results.
            </p>
            <div className="flex items-center space-x-2 mb-8">
              <span className="text-yellow-400 text-3xl">★★★★★</span>
              <span className="text-white text-lg">4.5 stars / 57 Google Reviews</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:4044379417"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors text-center"
              >
                Call (404) 437-9417
              </a>
            </div>
          </div>
        </div>

        {/* Right Side - Quote Form */}
        <div className="w-full md:w-[40%] bg-white flex items-center justify-center p-8 md:p-12">
          <div className="w-full max-w-md">
            <div className="mb-6">
              <a
                href="tel:4044379417"
                className="text-green-600 font-bold text-xl hover:text-green-700 block mb-2"
              >
                CALL US AT (404) 437-9417
              </a>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Request A Quote</h2>
            <LeadForm />
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to keep your yard looking its best
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Lawn Mowing</h3>
              <p className="text-gray-600">
                Regular, reliable mowing to keep your grass healthy and looking sharp.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🌿</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Weeding</h3>
              <p className="text-gray-600">
                Keep your beds and borders weed-free with professional weeding services.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🍂</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Pine Straw Laying</h3>
              <p className="text-gray-600">
                Fresh pine straw installation for a clean, natural look around trees and shrubs.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🧹</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Yard Cleanup</h3>
              <p className="text-gray-600">
                Complete yard cleanup including debris removal, leaf clearing, and more.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🌳</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Landscaping Installation</h3>
              <p className="text-gray-600">
                Custom landscape design and installation to transform your outdoor space.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">📅</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Recurring Maintenance</h3>
              <p className="text-gray-600">
                Set it and forget it with our recurring maintenance plans.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="text-green-600 font-semibold hover:text-green-700 text-lg"
            >
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Work
            </h2>
            <p className="text-xl text-gray-600">
              Real results for real customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative h-64 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/lawn-clean.jpg"
                alt="Freshly mowed green lawn"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/pine-straw.jpg"
                alt="Backyard with pine straw laid around trees and shrubs"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/images/landscaping-install.jpg"
                alt="Front yard bed install with dark mulch, shrubs, and ornamental grasses"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Sweaty Man Lawn Care?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-green-600 mb-2">5+</div>
              <div className="text-gray-700 font-semibold">Years in Business</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-green-600 mb-2">4.5</div>
              <div className="text-gray-700 font-semibold">Star Rating</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-green-600 mb-2">57</div>
              <div className="text-gray-700 font-semibold">Google Reviews</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-green-600 mb-2">100%</div>
              <div className="text-gray-700 font-semibold">Local & Hardworking</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
