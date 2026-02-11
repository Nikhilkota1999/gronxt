import { Settings, Share2, Briefcase, GraduationCap, Target, Code, Sparkles, Award, MapPin, Calendar, Play, Grid3x3, Film, Trophy, Eye, CheckCircle, Star, Pen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import React, { useState } from 'react';



const domains = [
  { id: 1, name: 'Full Stack', color: 'bg-blue-100 text-blue-700 border-blue-300' },
  { id: 2, name: 'React', color: 'bg-cyan-100 text-cyan-700 border-cyan-300' },
  { id: 3, name: 'Node.js', color: 'bg-green-100 text-green-700 border-green-300' },
  { id: 4, name: 'Cloud', color: 'bg-purple-100 text-purple-700 border-purple-300' },
];



const reelsContent = [
  {
    id: 1,
    type: 'reel',
    thumbnail: 'https://images.unsplash.com/photo-1618422168439-4b03d3a05b15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBwcm9qZWN0JTIwc2hvd2Nhc2V8ZW58MXx8fHwxNzY4MTEwNjQ1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'E-commerce Platform Demo',
    views: '12K',
    duration: '0:58',
  },
  {
    id: 2,
    type: 'reel',
    thumbnail: 'https://images.unsplash.com/photo-1599592187465-6dc742367282?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwcGl0Y2glMjBwcmVzZW50YXRpb258ZW58MXx8fHwxNzY4MTEwNjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Building Real-time Chat',
    views: '8.5K',
    duration: '0:42',
  },
  {
    id: 3,
    type: 'reel',
    thumbnail: 'https://images.unsplash.com/photo-1623715537851-8bc15aa8c145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc2ODAxNzk4NHww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'System Design Explained',
    views: '15K',
    duration: '1:00',
  },
  {
    id: 4,
    type: 'reel',
    thumbnail: 'https://images.unsplash.com/photo-1759884248009-92c5e957708e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwbGVhcm5pbmclMjBjb2Rpbmd8ZW58MXx8fHwxNzY4MTA4NjQxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Docker Tutorial',
    views: '6.2K',
    duration: '0:35',
  },
  {
    id: 5,
    type: 'reel',
    thumbnail: 'https://images.unsplash.com/photo-1762330910399-95caa55acf04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBjb3Vyc2UlMjBlZHVjYXRpb258ZW58MXx8fHwxNzY4MDM2MTI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Code Review Tips',
    views: '9.1K',
    duration: '0:48',
  },
  {
    id: 6,
    type: 'reel',
    thumbnail: 'https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc2ODA3NDI4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'API Architecture',
    views: '11K',
    duration: '0:52',
  },
];

const achievements = [
  {
    id: 1,
    type: 'achievement',
    thumbnail: 'https://images.unsplash.com/photo-1766722906733-609eebf3b63a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNlcnRpZmljYXRlJTIwYXdhcmR8ZW58MXx8fHwxNzY4MTEwNjQ1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'AWS Certified',
    date: 'Dec 2025',
  },
  {
    id: 2,
    type: 'achievement',
    thumbnail: 'https://images.unsplash.com/photo-1762330910399-95caa55acf04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBjb3Vyc2UlMjBlZHVjYXRpb258ZW58MXx8fHwxNzY4MDM2MTI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'React Advanced Course',
    date: 'Nov 2025',
  },
  {
    id: 3,
    type: 'achievement',
    thumbnail: 'https://images.unsplash.com/photo-1758518731027-78a22c8852ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2hpZXZlbWVudCUyMGNlbGVicmF0aW9uJTIwb2ZmaWNlfGVufDF8fHx8MTc2ODEwODY0Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Hackathon Winner',
    date: 'Oct 2025',
  },
];

const staticExperience = [
  {
    id: 1,
    role: "Senior Full Stack Engineer",
    company: "TechFlow Systems",
    period: "Jan 2023 - Present",
    description: "Spearheaded the migration of legacy monolith to microservices, improving system scalability by 40%. Led a team of 6 developers in building high-performance React applications.",
    tags: ["React", "Node.js", "AWS", "System Design"],
  },
  {
    id: 2,
    role: "Frontend Developer",
    company: "Creative Pulse Agency",
    period: "Jun 2021 - Dec 2022",
    description: "Developed pixel-perfect, responsive user interfaces for over 15 client projects. Implemented complex animations and state management solutions using Redux.",
    tags: ["TypeScript", "Tailwind", "Next.js", "Figma"],
  },
  {
    id: 3,
    role: "Junior Web Developer",
    company: "StartUp Inc",
    period: "May 2020 - May 2021",
    description: "Collaborated with cross-functional teams to design and ship new features. Optimized frontend performance, achieving a 98/100 Lighthouse score.",
    tags: ["JavaScript", "HTML/CSS", "Performance"],
  }
];

const staticEducation = [
  {
    id: 1,
    school: "Stanford University",
    degree: "Master of Computer Science",
    period: "2019 - 2021",
    grade: "3.9 GPA",
  },
  {
    id: 2,
    school: "Indian Institute of Technology (IIT)",
    degree: "B.Tech in Computer Science",
    period: "2015 - 2019",
    grade: "9.2 CGPA",
  },
];

import { useAppStore } from '../store/useAppStore';

import { EditProfileScreen } from './EditProfileScreen';

export function ProfileScreen() {
  const navigate = useNavigate();
  const { user } = useAppStore();
  const [activeTab, setActiveTab] = useState<'reels' | 'posts' | 'achievements'>('reels');
  const [viewMode, setViewMode] = useState<'owner' | 'visitor'>('owner');
  const [showEditModal, setShowEditModal] = useState(false);

  const displayContent = activeTab === 'achievements' ? achievements : reelsContent;

  // Shim for coverImage which might be missing in older store versions but is in our interface
  const userProfile = {
    ...user,
    introVideoUrl: 'https://images.unsplash.com/photo-1659080907111-7c726e435a28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBncmFkdWF0ZSUyMHN0dWRlbnR8ZW58MXx8fHwxNzY4MTEwNjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    introVideoDuration: '0:45',
    introVideoViews: 1247,
    // Fallback for experience/education if they are missing in the store initially (persistence edge case)
    experience: user.experience || [],
    education: user.education || []
  };

  const handleEditVideo = (e: React.MouseEvent) => {
    e.stopPropagation();
    alert("Edit Video Intro functionality would go here.");
  };

  return (
    <div className="h-full overflow-y-auto bg-gray-50 relative">
      {/* View Mode Toggle */}
      <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 md:px-8 py-2 md:py-3 z-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 md:w-5 md:h-5" />
          <span className="text-xs md:text-sm font-medium">View Mode:</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('owner')}
            className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl text-xs md:text-sm font-medium transition-colors ${viewMode === 'owner' ? 'bg-white text-blue-600' : 'bg-white/20 text-white hover:bg-white/30'
              }`}
          >
            My View
          </button>
          <button
            onClick={() => setViewMode('visitor')}
            className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl text-xs md:text-sm font-medium transition-colors ${viewMode === 'visitor' ? 'bg-white text-blue-600' : 'bg-white/20 text-white hover:bg-white/30'
              }`}
          >
            Recruiter View
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pb-6 md:pb-8">
        {/* Cover & Header */}
        <div className="relative bg-white">
          <div className="h-32 md:h-64 bg-gradient-to-r from-blue-600 to-purple-600 relative overflow-hidden">
            <img
              src={userProfile.coverImage}
              alt="Cover"
              className="w-full h-full object-cover opacity-30"
            />
          </div>

          <div className="absolute top-2 md:top-4 right-4 md:right-8 flex gap-2 md:gap-3">
            <button className="px-3 md:px-4 py-1.5 md:py-2 bg-white/90 backdrop-blur-sm rounded-lg md:rounded-xl flex items-center gap-1.5 md:gap-2 shadow-md hover:bg-white transition-colors">
              <Share2 className="w-3.5 h-3.5 md:w-4 md:h-4 text-gray-700" />
              <span className="text-xs md:text-sm font-medium text-gray-700 hidden sm:inline">Share</span>
            </button>
            {viewMode === 'owner' && (
              <button
                onClick={() => navigate('/settings')}
                className="px-3 md:px-4 py-1.5 md:py-2 bg-white/90 backdrop-blur-sm rounded-lg md:rounded-xl flex items-center gap-1.5 md:gap-2 shadow-md hover:bg-white transition-colors"
              >
                <Settings className="w-3.5 h-3.5 md:w-4 md:h-4 text-gray-700" />
                <span className="text-xs md:text-sm font-medium text-gray-700 hidden sm:inline">Settings</span>
              </button>
            )}
          </div>

          <div className="px-4 md:px-8 pb-4 md:pb-6">
            <div className="flex flex-col md:flex-row gap-4 md:gap-8 -mt-12 md:-mt-20">
              <div className="relative mx-auto md:mx-0">
                <img
                  src={userProfile.avatar}
                  alt={userProfile.name}
                  className="w-24 h-24 md:w-40 md:h-40 rounded-xl md:rounded-2xl border-4 border-white shadow-xl object-cover"
                />
                <div className="absolute -bottom-1 -right-1 md:-bottom-2 md:-right-2 w-6 h-6 md:w-10 md:h-10 bg-green-500 border-4 border-white rounded-full" />
              </div>

              <div className="flex-1 pt-0 md:pt-24 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3 md:mb-4">
                  <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{userProfile.name}</h1>
                    <p className="text-sm md:text-lg text-gray-600 mb-2 md:mb-3">{userProfile.headline}</p>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 md:gap-4 text-xs md:text-sm text-gray-500 mb-3 md:mb-4">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        <span>{userProfile.location}</span>
                      </div>
                      <span className="hidden md:inline">•</span>
                      <span className="px-2.5 md:px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs md:text-sm font-medium">
                        {userProfile.profileType}
                      </span>
                    </div>
                  </div>

                  {viewMode === 'owner' ? (
                    <div className="flex gap-2 md:gap-3 justify-center md:justify-start">
                      <button
                        onClick={() => setShowEditModal(true)}
                        className="px-5 md:px-6 py-2 md:py-3 bg-blue-600 text-white rounded-lg md:rounded-xl text-sm md:text-base font-medium hover:bg-blue-700 transition-colors"
                      >
                        Edit Profile
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2 md:gap-3 justify-center md:justify-start">
                      <button className="px-5 md:px-6 py-2 md:py-3 bg-blue-600 text-white rounded-lg md:rounded-xl text-sm md:text-base font-medium hover:bg-blue-700 transition-colors">
                        Connect
                      </button>
                      <button className="px-5 md:px-6 py-2 md:py-3 border-2 border-blue-600 text-blue-600 rounded-lg md:rounded-xl text-sm md:text-base font-medium hover:bg-blue-50 transition-colors">
                        Message
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mb-3 md:mb-4 justify-center md:justify-start">
                  {domains.map((domain) => (
                    <span
                      key={domain.id}
                      className={`px-3 md:px-4 py-1.5 md:py-2 border text-xs md:text-sm font-medium rounded-lg md:rounded-xl ${domain.color}`}
                    >
                      {domain.name}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 md:gap-6 text-xs md:text-sm justify-center md:justify-start">
                  <div>
                    <span className="font-bold text-gray-900 text-base md:text-lg">{userProfile.connections}</span>
                    <span className="text-gray-500 ml-2">Connections</span>
                  </div>
                  <div>
                    <span className="font-bold text-gray-900 text-base md:text-lg">{userProfile.followers}</span>
                    <span className="text-gray-500 ml-2">Followers</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mt-4 md:mt-6 px-4 md:px-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-4 md:space-y-6">
            {/* Intro Reel */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl md:rounded-2xl p-4 md:p-6 shadow-lg">
              <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
                <div className="bg-white/20 p-2 rounded-lg md:rounded-xl">
                  <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white">My Introduction Video</h3>
                <span className="ml-auto text-xs text-white/90 bg-white/20 px-2.5 md:px-3 py-1 md:py-1.5 rounded-full font-medium">
                  Required
                </span>
                {viewMode === 'owner' && (
                  <button
                    onClick={handleEditVideo}
                    className="ml-2 p-1.5 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors md:opacity-0 md:group-hover:opacity-100"
                    title="Edit Video"
                  >
                    <Pen className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  </button>
                )}
              </div>

              <div className="relative rounded-xl md:rounded-2xl overflow-hidden bg-black aspect-video group cursor-pointer">
                <img
                  src={userProfile.introVideoUrl}
                  alt="Intro video"
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 md:w-10 md:h-10 text-blue-600 fill-blue-600 ml-1" />
                  </div>
                </div>

                <div className="absolute top-3 md:top-4 left-3 md:left-4 right-3 md:right-4 flex items-start justify-between">
                  <div className="bg-white/90 backdrop-blur-sm px-2.5 md:px-3 py-1 md:py-1.5 rounded-lg">
                    <span className="text-xs md:text-sm font-bold text-gray-900">{userProfile.introVideoDuration}</span>
                  </div>
                  <div className="bg-white/90 backdrop-blur-sm px-2.5 md:px-3 py-1 md:py-1.5 rounded-lg flex items-center gap-1.5 md:gap-2">
                    <Eye className="w-3.5 h-3.5 md:w-4 md:h-4 text-gray-700" />
                    <span className="text-xs md:text-sm font-bold text-gray-900">{userProfile.introVideoViews}</span>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 bg-gradient-to-t from-black/90 via-black/60 to-transparent">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-green-400 fill-green-400" />
                    <span className="text-white text-sm md:text-base font-semibold">Verified Introduction</span>
                  </div>
                  <p className="text-white/90 text-xs md:text-sm">
                    {viewMode === 'visitor'
                      ? '🎯 Watch to evaluate speaking clarity, confidence & presentation skills'
                      : 'This video helps recruiters & investors discover you'
                    }
                  </p>
                </div>
              </div>

              {viewMode === 'visitor' && (
                <div className="mt-3 md:mt-4 bg-white/10 backdrop-blur-sm rounded-lg md:rounded-xl p-3 md:p-4">
                  <p className="text-white text-xs md:text-sm font-semibold mb-2">Quick Evaluate Mode:</p>
                  <div className="flex flex-wrap items-center gap-2 md:gap-3 text-xs md:text-sm text-white/90">
                    <CheckCircle className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    <span>Speaking clarity</span>
                    <span>•</span>
                    <CheckCircle className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    <span>Confidence</span>
                    <span>•</span>
                    <CheckCircle className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    <span>Presentation</span>
                  </div>
                </div>
              )}
            </div>

            {/* About Me */}
            <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
                <GraduationCap className="w-5 h-5 md:w-6 md:h-6 text-purple-600" />
                <h3 className="text-lg md:text-xl font-bold text-gray-900">About Me</h3>
              </div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">{userProfile.about}</p>
            </div>

            {/* Content Tabs & Grid */}
            <div className="bg-white rounded-xl md:rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="flex border-b border-gray-200">
                <button
                  onClick={() => setActiveTab('reels')}
                  className={`flex-1 flex items-center justify-center gap-1.5 md:gap-2 py-3 md:py-4 text-sm md:text-base font-semibold transition-colors ${activeTab === 'reels'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                  <Film className="w-4 h-4 md:w-5 md:h-5" />
                  <span>Reels</span>
                </button>
                <button
                  onClick={() => setActiveTab('posts')}
                  className={`flex-1 flex items-center justify-center gap-1.5 md:gap-2 py-3 md:py-4 text-sm md:text-base font-semibold transition-colors ${activeTab === 'posts'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                  <Grid3x3 className="w-4 h-4 md:w-5 md:h-5" />
                  <span>Posts</span>
                </button>
                <button
                  onClick={() => setActiveTab('achievements')}
                  className={`flex-1 flex items-center justify-center gap-1.5 md:gap-2 py-3 md:py-4 text-sm md:text-base font-semibold transition-colors ${activeTab === 'achievements'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                    }`}
                >
                  <Trophy className="w-4 h-4 md:w-5 md:h-5" />
                  <span>Achievements</span>
                </button>
              </div>

              <div className="p-2">
                <div className="grid grid-cols-3 gap-1.5 md:gap-2">
                  {displayContent.map((content) => (
                    <div key={content.id} className="relative aspect-square bg-black group cursor-pointer rounded-lg overflow-hidden">
                      <img
                        src={content.thumbnail}
                        alt={content.title}
                        className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
                      />

                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        {content.type === 'reel' && (
                          <Play className="w-8 h-8 md:w-10 md:h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity fill-white" />
                        )}
                        {content.type === 'achievement' && (
                          <Trophy className="w-8 h-8 md:w-10 md:h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </div>

                      {content.type === 'reel' && 'views' in content && (
                        <div className="absolute top-1.5 md:top-2 right-1.5 md:right-2 bg-black/70 backdrop-blur-sm px-1.5 md:px-2 py-0.5 md:py-1 rounded-md md:rounded-lg flex items-center gap-1">
                          <Play className="w-2.5 h-2.5 md:w-3 md:h-3 text-white fill-white" />
                          <span className="text-white text-[10px] md:text-xs font-semibold">{content.views}</span>
                        </div>
                      )}

                      {content.type === 'achievement' && 'date' in content && (
                        <div className="absolute bottom-1.5 md:bottom-2 left-1.5 md:left-2 bg-yellow-500/90 backdrop-blur-sm px-1.5 md:px-2 py-0.5 md:py-1 rounded-md md:rounded-lg flex items-center gap-1">
                          <Star className="w-2.5 h-2.5 md:w-3 md:h-3 text-white fill-white" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-4 md:space-y-6">
            {/* Career Goal */}
            <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-5 shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 mb-3">
                <Target className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                <h3 className="text-sm md:text-base font-bold text-gray-900">Career Goal</h3>
              </div>
              <div className="p-3 md:p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg md:rounded-xl">
                <div className="flex items-start gap-2 md:gap-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-lg flex items-center justify-center shadow-sm flex-shrink-0">
                    <Briefcase className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs md:text-sm font-medium text-gray-900 mb-2 md:mb-3">{userProfile.careerGoal}</p>
                    {viewMode === 'visitor' && (
                      <div className="space-y-2">
                        <button className="w-full px-3 py-2 bg-blue-600 text-white text-xs md:text-sm rounded-lg font-medium hover:bg-blue-700 transition-colors">
                          Schedule Interview
                        </button>
                        <button className="w-full px-3 py-2 border border-blue-600 text-blue-600 text-xs md:text-sm rounded-lg font-medium hover:bg-blue-50 transition-colors">
                          Save Candidate
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-5 shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 mb-3">
                <Code className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
                <h3 className="text-sm md:text-base font-bold text-gray-900">Skills & Interests</h3>
              </div>
              <span className="text-[10px] md:text-xs text-gray-500 bg-gray-100 px-2 py-0.5 md:py-1 rounded-full mb-2 md:mb-3 inline-block">
                AI Algorithm
              </span>
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {userProfile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 md:px-3 py-1 md:py-1.5 bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 text-gray-700 text-[10px] md:text-xs rounded-full hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-5 shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <Briefcase className="w-5 h-5 text-purple-600" />
                <h3 className="text-base md:text-lg font-bold text-gray-900">Experience</h3>
              </div>
              <div className="space-y-6">
                {staticExperience.map((job, index) => (
                  <div key={job.id} className="relative pl-6 border-l-2 border-gray-100 last:border-0 pb-6 last:pb-0">
                    <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-4 border-white ${index === 0 ? 'bg-purple-600 ring-4 ring-purple-50' : 'bg-gray-300'}`} />

                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                      <div>
                        <h4 className="text-sm md:text-base font-bold text-gray-900">{job.role}</h4>
                        <p className="text-sm font-medium text-purple-600">{job.company}</p>
                      </div>
                      <span className="text-[10px] md:text-xs font-medium text-gray-500 bg-gray-50 px-2 py-1 rounded-full mt-1 sm:mt-0 w-fit whitespace-nowrap">
                        {job.period}
                      </span>
                    </div>

                    <p className="text-xs md:text-sm text-gray-600 leading-relaxed mb-3">
                      {job.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {job.tags.map(tag => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-600 rounded font-medium">#{tag}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-5 shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-5 h-5 text-blue-600" />
                <h3 className="text-base md:text-lg font-bold text-gray-900">Education</h3>
              </div>
              <div className="space-y-3">
                {staticEducation.map((edu) => (
                  <div key={edu.id} className="flex gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xs md:text-sm font-bold text-gray-900">{edu.school}</h4>
                      <p className="text-xs md:text-sm text-gray-700 font-medium">{edu.degree}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">{edu.period}</span>
                        <span className="text-[10px] text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full">Grade: {edu.grade}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal Overlay */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-none" onClick={() => setShowEditModal(false)}>
          {/* Modal Container: Fixed height, no overflow here (child handles it) */}
          <div className="bg-white rounded-2xl w-full max-w-2xl h-[90vh] overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200" onClick={(e) => e.stopPropagation()}>
            <EditProfileScreen onClose={() => setShowEditModal(false)} />
          </div>
        </div>
      )}
    </div>
  );
}