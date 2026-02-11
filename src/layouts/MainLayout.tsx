import { Home, BookOpen, Search, MessageCircle, User, Briefcase, Bell, LogOut, PlusSquare, Plus } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { CreatePostModal } from '../components/CreatePostModal';
import { useAppStore } from '../store/useAppStore';

export default function MainLayout() {
    const navigate = useNavigate();
    const location = useLocation();
    const [activeTab, setActiveTab] = useState('home');

    // Global UI State
    const { isCreatePostOpen, openCreatePost, closeCreatePost } = useAppStore();

    // Sync activeTab with current URL path
    useEffect(() => {
        const path = location.pathname;
        if (path === '/') setActiveTab('home');
        else if (path === '/jobs') setActiveTab('jobs');
        else if (path === '/courses') setActiveTab('courses');
        else if (path === '/search') setActiveTab('search');
        else if (path === '/notifications') setActiveTab('notifications');
        else if (path === '/messages') setActiveTab('messages');
        else if (path.startsWith('/profile')) setActiveTab('profile');
    }, [location]);

    const handleNavigation = (tab: string, path: string) => {
        setActiveTab(tab);
        navigate(path);
    };

    return (
        <div className="flex flex-col md:flex-row h-screen bg-gray-50">
            {/* Desktop Sidebar - Hidden on Mobile */}
            <aside className="hidden md:flex md:w-64 bg-white border-r border-gray-200 flex-col">
                {/* Logo */}
                <div className="p-6 border-b border-gray-200">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        GroNxtWay
                    </h1>
                    <p className="text-xs text-gray-500 mt-1">Professional Social Network</p>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4">
                    <button
                        onClick={openCreatePost}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl mb-6 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 transition-all active:scale-95"
                    >
                        <PlusSquare className="w-5 h-5" />
                        <span className="font-semibold">Create Post</span>
                    </button>

                    <button
                        onClick={() => handleNavigation('home', '/')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-colors ${activeTab === 'home'
                            ? 'bg-blue-50 text-blue-600'
                            : 'text-gray-700 hover:bg-gray-50'
                            }`}
                    >
                        <Home className={`w-5 h-5 ${activeTab === 'home' ? 'fill-blue-600' : ''}`} />
                        <span className="font-medium">Home</span>
                    </button>

                    <button
                        onClick={() => handleNavigation('jobs', '/jobs')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-colors ${activeTab === 'jobs'
                            ? 'bg-blue-50 text-blue-600'
                            : 'text-gray-700 hover:bg-gray-50'
                            }`}
                    >
                        <Briefcase className={`w-5 h-5 ${activeTab === 'jobs' ? 'fill-blue-600' : ''}`} />
                        <span className="font-medium">Jobs</span>
                    </button>

                    <button
                        onClick={() => handleNavigation('courses', '/courses')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-colors ${activeTab === 'courses'
                            ? 'bg-blue-50 text-blue-600'
                            : 'text-gray-700 hover:bg-gray-50'
                            }`}
                    >
                        <BookOpen className="w-5 h-5" />
                        <span className="font-medium">Courses</span>
                    </button>

                    <button
                        onClick={() => handleNavigation('search', '/search')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-colors ${activeTab === 'search'
                            ? 'bg-blue-50 text-blue-600'
                            : 'text-gray-700 hover:bg-gray-50'
                            }`}
                    >
                        <Search className="w-5 h-5" />
                        <span className="font-medium">Search</span>
                    </button>

                    <button
                        onClick={() => handleNavigation('notifications', '/notifications')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-colors ${activeTab === 'notifications'
                            ? 'bg-blue-50 text-blue-600'
                            : 'text-gray-700 hover:bg-gray-50'
                            }`}
                    >
                        <Bell className="w-5 h-5" />
                        <span className="font-medium">Notifications</span>
                    </button>

                    <button
                        onClick={() => handleNavigation('messages', '/messages')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-colors ${activeTab === 'messages'
                            ? 'bg-blue-50 text-blue-600'
                            : 'text-gray-700 hover:bg-gray-50'
                            }`}
                    >
                        <MessageCircle className="w-5 h-5" />
                        <span className="font-medium">Messages</span>
                    </button>

                    <button
                        onClick={() => handleNavigation('profile', '/profile')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-colors ${activeTab === 'profile'
                            ? 'bg-blue-50 text-blue-600'
                            : 'text-gray-700 hover:bg-gray-50'
                            }`}
                    >
                        <User className="w-5 h-5" />
                        <span className="font-medium">Profile</span>
                    </button>

                    <button
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 text-red-600 hover:bg-red-50 transition-colors mt-auto"
                    >
                        <LogOut className="w-5 h-5" />
                        <span className="font-medium">Logout</span>
                    </button>
                </nav>

                {/* User Profile at Bottom */}
                <div className="p-4 border-t border-gray-200">
                    <div className="flex items-center gap-3">
                        <img
                            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdHxlbnwxfHx8fDE3NjgwNTkzNDN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                            alt="User"
                            className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-gray-900 truncate">Alex Morgan</p>
                            <p className="text-xs text-gray-500 truncate">View Profile</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-hidden flex flex-col relative">
                <div className="flex-1 overflow-hidden">
                    <Outlet />
                </div>

                {/* Mobile Floating Action Button */}
                <button
                    onClick={openCreatePost}
                    className="md:hidden fixed bottom-20 right-4 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shadow-lg flex items-center justify-center text-white z-50 hover:scale-105 active:scale-95 transition-transform"
                >
                    <Plus className="w-7 h-7" />
                </button>

                {/* Mobile Bottom Navigation - Hidden on Desktop */}
                <nav className="md:hidden flex items-center justify-around bg-white border-t border-gray-200 px-2 py-2 safe-area-bottom z-40">
                    <button
                        onClick={() => handleNavigation('home', '/')}
                        className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${activeTab === 'home' ? 'text-blue-600' : 'text-gray-600'
                            }`}
                    >
                        <Home className={`w-6 h-6 ${activeTab === 'home' ? 'fill-blue-600' : ''}`} />
                        <span className="text-xs font-medium">Home</span>
                    </button>

                    <button
                        onClick={() => handleNavigation('jobs', '/jobs')}
                        className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${activeTab === 'jobs' ? 'text-blue-600' : 'text-gray-600'
                            }`}
                    >
                        <Briefcase className={`w-6 h-6 ${activeTab === 'jobs' ? 'fill-blue-600' : ''}`} />
                        <span className="text-xs font-medium">Jobs</span>
                    </button>

                    <button
                        onClick={() => handleNavigation('courses', '/courses')}
                        className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${activeTab === 'courses' ? 'text-blue-600' : 'text-gray-600'
                            }`}
                    >
                        <BookOpen className="w-6 h-6" />
                        <span className="text-xs font-medium">Courses</span>
                    </button>

                    <button
                        onClick={() => handleNavigation('search', '/search')}
                        className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${activeTab === 'search' ? 'text-blue-600' : 'text-gray-600'
                            }`}
                    >
                        <Search className="w-6 h-6" />
                        <span className="text-xs font-medium">Search</span>
                    </button>

                    <button
                        onClick={() => handleNavigation('messages', '/messages')}
                        className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${activeTab === 'messages' ? 'text-blue-600' : 'text-gray-600'
                            }`}
                    >
                        <MessageCircle className="w-6 h-6" />
                        <span className="text-xs font-medium">Messages</span>
                    </button>

                    <button
                        onClick={() => handleNavigation('profile', '/profile')}
                        className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${activeTab === 'profile' ? 'text-blue-600' : 'text-gray-600'
                            }`}
                    >
                        <User className="w-6 h-6" />
                        <span className="text-xs font-medium">Profile</span>
                    </button>
                </nav>
            </main>
            <CreatePostModal open={isCreatePostOpen} onOpenChange={(open) => !open && closeCreatePost()} />
        </div >
    );
}
