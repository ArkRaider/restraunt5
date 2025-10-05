import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us | Magnificent Tandoor | Our Story & Team',
  description: 'Learn about Magnificent Tandoor\'s journey, our passion for authentic Indian cuisine, master chefs, and commitment to creating memorable dining experiences for families and food lovers.',
  keywords: ['about Magnificent Tandoor', 'Indian restaurant story', 'chef team', 'restaurant history', 'family dining'],
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-amber-800 via-orange-700 to-red-800 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070')",
            }}
          ></div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-amber-950/40 via-transparent to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-amber-50 mb-6">
            Our Story
          </h1>
          <p className="text-xl sm:text-2xl text-amber-100 max-w-3xl mx-auto">
            A journey of passion, tradition, and authentic flavors
          </p>
        </div>
      </section>

      {/* Main Story */}
      <section className="relative py-20 bg-gradient-to-br from-orange-100 via-amber-100 to-rose-100 overflow-hidden">
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-br from-amber-300 to-orange-400 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-tl from-rose-300 to-orange-400 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-amber-200 to-orange-300 rounded-full blur-2xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-amber-300/50 hover:shadow-2xl transition-shadow duration-300">
              <h2 className="text-4xl font-bold text-stone-900 mb-6">
                The Beginning of Magnificent Tandoor
              </h2>
              <p className="text-lg text-stone-700 mb-4 leading-relaxed">
                Founded in 2005, Magnificent Tandoor was born from a simple dream: to bring the authentic
                flavors of India to our community in a warm, welcoming environment. Our founder, Chef Rajesh
                Kumar, grew up in the vibrant streets of Delhi, where the aroma of spices and the sizzle
                of tandoor ovens filled the air.
              </p>
              <p className="text-lg text-stone-700 mb-4 leading-relaxed">
                After training under master chefs in renowned restaurants across India, Chef Rajesh brought
                his family's generations-old recipes and his passion for traditional cooking to create
                Magnificent Tandoor. What started as a small family-run establishment has grown into a
                beloved destination for authentic Indian cuisine.
              </p>
              <p className="text-lg text-stone-700 leading-relaxed">
                Today, we remain committed to our founding principles: using only the freshest ingredients,
                honoring traditional cooking methods, and treating every guest like family. Our kitchen is
                a place where heritage meets innovation, where time-honored recipes are lovingly prepared
                for a new generation of food lovers.
              </p>
            </div>
            <div className="relative h-96 lg:h-full min-h-[400px] rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/30 via-transparent to-orange-600/30 z-10"></div>
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?q=80&w=2070')",
                }}
              ></div>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <div className="bg-gradient-to-br from-white to-amber-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-amber-200/50">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4">Our Mission</h3>
              <p className="text-stone-700 leading-relaxed">
                To deliver an authentic Indian dining experience that celebrates the rich culinary heritage
                of India while creating a warm, family-friendly atmosphere where memories are made and
                traditions are shared. We strive to be more than just a restaurant – we aim to be a
                home away from home for our community.
              </p>
            </div>

            <div className="bg-gradient-to-br from-white to-orange-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-orange-200/50">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4">Our Vision</h3>
              <p className="text-stone-700 leading-relaxed">
                To become the most beloved Indian restaurant in the region, known for our unwavering
                commitment to quality, authenticity, and hospitality. We envision a future where every
                guest leaves not just satisfied, but inspired by the flavors, warmth, and cultural
                richness we share through our food.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="relative py-20 bg-gradient-to-br from-orange-100 via-amber-100 to-rose-100 overflow-hidden">
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-br from-rose-300 to-orange-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-gradient-to-tl from-amber-300 to-orange-400 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-gradient-to-br from-orange-200 to-amber-300 rounded-full blur-2xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-amber-200/50">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4">Authenticity</h3>
              <p className="text-stone-600">
                We honor traditional recipes and cooking methods, using authentic ingredients to bring
                you the true taste of India.
              </p>
            </div>

            <div className="text-center bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-orange-200/50">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4">Family Spirit</h3>
              <p className="text-stone-600">
                We treat every guest as part of our extended family, creating a warm, welcoming atmosphere
                for all ages and occasions.
              </p>
            </div>

            <div className="text-center bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-rose-200/50">
              <div className="w-20 h-20 bg-gradient-to-br from-rose-500 to-amber-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4">Excellence</h3>
              <p className="text-stone-600">
                From sourcing the finest ingredients to perfecting every dish, we are committed to
                excellence in everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="relative py-20 bg-gradient-to-br from-orange-100 via-amber-100 to-rose-100 overflow-hidden">
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 left-1/4 w-80 h-80 bg-gradient-to-br from-amber-300 to-orange-400 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-1/4 w-72 h-72 bg-gradient-to-tl from-rose-300 to-orange-400 rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 right-10 w-64 h-64 bg-gradient-to-br from-orange-200 to-rose-300 rounded-full blur-2xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">
              Meet Our Culinary Team
            </h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              The passionate chefs and staff who bring our vision to life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden bg-gradient-to-br from-amber-400 to-orange-600">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-2">Chef Rajesh Kumar</h3>
              <p className="text-amber-600 font-semibold mb-4">Founder & Head Chef</p>
              <p className="text-stone-600">
                With over 25 years of experience in Indian cuisine, Chef Rajesh brings passion and
                expertise to every dish, ensuring authentic flavors in everything we serve.
              </p>
            </div>

            <div className="text-center">
              <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden bg-gradient-to-br from-amber-400 to-orange-600">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-2">Chef Priya Sharma</h3>
              <p className="text-amber-600 font-semibold mb-4">Executive Sous Chef</p>
              <p className="text-stone-600">
                Trained in the finest culinary schools of Mumbai, Chef Priya specializes in tandoor
                cooking and brings creativity and precision to our kitchen.
              </p>
            </div>

            <div className="text-center">
              <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden bg-gradient-to-br from-amber-400 to-orange-600">
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-24 h-24 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-2">Chef Amir Patel</h3>
              <p className="text-amber-600 font-semibold mb-4">Pastry Chef</p>
              <p className="text-stone-600">
                Specializing in traditional Indian desserts, Chef Amir creates sweet masterpieces
                that perfectly complement our savory offerings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Restaurant Interior */}
      <section className="py-20 bg-gradient-to-br from-amber-900 via-orange-800 to-rose-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-amber-50 mb-4">
              Our Dining Experience
            </h2>
            <p className="text-xl text-amber-200 max-w-2xl mx-auto">
              A warm, inviting atmosphere that feels like home
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-900/40 via-transparent to-orange-800/40 z-10"></div>
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?q=80&w=2070')",
                }}
              ></div>
            </div>
            <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tl from-red-900/40 via-transparent to-amber-800/40 z-10"></div>
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?q=80&w=2070')",
                }}
              ></div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-amber-100 mb-8 max-w-3xl mx-auto">
              Our restaurant features traditional Indian decor blended with modern comfort, creating
              the perfect ambiance for intimate dinners, family celebrations, and special occasions.
              From our authentic tandoor oven visible from the dining area to our carefully curated
              music and lighting, every detail is designed to transport you to India.
            </p>
          </div>
        </div>
      </section>

      {/* Community & Awards */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50/50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-stone-900 mb-4">
              Community & Recognition
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-stone-900 mb-6">
                Giving Back to Our Community
              </h3>
              <p className="text-lg text-stone-700 mb-4 leading-relaxed">
                We believe in being active members of our community. Magnificent Tandoor regularly
                participates in local food drives, sponsors community events, and partners with
                local schools for cultural education programs.
              </p>
              <p className="text-lg text-stone-700 mb-4 leading-relaxed">
                We're proud supporters of local farmers and suppliers, sourcing ingredients from
                regional producers whenever possible to support sustainable practices and our
                local economy.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold text-stone-900 mb-6 text-center">
                Awards & Recognition
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-amber-500 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-stone-700">"Best Indian Restaurant" - City Food Awards 2023</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-amber-500 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-stone-700">"Excellence in Authentic Cuisine" - Culinary Institute 2022</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-amber-500 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-stone-700">"Readers' Choice Award" - Local Magazine 2021, 2022, 2023</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-amber-500 mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-stone-700">4.8/5 Stars - 1000+ Reviews on Google & Yelp</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-amber-600 via-orange-600 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Join Our Family?
          </h2>
          <p className="text-xl text-amber-50 mb-8 max-w-2xl mx-auto">
            Experience the warmth and flavors that have made us a community favorite
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/reservation"
              className="bg-white text-amber-600 hover:bg-amber-50 px-8 py-4 rounded-full text-lg font-bold transition-all shadow-xl hover:shadow-2xl"
            >
              Reserve Your Table
            </Link>
            <Link
              href="/menu"
              className="bg-white/10 backdrop-blur-sm border-2 border-white hover:bg-white hover:text-amber-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-xl hover:shadow-2xl"
            >
              View Our Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
