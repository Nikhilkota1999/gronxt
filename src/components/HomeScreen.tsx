import { useNavigate } from 'react-router-dom';
import { Heart, Plus, Bookmark, MessageCircle, Share2, MoreHorizontal, Bell } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

const stories = [
  { id: 1, name: 'Sarah', badge: '🎓', type: 'Certification', avatar: 'https://i.pravatar.cc/150?img=1' },
  { id: 2, name: 'Alex', badge: '🚀', type: 'New Job', avatar: 'https://i.pravatar.cc/150?img=2' },
  { id: 3, name: 'Emma', badge: '💼', type: 'Promotion', avatar: 'https://i.pravatar.cc/150?img=3' },
  { id: 4, name: 'Mike', badge: '📱', type: 'Project', avatar: 'https://i.pravatar.cc/150?img=4' },
  { id: 5, name: 'Lisa', badge: '🎯', type: 'Achievement', avatar: 'https://i.pravatar.cc/150?img=5' },
  { id: 6, name: 'John', badge: '📚', type: 'Course', avatar: 'https://i.pravatar.cc/150?img=6' },
  { id: 7, name: 'Rachel', badge: '🏆', type: 'Award', avatar: 'https://i.pravatar.cc/150?img=7' },
  { id: 8, name: 'David', badge: '💡', type: 'Startup', avatar: 'https://i.pravatar.cc/150?img=8' },
];



