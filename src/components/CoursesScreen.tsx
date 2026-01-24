import { Clock, Star, TrendingUp, Sparkles, BookMarked, Target, Search } from 'lucide-react';
import { useState } from 'react';

const recommendedCourses = [
  {
    id: 1,
    title: 'Full Stack Development Masterclass',
    instructor: 'Dr. Sarah Johnson',
    rating: 4.8,
    students: '45K',
    duration: '24 hours',
    progress: 35,
    image: 'https://images.unsplash.com/photo-1759884248009-92c5e957708e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwbGVhcm5pbmclMjBjb2Rpbmd8ZW58MXx8fHwxNzY4MTA4NjQxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['JavaScript', 'React', 'Node.js'],
  },
  {
    id: 2,
    title: 'Advanced System Design',
    instructor: 'Michael Chen',
    rating: 4.9,
    students: '32K',
    duration: '18 hours',
    progress: 0,
    image: 'https://images.unsplash.com/photo-1623715537851-8bc15aa8c145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc2ODAxNzk4NHww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Architecture', 'Scalability', 'Cloud'],
  },
  {
    id: 3,
    title: 'React & TypeScript Complete Guide',
    instructor: 'Emma Davis',
    rating: 4.7,
    students: '28K',
    duration: '16 hours',
    progress: 60,
    image: 'https://images.unsplash.com/photo-1762330910399-95caa55acf04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBjb3Vyc2UlMjBlZHVjYXRpb258ZW58MXx8fHwxNzY4MDM2MTI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['React', 'TypeScript', 'Frontend'],
  },
  {
    id: 4,
    title: 'Cloud Architecture with AWS',
    instructor: 'Prof. Alex Kumar',
    rating: 4.9,
    students: '41K',
    duration: '22 hours',
    progress: 15,
    image: 'https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc2ODA3NDI4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['AWS', 'Cloud', 'DevOps'],
  },
];

