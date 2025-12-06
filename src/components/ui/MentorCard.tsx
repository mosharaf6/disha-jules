import Image from 'next/image';
import Link from 'next/link';

interface MentorCardProps {
  id: string;
  name: string;
  university: string;
  country: string;
  tags: string[];
  profileImageURL?: string;
}

export default function MentorCard({ id, name, university, country, tags, profileImageURL }: MentorCardProps) {
  return (
    <div className="border rounded-lg p-4 shadow-md hover:shadow-xl transition-shadow">
      <div className="flex items-center space-x-4">
        <div className="w-24 h-24 relative">
          <Image
            src={profileImageURL || '/default-avatar.png'}
            alt={`${name}'s profile picture`}
            layout="fill"
            className="rounded-full object-cover"
          />
        </div>
        <div>
          <h3 className="text-xl font-bold">{name}</h3>
          <p className="text-gray-600">{university}, {country}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="bg-blue-100 text-blue-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="text-right mt-4">
        <Link href={`/consultant/${id}`}>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            View Profile
          </button>
        </Link>
      </div>
    </div>
  );
}
