import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Reel {
    id: number;
    creator: string;
    avatar: string;
    title: string;
    views: string;
    category?: string;
    thumbnail?: string; // For search results
    image?: string; // For home feed
    isVideo?: boolean;
    likes: number;
    comments: number;
    description?: string;
    videoUrl?: string; // In a real app, this would be the video source
}

export interface Post {
    id: number;
    type: string;
    author: string;
    avatar: string;
    role: string;
    time: string;
    content: string;
    image?: string;
    likes: number;
    comments: number;
    isVideo?: boolean;
}

interface AppState {
    likedReels: Set<number>;
    savedReels: Set<number>;
    posts: Post[];
    user: {
        name: string;
        avatar: string;
        role: string;
        headline: string;
        coverImage: string;
        location: string;
        connections: number;
        followers: number;
        profileType: string;
        careerGoal: string;
        about: string;
        skills: string[];
        experience: Array<{
            id: number;
            role: string;
            company: string;
            period: string;
            description: string;
        }>;
        education: Array<{
            id: number;
            degree: string;
            school: string;
            period: string;
            grade: string;
        }>;
    };
    updateProfile: (updates: Partial<AppState['user']>) => void;
    toggleLike: (reelId: number) => void;
    toggleSave: (reelId: number) => void;
    isLiked: (reelId: number) => boolean;
    isSaved: (reelId: number) => boolean;
    addPost: (post: Post) => void;
    // UI State
    isCreatePostOpen: boolean;
    openCreatePost: () => void;
    closeCreatePost: () => void;
}

// Helper to handle Set serialization for persistence
const storage = {
    getItem: (name: string) => {
        const str = localStorage.getItem(name);
        if (!str) return null;
        const { state } = JSON.parse(str);
        return {
            state: {
                ...state,
                likedReels: new Set(state.likedReels),
                savedReels: new Set(state.savedReels),
            },
        };
    },
    setItem: (name: string, value: any) => {
        const state = {
            ...value.state,
            likedReels: Array.from(value.state.likedReels),
            savedReels: Array.from(value.state.savedReels),
        };
        localStorage.setItem(name, JSON.stringify({ state }));
    },
    removeItem: (name: string) => localStorage.removeItem(name),
};

