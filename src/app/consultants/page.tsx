import MentorCard from '@/components/ui/MentorCard';

const mockMentors = [
  {
    id: '1',
    name: 'Jane Doe',
    university: 'Harvard University',
    country: 'USA',
    tags: ['Scholarship', 'Visa', 'SOP'],
    profileImageURL: 'https://via.placeholder.com/150',
  },
  {
    id: '2',
    name: 'John Smith',
    university: 'University of Oxford',
    country: 'UK',
    tags: ['Admissions', 'SOP', 'LOR'],
    profileImageURL: 'https://via.placeholder.com/150',
  },
  {
    id: '3',
    name: 'Emily White',
    university: 'University of Toronto',
    country: 'Canada',
    tags: ['Visa', 'Scholarship'],
    profileImageURL: 'https://via.placeholder.com/150',
  },
];

export default function ConsultantsPage() {
  return (
    <div>
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8">Find Your Mentor</h1>
          <div className="mb-8 p-4 border rounded-lg bg-white">
            <h3 className="text-lg font-semibold mb-4">Filter Mentors</h3>
            {/* Search and filter placeholders */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input type="text" placeholder="Search by name or university" className="p-2 border rounded" />
              <input type="text" placeholder="Country" className="p-2 border rounded" />
              <input type="text" placeholder="Tags (e.g., Visa, SOP)" className="p-2 border rounded" />
              <button className="bg-blue-500 text-white p-2 rounded">Search</button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockMentors.map((mentor) => (
              <MentorCard key={mentor.id} {...mentor} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
