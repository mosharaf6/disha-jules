import Image from 'next/image';
import AvailabilityCalendar from '@/components/ui/AvailabilityCalendar';

const mockMentor = {
  id: '1',
  name: 'Jane Doe',
  university: 'Harvard University',
  country: 'USA',
  tags: ['Scholarship', 'Visa', 'SOP'],
  bio: 'Expert in navigating the US university application process. I specialize in helping students craft compelling personal statements and secure scholarships.',
  hourlyPrice: 75,
  languages: ['English', 'Bengali'],
  profileImageURL: 'https://via.placeholder.com/150',
};

export default function MentorProfilePage({ params }: { params: { id: string } }) {
  // In a real app, you would fetch mentor data based on params.id
  const mentor = mockMentor;

  return (
    <div className="container mx-auto py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="border rounded-lg p-6 shadow-lg text-center">
            <div className="w-40 h-40 relative mx-auto mb-4">
              <Image
                src={mentor.profileImageURL}
                alt={`${mentor.name}'s profile picture`}
                layout="fill"
                className="rounded-full object-cover"
              />
            </div>
            <h1 className="text-3xl font-bold">{mentor.name}</h1>
            <p className="text-gray-600 text-lg">{mentor.university}, {mentor.country}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {mentor.tags.map((tag) => (
                <span key={tag} className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-2xl font-bold">${mentor.hourlyPrice}/hr</p>
              <button className="mt-4 w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg">
                Book a Session
              </button>
            </div>
          </div>
        </div>
        <div className="md:col-span-2">
          <div className="border rounded-lg p-6 shadow-lg">
            <h2 className="text-2xl font-bold mb-4">About Me</h2>
            <p className="text-gray-700 leading-relaxed">{mentor.bio}</p>
            <h2 className="text-2xl font-bold mt-8 mb-4">Languages</h2>
            <p className="text-gray-700">{mentor.languages.join(', ')}</p>
          </div>
          <div className="mt-8">
            <AvailabilityCalendar />
          </div>
        </div>
      </div>
    </div>
  );
}