export const useAppStore = create<AppState>()(
    persist(
        (set, get) => ({
            likedReels: new Set<number>(),
            savedReels: new Set<number>(),
            posts: [
                {
                    id: 1,
                    type: 'achievement',
                    author: 'Sarah Chen',
                    avatar: 'https://i.pravatar.cc/150?img=10',
                    role: 'Full Stack Developer',
                    time: '2h ago',
                    content: 'Excited to share that I just completed my AWS Solutions Architect certification! 🎉 This journey taught me so much about cloud architecture and scalability.',
                    image: 'https://images.unsplash.com/photo-1762330910399-95caa55acf04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBjb3Vyc2UlMjBlZHVjYXRpb258ZW58MXx8fHwxNzY4MDM2MTI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
                    likes: 234,
                    comments: 45,
                },
                {
                    id: 2,
                    type: 'post',
                    author: 'Alex Rodriguez',
                    avatar: 'https://i.pravatar.cc/150?img=11',
                    role: 'Product Manager',
                    time: '5h ago',
                    content: 'Just wrapped up an amazing team brainstorming session. Innovation happens when diverse minds collaborate! 💡',
                    image: 'https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc2ODA3NDI4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
                    likes: 156,
                    comments: 28,
                },
                {
                    id: 3,
                    type: 'reel',
                    author: 'Emma Wilson',
                    avatar: 'https://i.pravatar.cc/150?img=12',
                    role: 'UX Designer',
                    time: '1d ago',
                    content: '5 UI trends that are dominating 2026 🎨',
                    image: 'https://images.unsplash.com/photo-1623715537851-8bc15aa8c145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc2ODAxNzk4NHww&ixlib=rb-4.1.0&q=80&w=1080',
                    likes: 892,
                    comments: 67,
                    isVideo: true,
                },
                {
                    id: 4,
                    type: 'post',
                    author: 'Michael Brown',
                    avatar: 'https://i.pravatar.cc/150?img=13',
                    role: 'Tech Lead at Microsoft',
                    time: '1d ago',
                    content: 'Sharing some insights from our latest system design workshop. Scalability is all about trade-offs and understanding your constraints.',
                    image: 'https://images.unsplash.com/photo-1623715537851-8bc15aa8c145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc2ODAxNzk4NHww&ixlib=rb-4.1.0&q=80&w=1080',
                    likes: 445,
                    comments: 62,
                },
                {
                    id: 5,
                    type: 'achievement',
                    author: 'Lisa Anderson',
                    avatar: 'https://i.pravatar.cc/150?img=14',
                    role: 'Startup Founder',
                    time: '2d ago',
                    content: 'We just closed our seed round! 🎉 Thank you to all our early believers and supporters. This is just the beginning of our journey.',
                    image: 'https://images.unsplash.com/photo-1590097520505-416422f07ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnRyZXByZW5ldXIlMjBzdGFydHVwJTIwb2ZmaWNlfGVufDF8fHx8MTc2ODEwODY0MXww&ixlib=rb-4.1.0&q=80&w=1080',
                    likes: 1234,
                    comments: 187,
                },
            ],
            user: {
                name: 'Alex Morgan',
                avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwxfHx8fDE3NjgwNTkzNDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
                role: 'Product Designer',
                headline: 'Aspiring Full Stack Developer | React & Node.js',
                coverImage: 'https://images.unsplash.com/photo-1623715537851-8bc15aa8c145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc2ODAxNzk4NHww&ixlib=rb-4.1.0&q=80&w=1080',
                location: 'San Francisco, CA',
                connections: 487,
                followers: 1234,
                profileType: 'Student',
                careerGoal: 'Actively looking for Full Stack Developer roles',
                about: 'Passionate developer with 2 years of experience building scalable web applications. Love solving complex problems and learning new technologies. Currently focused on React, TypeScript, and cloud architecture.',
                skills: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker', 'Git', 'REST APIs', 'GraphQL', 'Tailwind CSS'],
                experience: [
                    {
                        id: 1,
                        role: 'Frontend Developer Intern',
                        company: 'TechFlow',
                        period: 'Jun 2025 - Aug 2025',
                        description: 'Built responsive UI components using React and Tailwind CSS.'
                    },
                    {
                        id: 2,
                        role: 'Web Development Lead',
                        company: 'University Coding Club',
                        period: 'Sep 2024 - Present',
                        description: 'Mentoring 50+ students in web technologies.'
                    }
                ],
                education: [
                    {
                        id: 1,
                        degree: 'Bachelor of Computer Science',
                        school: 'Stanford University',
                        period: '2023 - 2027',
                        grade: '3.8 GPA'
                    },
                    {
                        id: 2,
                        degree: 'Full Stack Bootcamp',
                        school: 'Tech Academy',
                        period: 'Summer 2024',
                        grade: 'Certificate'
                    }
                ]
            },
            updateProfile: (updates) =>
                set((state) => ({
                    user: { ...state.user, ...updates },
                })),
            toggleLike: (reelId: number) =>
                set((state) => {
                    const newMsg = new Set(state.likedReels);
                    if (newMsg.has(reelId)) {
                        newMsg.delete(reelId);
                    } else {
                        newMsg.add(reelId);
                    }
                    return { likedReels: newMsg };
                }),
            toggleSave: (reelId: number) =>
                set((state) => {
                    const newSaved = new Set(state.savedReels);
                    if (newSaved.has(reelId)) {
                        newSaved.delete(reelId);
                    } else {
                        newSaved.add(reelId);
                    }
                    return { savedReels: newSaved };
                }),
            isLiked: (reelId: number) => get().likedReels.has(reelId),
            isSaved: (reelId: number) => get().savedReels.has(reelId),
            addPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),

            // UI State Implementation
            isCreatePostOpen: false,
            openCreatePost: () => set({ isCreatePostOpen: true }),
            closeCreatePost: () => set({ isCreatePostOpen: false }),
        }),
        {
            name: 'gronxt-storage',
            storage: storage as any,
        }
    )
);