export function HomeScreen() {
  const navigate = useNavigate();
  const { posts } = useAppStore();
  return (
    <div className="h-full flex flex-col md:flex-row bg-white">
      {/* Main Feed - Center */}
      <div className="flex-1 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-10 px-4 md:px-6 py-3 md:py-4">
          <div className="max-w-2xl mx-auto text-center relative flex items-center justify-center">
            <h2 className="text-2xl md:text-3xl font-black tracking-tight">
              <span className="text-blue-600">Gro</span>
              <span className="text-purple-600">NxtWay</span>
            </h2>
            <button
              onClick={() => navigate('/notifications')}
              className="md:hidden absolute right-0 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Bell className="w-6 h-6 text-gray-700" />
              <span className="absolute top-1.5 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </div>

        {/* Stories Row */}
        <div className="border-b border-gray-100 px-4 md:px-6 py-4 md:py-6 bg-white">
          <div className="max-w-2xl mx-auto">
            <div className="flex gap-3 md:gap-4 overflow-x-auto scrollbar-hide">
              {/* Add Your Story */}
              <div className="flex flex-col items-center gap-2 min-w-fit cursor-pointer">
                <div className="relative">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-gray-200 to-gray-100 flex items-center justify-center hover:scale-105 transition-transform">
                    <Plus className="w-6 h-6 md:w-7 md:h-7 text-gray-600" />
                  </div>
                </div>
                <span className="text-xs text-gray-600 font-medium">Your Story</span>
              </div>

              {/* Stories */}
              {stories.map((story) => (
                <div key={story.id} className="flex flex-col items-center gap-2 min-w-fit cursor-pointer group">
                  <div className="relative">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 p-0.5 group-hover:scale-105 transition-transform">
                      <div className="w-full h-full rounded-full bg-white p-0.5">
                        <img
                          src={story.avatar}
                          alt={story.name}
                          className="w-full h-full rounded-full object-cover"
                        />
                      </div>
                    </div>
                    <div className="absolute -bottom-1 -right-1 text-base md:text-xl">{story.badge}</div>
                  </div>
                  <span className="text-xs text-gray-600 text-center font-medium max-w-[64px] md:max-w-[80px] truncate">
                    {story.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Feed */}
        <div className="px-4 md:px-6 py-3 md:py-4">
          <div className="max-w-2xl mx-auto space-y-3 md:space-y-4">
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-xl md:rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                {/* Post Header */}
                <div className="flex items-center justify-between px-4 md:px-6 py-3 md:py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={post.avatar}
                      alt={post.author}
                      className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-sm md:text-base text-gray-900">{post.author}</p>
                      <p className="text-xs md:text-sm text-gray-500">{post.role} • {post.time}</p>
                    </div>
                  </div>
                  <button className="hover:bg-gray-100 p-2 rounded-full transition-colors">
                    <MoreHorizontal className="w-5 h-5 text-gray-600" />
                  </button>
                </div>

                {/* Post Content */}
                <div className="px-4 md:px-6 pb-3">
                  <p className="text-sm md:text-base text-gray-800 leading-relaxed">{post.content}</p>
                </div>

                {/* Post Image/Video */}
                {post.image && (
                  <div className="relative">
                    <img
                      src={post.image}
                      alt="Post content"
                      className="w-full aspect-video object-cover"
                    />
                    {post.isVideo && (
                      <div
                        onClick={() => navigate(`/reels/${post.id}`)}
                        className="absolute inset-0 flex items-center justify-center cursor-pointer"
                      >
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                          <div className="w-0 h-0 border-l-[12px] md:border-l-[16px] border-l-gray-800 border-y-[8px] md:border-y-[10px] border-y-transparent ml-1" />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Post Actions */}
                <div className="px-4 md:px-6 py-3 md:py-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 md:gap-6">
                      <button className="flex items-center gap-2 group">
                        <Heart className="w-5 h-5 md:w-6 md:h-6 text-gray-600 group-hover:text-red-500 transition-colors" />
                        <span className="text-xs md:text-sm font-medium text-gray-700">{post.likes}</span>
                      </button>
                      <button className="flex items-center gap-2 group">
                        <MessageCircle className="w-5 h-5 md:w-6 md:h-6 text-gray-600 group-hover:text-blue-500 transition-colors" />
                        <span className="text-xs md:text-sm font-medium text-gray-700">{post.comments}</span>
                      </button>
                      <button className="group">
                        <Share2 className="w-5 h-5 md:w-6 md:h-6 text-gray-600 group-hover:text-green-500 transition-colors" />
                      </button>
                    </div>
                    <button>
                      <Bookmark className="w-5 h-5 md:w-6 md:h-6 text-gray-600 hover:text-blue-600 transition-colors" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Sidebar - Suggestions (Desktop Only) */}
      <aside className="hidden lg:block w-80 border-l border-gray-200 overflow-y-auto bg-gray-50">
        <div className="p-6">
          {/* Community Requests */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Connection Requests</h3>
              <Heart className="w-5 h-5 text-blue-600" />
            </div>
            <div className="space-y-3">
              {[
                { name: 'David Kim', role: 'Senior SWE at Google', avatar: 'https://i.pravatar.cc/150?img=20' },
                { name: 'Rachel Green', role: 'Product Designer', avatar: 'https://i.pravatar.cc/150?img=21' },
                { name: 'James Wilson', role: 'Tech Lead at Meta', avatar: 'https://i.pravatar.cc/150?img=22' },
              ].map((person, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <img src={person.avatar} alt={person.name} className="w-10 h-10 rounded-full object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{person.name}</p>
                    <p className="text-xs text-gray-500 truncate">{person.role}</p>
                  </div>
                  <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded-lg hover:bg-blue-700 transition-colors">
                    Accept
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Trending Topics */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-4">Trending Topics</h3>
            <div className="space-y-3">
              {[
                { tag: '#FullStackDev', posts: '12.5K posts' },
                { tag: '#SystemDesign', posts: '8.3K posts' },
                { tag: '#ReactJS', posts: '15.2K posts' },
                { tag: '#StartupLife', posts: '6.7K posts' },
                { tag: '#CloudComputing', posts: '9.1K posts' },
              ].map((topic, idx) => (
                <div key={idx} className="flex items-center justify-between hover:bg-gray-50 p-2 rounded-lg cursor-pointer transition-colors">
                  <div>
                    <p className="font-semibold text-sm text-blue-600">{topic.tag}</p>
                    <p className="text-xs text-gray-500">{topic.posts}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}