import { Search, TrendingUp, Users, Building2, Award, Lightbulb, Play, Activity, Stethoscope, Dna } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const categories = [
  { id: 1, name: 'Entrepreneurship', icon: Lightbulb, color: 'from-orange-500 to-red-500' },
  { id: 2, name: 'Tech Creators', icon: Users, color: 'from-blue-500 to-cyan-500' },
  { id: 3, name: 'Health & Science', icon: Activity, color: 'from-red-500 to-pink-500' },
  { id: 4, name: 'Investors', icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
  { id: 5, name: 'Companies', icon: Building2, color: 'from-purple-500 to-pink-500' },
  { id: 6, name: 'Career Guidance', icon: Award, color: 'from-yellow-500 to-orange-500' },
];

const reels = [
  {
    id: 1,
    creator: 'Sarah Tech',
    avatar: 'https://i.pravatar.cc/150?img=20',
    title: 'How I got into FAANG',
    views: '234K',
    category: 'Career Guidance',
    thumbnail: 'https://images.unsplash.com/photo-1595436222774-4b1cd819aada?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwZXJzb24lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjgwMDc4MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 2,
    creator: 'Startup Mike',
    avatar: 'https://i.pravatar.cc/150?img=21',
    title: 'Building a $1M SaaS',
    views: '567K',
    category: 'Entrepreneurship',
    thumbnail: 'https://images.unsplash.com/photo-1590097520505-416422f07ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnRyZXByZW5ldXIlMjBzdGFydHVwJTIwb2ZmaWNlfGVufDF8fHx8MTc2ODEwODY0MXww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 3,
    creator: 'Alex Investor',
    avatar: 'https://i.pravatar.cc/150?img=22',
    title: 'What VCs look for in 2026',
    views: '123K',
    category: 'Investors',
    thumbnail: 'https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc2ODA3NDI4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 4,
    creator: 'Emma Dev',
    avatar: 'https://i.pravatar.cc/150?img=23',
    title: 'React 19 new features',
    views: '890K',
    category: 'Tech Creators',
    thumbnail: 'https://images.unsplash.com/photo-1623715537851-8bc15aa8c145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc2ODAxNzk4NHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 5,
    creator: 'Tech Corp',
    avatar: 'https://i.pravatar.cc/150?img=24',
    title: 'Join our team!',
    views: '45K',
    category: 'Companies',
    thumbnail: 'https://images.unsplash.com/photo-1758518731027-78a22c8852ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2hpZXZlbWVudCUyMGNlbGVicmF0aW9uJTIwb2ZmaWNlfGVufDF8fHx8MTc2ODEwODY0Mnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 6,
    creator: 'Lisa Growth',
    avatar: 'https://i.pravatar.cc/150?img=25',
    title: 'Side hustle ideas for devs',
    views: '678K',
    category: 'Entrepreneurship',
    thumbnail: 'https://images.unsplash.com/photo-1759884248009-92c5e957708e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwbGVhcm5pbmclMjBjb2Rpbmd8ZW58MXx8fHwxNzY4MTA4NjQxfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 7,
    creator: 'Dr. Emily Wise',
    avatar: 'https://i.pravatar.cc/150?img=35',
    title: 'Future of CRISPR Tech 🧬',
    views: '1.2M',
    category: 'Health & Science',
    thumbnail: 'https://images.unsplash.com/photo-1579684385180-1eaill8e3e9c?auto=format&fit=crop&q=80&w=1080',
  },

];



export function SearchScreen() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<number | null>(null);

  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      {/* Search Header */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-10 px-4 md:px-8 py-3 md:py-4">
        <div className="max-w-6xl mx-auto">
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search people, creators, companies..."
              className="w-full pl-10 md:pl-12 pr-4 py-2.5 md:py-3 bg-gray-100 rounded-xl text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="px-4 md:px-8 py-4 md:py-6">
        <div className="max-w-6xl mx-auto">


          {/* Categories */}
          {searchQuery === '' && (
            <div className="mb-6 md:mb-8 hidden md:block">
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4">Explore by Category</h3>
              <div className="flex gap-2 md:gap-3 overflow-x-auto scrollbar-hide">
                {categories.map((category) => {
                  const Icon = category.icon;
                  const isActive = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(isActive ? null : category.id)}
                      className={`flex items-center gap-2 px-4 md:px-5 py-2.5 md:py-3 rounded-xl whitespace-nowrap transition-all ${isActive
                        ? 'bg-gradient-to-r ' + category.color + ' text-white shadow-lg scale-105'
                        : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                        }`}
                    >
                      <Icon className="w-4 h-4 md:w-5 md:h-5" />
                      <span className="text-sm md:text-base font-medium">{category.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Reels Feed */}
          {searchQuery === '' && (
            <div>
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4">Discover Content</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                {reels
                  .filter((reel) => !activeCategory || categories.find(c => c.id === activeCategory)?.name === reel.category)
                  .map((reel) => (
                    <div
                      key={reel.id}
                      onClick={() => navigate(`/reels/${reel.id}`)}
                      className="relative group cursor-pointer"
                    >
                      <div className="relative rounded-xl md:rounded-2xl overflow-hidden bg-black aspect-[9/16]">
                        <img
                          src={reel.thumbnail}
                          alt={reel.title}
                          className="w-full h-full object-cover opacity-90 group-hover:opacity-70 transition-opacity"
                        />

                        {/* Play Button Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-12 h-12 md:w-14 md:h-14 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/40 group-hover:scale-110 transition-all">
                            <Play className="w-6 h-6 md:w-7 md:h-7 text-white fill-white ml-0.5" />
                          </div>
                        </div>

                        {/* Content Info */}
                        <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                          <div className="flex items-center gap-2 mb-2">
                            <img
                              src={reel.avatar}
                              alt={reel.creator}
                              className="w-6 h-6 md:w-7 md:h-7 rounded-full border-2 border-white"
                            />
                            <span className="text-white text-xs font-medium">{reel.creator}</span>
                          </div>
                          <p className="text-white text-xs md:text-sm font-semibold line-clamp-2 mb-1">
                            {reel.title}
                          </p>
                          <p className="text-white/90 text-xs">{reel.views} views</p>
                        </div>

                        {/* Category Tag */}
                        <div className="absolute top-2 md:top-3 right-2 md:right-3">
                          <span className="px-2 md:px-2.5 py-1 bg-white/95 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-900">
                            {reel.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Search Results (when searching) */}
          {searchQuery !== '' && (
            <div className="text-center py-12 md:py-20">
              <Search className="w-12 h-12 md:w-16 md:h-16 text-gray-300 mx-auto mb-3 md:mb-4" />
              <p className="text-sm md:text-base text-gray-500">Start typing to search for people and content...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}