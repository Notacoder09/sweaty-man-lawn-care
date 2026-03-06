import Image from 'next/image';
import Link from 'next/link';
import LeadForm from '@/components/LeadForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services | Sweaty Man Lawn Care',
  description: 'Professional lawn care services including mowing, weeding, pine straw laying, yard cleanup, landscaping installation, and recurring maintenance plans in Austell, GA.',
};

export default function Services() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-50 to-green-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h1>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Professional lawn care and landscaping services for your home or business
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {/* Mowing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="relative h-80 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80"
                  alt="Professional lawn mowing"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Lawn Mowing</h2>
                <p className="text-gray-700 mb-4 text-lg">
                  Regular, reliable mowing is the foundation of a healthy, beautiful lawn. We use professional-grade equipment to ensure a clean, even cut every time.
                </p>
                <ul className="space-y-2 text-gray-700 mb-6">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Weekly, bi-weekly, or monthly schedules</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Proper mowing height for grass health</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Edging and trimming included</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Debris cleanup after each mow</span>
                  </li>
                </ul>
                <Link
                  href="/contact"
                  className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  Get Quote
                </Link>
              </div>
            </div>

            {/* Weeding */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="md:order-2 relative h-80 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&q=80"
                  alt="Weeding service"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="md:order-1">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Weeding</h2>
                <p className="text-gray-700 mb-4 text-lg">
                  Keep your flower beds, garden areas, and landscape borders looking pristine with our professional weeding services.
                </p>
                <ul className="space-y-2 text-gray-700 mb-6">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Hand-pulling and tool-based weeding</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Pre-emergent and post-emergent treatments</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Mulch bed maintenance</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Regular maintenance schedules available</span>
                  </li>
                </ul>
                <Link
                  href="/contact"
                  className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  Get Quote
                </Link>
              </div>
            </div>

            {/* Pine Straw */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="relative h-80 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/images/pine-straw.jpg"
                  alt="Pine straw laid around trees and shrubs"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Pine Straw Laying</h2>
                <p className="text-gray-700 mb-4 text-lg">
                  Fresh pine straw gives your landscape a clean, natural look while helping retain moisture and suppress weeds. We install it properly for maximum coverage and longevity.
                </p>
                <ul className="space-y-2 text-gray-700 mb-6">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Fresh, quality pine straw</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Proper depth and coverage</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Around trees, shrubs, and beds</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Seasonal refresh services</span>
                  </li>
                </ul>
                <Link
                  href="/contact"
                  className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  Get Quote
                </Link>
              </div>
            </div>

            {/* Yard Cleanup */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="md:order-2 relative h-80 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80"
                  alt="Yard cleanup service"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="md:order-1">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Yard Cleanup</h2>
                <p className="text-gray-700 mb-4 text-lg">
                  From seasonal leaf removal to complete yard makeovers, we handle all your cleanup needs. Get your property looking its best.
                </p>
                <ul className="space-y-2 text-gray-700 mb-6">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Leaf removal and disposal</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Debris and branch cleanup</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Overgrown vegetation removal</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>One-time or seasonal service</span>
                  </li>
                </ul>
                <Link
                  href="/contact"
                  className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  Get Quote
                </Link>
              </div>
            </div>

            {/* Landscaping Installation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="relative h-80 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/images/landscaping-install.jpg"
                  alt="Landscaping installation with mulch and shrubs"
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Landscaping Installation</h2>
                <p className="text-gray-700 mb-4 text-lg">
                  Transform your outdoor space with custom landscaping installations. From new beds to complete landscape redesigns, we bring your vision to life.
                </p>
                <ul className="space-y-2 text-gray-700 mb-6">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Custom bed design and installation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Shrub and tree planting</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Mulch and ground cover installation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Hardscaping consultation</span>
                  </li>
                </ul>
                <Link
                  href="/contact"
                  className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  Get Quote
                </Link>
              </div>
            </div>

            {/* Recurring Maintenance */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="md:order-2 relative h-80 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/images/lawn-clean.jpg"
                  alt="Well-maintained lawn"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="md:order-1">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Recurring Maintenance Plans</h2>
                <p className="text-gray-700 mb-4 text-lg">
                  Set it and forget it. Our recurring maintenance plans keep your yard looking great all year long without you lifting a finger.
                </p>
                <ul className="space-y-2 text-gray-700 mb-6">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Customized schedule to fit your needs</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Combination of mowing, weeding, and cleanup</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Priority scheduling</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Discounted rates for regular service</span>
                  </li>
                </ul>
                <Link
                  href="/contact"
                  className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  Get Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-green-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 text-green-50">
              Get a free quote for any of our services. We'll respond quickly with honest pricing.
            </p>
            <div className="bg-white rounded-lg p-8 max-w-md mx-auto">
              <LeadForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
