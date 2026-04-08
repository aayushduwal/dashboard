import Link from 'next/link';
import { User } from '@/types/user';

export default function UserCard({ user }: { user: User }) {
  return (
    <div className="border border-slate-200 rounded-lg p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
      <h2 className="text-xl font-bold text-slate-800 mb-2">{user.name}</h2>
      <div className="text-slate-600 mb-4 space-y-1">
        <p><span className="font-medium">Email:</span> {user.email}</p>
        <p><span className="font-medium">Company:</span> {user.company.name}</p>
      </div>
      <Link 
        href={`/users/${user.id}`}
        className="inline-block bg-blue-600 text-white px-4 py-2 rounded font-medium hover:bg-blue-700 transition-colors"
      >
        View Posts
      </Link>
    </div>
  );
}
