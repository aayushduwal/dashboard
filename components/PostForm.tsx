"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { postSchema, PostFormData, Post } from "@/types/user";

export default function PostForm({ userId, onAdd }: { userId: number, onAdd: (post: Post) => void }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PostFormData>({
    resolver: zodResolver(postSchema),
  });

  const onSubmit = (data: PostFormData) => {
    // Generate a pseudo-random ID for the new post
    const newPost: Post = {
      id: Date.now(),
      userId,
      title: data.title,
      body: data.body,
    };

    onAdd(newPost);
    
    // Save to local storage
    const savedPostsStr = localStorage.getItem("posts");
    const savedPosts = savedPostsStr ? JSON.parse(savedPostsStr) : [];
    localStorage.setItem("posts", JSON.stringify([newPost, ...savedPosts]));

    reset();
  };

  return (
    <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 mb-8">
      <h3 className="text-xl font-semibold mb-4">Add New Post</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
          <input
            {...register("title")}
            className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Post title"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
          )}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Body</label>
          <textarea
            {...register("body")}
            rows={4}
            className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Post body..."
          />
          {errors.body && (
            <p className="text-red-500 text-sm mt-1">{errors.body.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-green-600 text-white px-4 py-2 rounded font-medium hover:bg-green-700 transition-colors disabled:opacity-50"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
