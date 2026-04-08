import { create } from 'zustand';
import { User, Post } from '@/types/user';

interface DashboardState {
  users: User[];
  posts: Post[];
  searchQuery: string;
  setUsers: (users: User[]) => void;
  setPosts: (posts: Post[]) => void;
  addPost: (post: Post) => void;
  setSearchQuery: (query: string) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  users: [],
  posts: [],
  searchQuery: "",
  setUsers: (users) => set({ users }),
  setPosts: (posts) => set({ posts }),
  addPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
}));
