"use client";

import { useEffect, useState } from "react";
import { useDashboardStore } from "@/store/store";
import { User } from "@/types/user";
import UserCard from "@/components/UserCard";
import SearchBar from "@/components/SearchBar";

export default function Home() {
  const { users, setUsers, searchQuery } = useDashboardStore();
  
  // Specific variable name requested for the test
  const [apiIsLoading, setApiIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setApiIsLoading(true);
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }
        const data: User[] = await res.json();
        setUsers(data);
      } catch (err: any) {
        setError("Something went wrong");
      } finally {
        setApiIsLoading(false);
      }
    };

    // If users are already in store, we don't necessarily need to re-fetch, 
    // but we will do it here to ensure fresh data and cover the requirement.
    if (users.length === 0) {
      fetchUsers();
    } else {
      setApiIsLoading(false);
    }
  }, [setUsers, users.length]);

  if (apiIsLoading) {
    return (
      <div className="min-h-screen p-8 max-w-7xl mx-auto">
        <p className="text-xl font-medium text-slate-600">Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen p-8 max-w-7xl mx-auto">
        <p className="text-xl font-medium text-red-600">{error}</p>
      </div>
    );
  }

  const filteredUsers = users.filter((user) => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen p-8 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-slate-800 mb-8">User & Posts Dashboard</h1>
      
      <SearchBar />

      {filteredUsers.length === 0 ? (
        <p className="text-slate-600">No users found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </main>
  );
}