const trendingCourses = [
  {
    id: 5,
    title: 'AI & Machine Learning Basics',
    instructor: 'Prof. Alex Kumar',
    rating: 4.9,
    students: '67K',
    duration: '30 hours',
    image: 'https://images.unsplash.com/photo-1762330910399-95caa55acf04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBjb3Vyc2UlMjBlZHVjYXRpb258ZW58MXx8fHwxNzY4MDM2MTI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 6,
    title: 'Product Management Fundamentals',
    instructor: 'Lisa Anderson',
    rating: 4.6,
    students: '23K',
    duration: '12 hours',
    image: 'https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc2ODA3NDI4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 7,
    title: 'Docker & Kubernetes Essentials',
    instructor: 'Mark Stevens',
    rating: 4.8,
    students: '35K',
    duration: '20 hours',
    image: 'https://images.unsplash.com/photo-1623715537851-8bc15aa8c145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc2ODAxNzk4NHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function CoursesScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-10 px-4 md:px-8 py-3 md:py-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">AI-Powered Learning</h2>
              <p className="text-xs md:text-sm text-gray-500 mt-1">Personalized courses just for you</p>
            </div>
          </div>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for any course..."
              className="w-full pl-10 md:pl-12 pr-4 py-2.5 md:py-3 bg-gray-100 rounded-xl text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="px-4 md:px-8 py-4 md:py-6">
        <div className="max-w-6xl mx-auto">
          {/* Search Results (when searching) */}
          {searchQuery !== '' ? (
            <div className="text-center py-12 md:py-20">
              <Search className="w-12 h-12 md:w-16 md:h-16 text-gray-300 mx-auto mb-3 md:mb-4" />
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Searching for "{searchQuery}"</h3>
              <p className="text-sm md:text-base text-gray-500">Find any course you want - not just AI recommendations</p>
            </div>
          ) : (
            <>
              {/* AI Insight Banner */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl md:rounded-2xl p-4 md:p-6 text-white shadow-lg mb-6 md:mb-8">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="bg-white/20 p-2 md:p-3 rounded-xl flex-shrink-0">
                    <Sparkles className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-base md:text-lg mb-2">Your Personalized Learning Path</h3>
                    <p className="text-xs md:text-sm text-white/90">
                      Based on your profile: Full Stack Developer interested in scalable systems and modern web technologies. 
                      We've curated the best courses to help you reach your career goals.
                    </p>
                    <p className="text-xs text-white/80 mt-2">
                      💡 Use the search bar above to explore any course beyond these recommendations
                    </p>
                  </div>
                </div>
              </div>

              {/* Recommended for You */}
              <div className="mb-8 md:mb-10">
                <div className="flex items-center gap-2 mb-4 md:mb-6">
                  <Target className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
                  <h3 className="text-lg md:text-xl font-bold text-gray-900">Recommended For You</h3>
                  <span className="ml-auto text-xs md:text-sm text-gray-500 bg-blue-50 px-2 md:px-3 py-1 rounded-full">
                    Based on your profile
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  {recommendedCourses.map((course) => (
                    <div key={course.id} className="bg-white rounded-xl md:rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                      <div className="relative">
                        <img
                          src={course.image}
                          alt={course.title}
                          className="w-full h-40 md:h-48 object-cover"
                        />
                        {course.progress > 0 && (
                          <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gray-200">
                            <div
                              className="h-full bg-blue-600"
                              style={{ width: `${course.progress}%` }}
                            />
                          </div>
                        )}
                      </div>
                      
                      <div className="p-4 md:p-5">
                        <h4 className="font-bold text-gray-900 mb-2 text-base md:text-lg">{course.title}</h4>
                        <p className="text-xs md:text-sm text-gray-600 mb-3">{course.instructor}</p>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                          {course.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs rounded-full font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between text-xs text-gray-600 mb-4">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold">{course.rating}</span>
                            <span className="text-gray-400">({course.students})</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{course.duration}</span>
                          </div>
                        </div>

                        {course.progress > 0 ? (
                          <button className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-medium text-sm hover:bg-blue-700 transition-colors">
                            Continue Learning • {course.progress}%
                          </button>
                        ) : (
                          <button className="w-full border-2 border-blue-600 text-blue-600 py-2.5 rounded-xl font-medium text-sm hover:bg-blue-50 transition-colors">
                            Start Course
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trending in Your Domain */}
              <div className="mb-8 md:mb-10">
                <div className="flex items-center gap-2 mb-4 md:mb-6">
                  <TrendingUp className="w-5 h-5 md:w-6 md:h-6 text-purple-600" />
                  <h3 className="text-lg md:text-xl font-bold text-gray-900">Trending in Your Domain</h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5">
                  {trendingCourses.map((course) => (
                    <div key={course.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-32 md:h-40 object-cover"
                      />
                      <div className="p-3 md:p-4">
                        <h4 className="font-bold text-xs md:text-sm text-gray-900 mb-2 line-clamp-2">
                          {course.title}
                        </h4>
                        <p className="text-xs text-gray-600 mb-2 md:mb-3">{course.instructor}</p>
                        <div className="flex items-center gap-2 md:gap-3 text-xs text-gray-600">
                          <div className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                            <span className="font-semibold">{course.rating}</span>
                          </div>
                          <span className="text-gray-400">•</span>
                          <span>{course.students} students</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Learning Goals Section */}
              <div>
                <div className="flex items-center gap-2 mb-4 md:mb-6">
                  <BookMarked className="w-5 h-5 md:w-6 md:h-6 text-green-600" />
                  <h3 className="text-lg md:text-xl font-bold text-gray-900">Your Learning Goals</h3>
                </div>

                <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-sm border border-gray-200">
                  <div className="space-y-4 md:space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 md:gap-4">
                        <div className="w-12 h-12 md:w-14 md:h-14 bg-blue-100 rounded-xl flex items-center justify-center">
                          <span className="text-xl md:text-2xl">🎯</span>
                        </div>
                        <div>
                          <p className="font-semibold text-sm md:text-base text-gray-900">Complete 5 Courses</p>
                          <p className="text-xs md:text-sm text-gray-500">3 of 5 completed</p>
                        </div>
                      </div>
                      <span className="text-base md:text-lg font-bold text-blue-600">60%</span>
                    </div>
                    
                    <div className="h-2.5 md:h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-600 to-purple-600 w-3/5 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}