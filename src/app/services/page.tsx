export default function ServicesPage() {
  return (
    <div className="container mx-auto py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">Our Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 bg-white rounded-lg shadow-md">
          <h3 className="text-2xl font-semibold">SOP Review</h3>
          <p className="mt-2 text-gray-600">Get your Statement of Purpose reviewed by mentors who got into top universities.</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow-md">
          <h3 className="text-2xl font-semibold">Scholarship Guidance</h3>
          <p className="mt-2 text-gray-600">Learn how to find and apply for scholarships that can fund your education.</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow-md">
          <h3 className="text-2xl font-semibold">Visa Preparation</h3>
          <p className="mt-2 text-gray-600">Navigate the student visa process with confidence with help from experienced mentors.</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow-md">
          <h3 className="text-2xl font-semibold">University Selection</h3>
          <p className="mt-2 text-gray-600">Find the right university and program for you based on your profile and aspirations.</p>
        </div>
      </div>
    </div>
  );
}
