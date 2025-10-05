import Link from 'next/link';
import Newsletter from './components/Newsletter';
import StatsCounter from './components/StatsCounter';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Multi-layer Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/85 via-orange-800/80 to-rose-900/85 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-amber-950/50 via-transparent to-transparent z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070')",
          }}
        ></div>

        {/* Hero Content */}
        <div className="relative z-20 text-center px-4 sm:px-6 lg:px-8 max-w-5xl">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-amber-50 mb-6 leading-tight">
            Welcome to<br />
            <span className="text-amber-400">Magnificent Tandoor</span>
          </h1>
          <p className="text-xl sm:text-2xl text-amber-100 mb-8 max-w-3xl mx-auto">
            Experience the authentic flavors of India in a warm, family-friendly atmosphere.
            Where tradition meets excellence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/reservation"
              className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-xl hover:shadow-2xl hover:scale-105 w-full sm:w-auto"
            >
              Reserve a Table
            </Link>
            <Link
              href="/menu"
              className="bg-white/10 backdrop-blur-sm border-2 border-amber-400 hover:bg-amber-400 text-amber-50 px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-xl hover:shadow-2xl hover:scale-105 w-full sm:w-auto"
            >
              View Menu
            </Link>
            <Link
              href="/contact"
              className="bg-white/10 backdrop-blur-sm border-2 border-white hover:bg-white hover:text-stone-900 text-amber-50 px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-xl hover:shadow-2xl hover:scale-105 w-full sm:w-auto"
            >
              Order Online
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
          <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 bg-gradient-to-br from-stone-50 via-amber-50/30 to-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-stone-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-stone-700 mb-4 leading-relaxed">
                At Magnificent Tandoor, we bring you the authentic taste of India through generations
                of culinary tradition. Our master chefs use age-old recipes and techniques, combined
                with the finest ingredients, to create unforgettable dining experiences.
              </p>
              <p className="text-lg text-stone-700 mb-6 leading-relaxed">
                From our signature tandoor-cooked dishes to our rich, aromatic curries, every meal
                is crafted with passion and care. We pride ourselves on creating a warm, welcoming
                atmosphere perfect for families, friends, and celebrations.
              </p>
              <Link
                href="/about"
                className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full font-semibold transition-all shadow-md hover:shadow-lg"
              >
                Learn More About Us
              </Link>
            </div>
            <div className="relative h-96 lg:h-full rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-600/20 via-transparent to-orange-500/20 z-10"></div>
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=2070')",
                }}
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-stone-900 mb-4">
              Signature Dishes
            </h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              Discover our most beloved creations, prepared with authentic spices and traditional techniques
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Dish 1 */}
            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div
                className="h-72 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-500"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=2070')",
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/95 via-orange-900/60 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Tandoori Chicken</h3>
                  <p className="text-amber-100">Marinated in yogurt and traditional spices, cooked to perfection in our clay oven</p>
                </div>
              </div>
            </div>

            {/* Dish 2 */}
            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div
                className="h-72 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-500"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=2070')",
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-red-900/95 via-orange-800/60 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Butter Chicken</h3>
                  <p className="text-amber-100">Tender chicken in a rich, creamy tomato sauce - our most requested dish</p>
                </div>
              </div>
            </div>

            {/* Dish 3 */}
            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div
                className="h-72 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-500"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=2070')",
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/95 via-amber-800/60 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Biryani</h3>
                  <p className="text-amber-100">Fragrant basmati rice layered with spiced meat or vegetables</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/menu"
              className="inline-block bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-md hover:shadow-lg hover:scale-105"
            >
              Explore Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50/40 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-stone-900 mb-4">
              Why Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4">Authentic Recipes</h3>
              <p className="text-stone-600">
                Traditional family recipes passed down through generations, bringing you genuine Indian flavors
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4">Family Friendly</h3>
              <p className="text-stone-600">
                Welcoming atmosphere perfect for families, with a diverse menu that appeals to all ages
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4">Fresh Ingredients</h3>
              <p className="text-stone-600">
                We source the finest, freshest ingredients daily to ensure exceptional quality in every dish
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-rose-700 via-orange-600 to-amber-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-amber-50">
              Numbers that speak for themselves
            </p>
          </div>
          <StatsCounter
            stats={[
              { end: 20, label: 'Years of Excellence', suffix: '+' },
              { end: 50000, label: 'Happy Customers', suffix: '+' },
              { end: 150, label: 'Authentic Dishes', suffix: '+' },
              { end: 4.9, label: 'Average Rating', prefix: '', suffix: '/5' },
            ]}
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-amber-900 via-orange-800 to-rose-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-amber-50 mb-4">
              What Our Guests Say
            </h2>
            <p className="text-xl text-amber-200">
              Don't just take our word for it
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-amber-800/90 to-orange-900/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-amber-600/20">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-amber-50 mb-6 italic">
                "The best Indian food I've had outside of India! The tandoori chicken is absolutely divine,
                and the service is impeccable. Highly recommend!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  SK
                </div>
                <div>
                  <p className="text-amber-100 font-semibold">Sarah K.</p>
                  <p className="text-amber-400 text-sm">Regular Customer</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-800/90 to-orange-900/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-amber-600/20">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-amber-50 mb-6 italic">
                "A wonderful family restaurant with a cozy atmosphere. The kids loved it, and the vegetarian
                options are fantastic. We'll definitely be back!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  MP
                </div>
                <div>
                  <p className="text-amber-100 font-semibold">Michael P.</p>
                  <p className="text-amber-400 text-sm">First-time Visitor</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-800/90 to-orange-900/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-amber-600/20">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-amber-50 mb-6 italic">
                "Exceptional food, warm hospitality, and authentic flavors. The biryani is out of this world.
                This is now my go-to spot for special occasions!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  PR
                </div>
                <div>
                  <p className="text-amber-100 font-semibold">Priya R.</p>
                  <p className="text-amber-400 text-sm">Food Enthusiast</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="py-16 bg-gradient-to-r from-orange-600 via-red-600 to-rose-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            🎉 Weekend Special: 20% Off on All Appetizers!
          </h2>
          <p className="text-xl text-orange-100 mb-6">
            Valid Friday through Sunday. Reserve your table now to enjoy this limited-time offer.
          </p>
          <Link
            href="/reservation"
            className="inline-block bg-white text-orange-600 hover:bg-orange-50 px-8 py-4 rounded-full text-lg font-bold transition-all shadow-xl hover:shadow-2xl"
          >
            Book Your Table Now
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </>
  );
}
