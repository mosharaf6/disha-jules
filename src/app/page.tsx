export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="text-center py-20 bg-blue-100">
        <h1 className="text-5xl font-bold text-gray-800">Find Your Mentor, Shape Your Future</h1>
        <p className="text-xl text-gray-600 mt-4">Connect with Bangladeshi students studying abroad for personalized mentorship.</p>
        <div className="mt-8 space-x-4">
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded">Find Mentors</button>
          <button className="bg-gray-700 hover:bg-gray-900 text-white font-bold py-3 px-6 rounded">Become a Mentor</button>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20">
        <h2 className="text-3xl font-bold text-center text-gray-800">How It Works</h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-2xl font-semibold">1. Find Your Mentor</h3>
            <p className="mt-2 text-gray-600">Browse our directory of verified mentors from top universities.</p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold">2. Book a Session</h3>
            <p className="mt-2 text-gray-600">Choose a time that works for you and book a one-on-one session.</p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold">3. Get Personalized Guidance</h3>
            <p className="mt-2 text-gray-600">Receive expert advice on everything from applications to scholarships.</p>
          </div>
        </div>
      </section>

      {/* Value Propositions Section */}
      <section className="py-20 bg-gray-50">
        <h2 className="text-3xl font-bold text-center text-gray-800">Why Choose Disha?</h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold">Expert Mentors</h3>
            <p className="mt-2 text-gray-600">Learn from the best. Our mentors are from top global universities.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold">Tailored Advice</h3>
            <p className="mt-2 text-gray-600">Get guidance that's specific to your goals and aspirations.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold">Flexible & Affordable</h3>
            <p className="mt-2 text-gray-600">Choose from a wide range of mentors and pricing options.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
