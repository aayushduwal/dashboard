"use client";

import { useState, useEffect } from "react";
import { Post } from "@/types/user";
import PostForm from "@/components/PostForm";

export default function PostsClient({ initialPosts, userId }: { initialPosts: Post[], userId: number }) {
  const [allPosts, setAllPosts] = useState<Post[]>(initialPosts);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 5;

  // Upon mounting, load local posts for this user and merge them
  useEffect(() => {
    const savedStr = localStorage.getItem("posts");
    if (savedStr) {
      const localPosts: Post[] = JSON.parse(savedStr);
      const userLocalPosts = localPosts.filter(p => p.userId === userId);
      
      // Combine local posts with fetched posts (avoiding duplicates if possible)
      // Usually local posts are at the top
      setAllPosts([...userLocalPosts, ...initialPosts]);
    } else {
      setAllPosts(initialPosts);
    }
  }, [initialPosts, userId]);

  const handleAddPost = (newPost: Post) => {
    setAllPosts([newPost, ...allPosts]);
  };

  // Pagination logic
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = allPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(allPosts.length / postsPerPage);

  return (
    <div>
      <PostForm userId={userId} onAdd={handleAddPost} />

      <h2 className="text-2xl font-bold text-slate-800 mb-4">User Posts</h2>
      
      <div className="space-y-4 mb-8">
        {currentPosts.length === 0 ? (
          <p className="text-slate-600">No posts available.</p>
        ) : (
          currentPosts.map((post) => (
            <div key={post.id} className="border border-slate-200 rounded p-4 bg-white">
              <h4 className="text-lg font-bold text-slate-800 mb-2">{post.title}</h4>
              <p className="text-slate-600">{post.body}</p>
            </div>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-4">
          <button 
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 border rounded disabled:opacity-50 hover:bg-slate-50"
          >
            Previous
          </button>
          <span className="text-slate-600">Page {currentPage} of {totalPages}</span>
          <button 
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 border rounded disabled:opacity-50 hover:bg-slate-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
