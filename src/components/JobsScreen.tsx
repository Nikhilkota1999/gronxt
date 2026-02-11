import { useState, useMemo } from 'react';
import {
  Search, MapPin, Briefcase, DollarSign, Bookmark,
  Send, Video, ChevronRight, Bell, Filter, Star,
  CheckCircle2, Clock, X, Upload, Sparkles, Building2,
  MoreHorizontal, ChevronLeft, ClipboardList, ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button"; // Assuming Button exists, if not I'll use standard button

// Mock Data - Indian Context
const JOBS = [
  {
    id: 1,
    title: "Senior Product Designer",
    company: "Swiggy",
    logo: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=128&h=128&fit=crop&q=80",
    location: "Bengaluru",
    salary: "15+ LPA",
    type: "Full-time",
    experience: "3-6 Experience",
    match: 98,
    posted: "2h ago",
    skills: ["Figma", "React", "Design Systems"],
    description: "We are looking for a Senior Product Designer to lead our design system initiatives...",
    status: "active"
  },
  {
    id: 2,
    title: "Frontend Engineer",
    company: "Zomato",
    logo: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=128&h=128&fit=crop&q=80",
    location: "Gurgaon",
    salary: "10-15 LPA",
    type: "Full-time",
    experience: "1-3 Experience",
    match: 95,
    posted: "4h ago",
    skills: ["Next.js", "TypeScript", "Tailwind"],
    description: "Join the team building the next generation of food delivery tools...",
    status: "active"
  },
  {
    id: 3,
    title: "AI Research Scientist",
    company: "Ola Krutrim",
    logo: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=128&h=128&fit=crop&q=80",
    location: "Bengaluru",
    salary: "15+ LPA",
    type: "Full-time",
    experience: "9+ Experience",
    match: 88,
    posted: "1d ago",
    skills: ["Python", "PyTorch", "Machine Learning"],
    description: "Help us build safe and beneficial AGI...",
    status: "active"
  },
  {
    id: 4,
    title: "Marketing Manager",
    company: "Nykaa",
    logo: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=128&h=128&fit=crop&q=80",
    location: "Mumbai",
    salary: "6-10 LPA",
    type: "Full-time",
    experience: "3-6 Experience",
    match: 75,
    posted: "2d ago",
    skills: ["Growth", "Content", "Analytics"],
    description: "Drive growth and brand awareness for Nykaa...",
    status: "active"
  },
  {
    id: 5,
    title: "Backend Engineer",
    company: "Razorpay",
    logo: "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=128&h=128&fit=crop&q=80",
    location: "Bengaluru",
    salary: "15+ LPA",
    type: "Full-time",
    experience: "3-6 Experience",
    match: 92,
    posted: "3d ago",
    skills: ["Java", "Go", "Distributed Systems"],
    description: "Build the financial infrastructure of the internet...",
    status: "active"
  },
  {
    id: 6,
    title: "Data Analyst",
    company: "Flipkart",
    logo: "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=128&h=128&fit=crop&q=80",
    location: "Bengaluru",
    salary: "6-10 LPA",
    type: "Full-time",
    experience: "1-3 Experience",
    match: 85,
    posted: "1d ago",
    skills: ["SQL", "Python", "Tableau"],
    description: "Analyze data to drive business decisions...",
    status: "active"
  },
  {
    id: 7,
    title: "HR Executive",
    company: "TCS",
    logo: "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=128&h=128&fit=crop&q=80",
    location: "Hyderabad",
    salary: "2-4 LPA",
    type: "Full-time",
    experience: "Fresher",
    match: 80,
    posted: "5h ago",
    skills: ["Communication", "Management"],
    description: "Manage recruitment and employee relations...",
    status: "active"
  }
];

const APPLICATIONS = [
  {
    id: 101,
    jobId: 1,
    status: "Interview",
    timeline: [
      { status: "Applied", date: "Jan 20", completed: true },
      { status: "Viewed", date: "Jan 21", completed: true },
      { status: "Shortlisted", date: "Jan 22", completed: true },
      { status: "Interview", date: "Jan 24", completed: true, current: true },
      { status: "Selected", date: "TBD", completed: false },
    ]
  },
  {
    id: 102,
    jobId: 2,
    status: "Applied",
    timeline: [
      { status: "Applied", date: "Jan 23", completed: true, current: true },
      { status: "Viewed", date: "Pending", completed: false },
      { status: "Shortlisted", date: "Pending", completed: false },
      { status: "Interview", date: "Pending", completed: false },
      { status: "Selected", date: "Pending", completed: false },
    ]
  }
];

export function JobsScreen() {
  const [activeTab, setActiveTab] = useState<'browse' | 'applications'>('browse');
  const [selectedJob, setSelectedJob] = useState<typeof JOBS[0] | null>(JOBS[0]);
  const [showReelModal, setShowReelModal] = useState(false);
  const [applicationFilter, setApplicationFilter] = useState('All');

  return (
    <div className="h-full flex flex-col bg-gray-50 overflow-hidden">
      {/* 1. Main Job Dashboard Header (Sticky) */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 px-4 md:px-6 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2 md:gap-4 flex-1">
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search jobs..."
              className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>

          {/* Mobile Only: My Applications Button */}
          <button
            onClick={() => setActiveTab(activeTab === 'applications' ? 'browse' : 'applications')}
            className={`md:hidden p-2 rounded-xl transition-colors shrink-0 ${activeTab === 'applications'
              ? 'bg-blue-50 text-blue-600 ring-1 ring-blue-100'
              : 'bg-gray-100 text-gray-600'}`}
          >
            <ClipboardList className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-2 md:gap-4 ml-4">
          <nav className="hidden md:flex items-center gap-1 bg-gray-100/50 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('browse')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'browse' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            >
              Browse Jobs
            </button>
            <button
              onClick={() => setActiveTab('applications')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === 'applications' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
            >
              My Applications
            </button>
          </nav>


        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden relative">
        {activeTab === 'browse' ? (
          <BrowseJobsView
            selectedJob={selectedJob}
            setSelectedJob={setSelectedJob}
            setShowReelModal={setShowReelModal}
          />
        ) : (
          <ApplicationsView
            filter={applicationFilter}
            setFilter={setApplicationFilter}
          />
        )}
      </div>

      {/* Reel Apply Modal */}
      <AnimatePresence>
        {showReelModal && selectedJob && (
          <ReelApplyModal onClose={() => setShowReelModal(false)} job={selectedJob} />
        )}
      </AnimatePresence>
    </div>
  );
}

function BrowseJobsView({ selectedJob, setSelectedJob, setShowReelModal }: any) {
  // Filter States
  const [filters, setFilters] = useState({
    location: '',
    experience: '',
    salary: '',
    jobType: ''
  });

  const filterOptions = {
    location: ["Hyderabad", "Bengaluru", "Chennai", "Mumbai", "Pune", "Noida", "Gurgaon", "Delhi", "Kolkata", "Ahmedabad", "Kochi", "Indore"],
    experience: ["Fresher", "0–1 Experience", "1–3 Experience", "3–6 Experience", "6–9 Experience", "9+ Experience"],
    salary: ["0–2 LPA", "2–4 LPA", "4–6 LPA", "6–10 LPA", "10–15 LPA", "15+ LPA"],
    jobType: ["Full-time", "Part-time", "Internship", "Contract", "Freelance"]
  };

  const clearAllFilters = () => {
    setFilters({
      location: '',
      experience: '',
      salary: '',
      jobType: ''
    });
  };

  const filteredJobs = useMemo(() => {
    return JOBS.filter(job => {
      // Location Filter (Exact Match)
      if (filters.location && job.location !== filters.location) return false;

      // Experience Filter (Exact Match for now, or could be smarter)
      if (filters.experience && job.experience !== filters.experience) return false;

      // Salary Filter (Exact Match for now)
      if (filters.salary && job.salary !== filters.salary) return false;

      // Job Type Filter (Exact Match)
      if (filters.jobType && job.type !== filters.jobType) return false;

      return true;
    });
  }, [filters]);

  const FilterDropdown = ({ label, options, value, onSelect }: any) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className={`flex items-center gap-2 px-3 py-1.5 border rounded-full text-xs font-medium whitespace-nowrap transition-colors ${value
          ? 'bg-blue-50 text-blue-600 border-blue-200 ring-1 ring-blue-100'
          : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
          }`}>
          {value || label}
          <ChevronDown className={`w-3 h-3 ${value ? 'text-blue-500' : 'text-gray-400'}`} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-48 max-h-64 overflow-y-auto">
        {options.map((option: string) => (
          <DropdownMenuItem
            key={option}
            onClick={() => onSelect(option === value ? '' : option)}
            className={`cursor-pointer text-sm ${value === option ? 'bg-blue-50 text-blue-600 focus:bg-blue-50 focus:text-blue-600' : ''}`}
          >
            {option}
            {value === option && <CheckCircle2 className="w-3 h-3 ml-auto text-blue-600" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <div className="h-full flex flex-col md:flex-row">
      {/* LEFT: Job List & Feed */}
      <div className={`${selectedJob ? 'hidden md:flex' : 'flex'} flex-1 flex-col h-full overflow-y-auto border-r border-gray-200 bg-gray-50/50`}>

        {/* 2. Filter Bar */}
        <div className="px-4 md:px-6 py-4 flex gap-2 overflow-x-auto no-scrollbar items-center bg-white border-b border-gray-200">
          <button className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold whitespace-nowrap border border-blue-100 shrink-0">
            <Sparkles className="w-3 h-3" />
            Smart AI Filter
          </button>
          <div className="w-px h-6 bg-gray-200 mx-2 shrink-0"></div>

          <FilterDropdown
            label="Location"
            options={filterOptions.location}
            value={filters.location}
            onSelect={(val: string) => setFilters(prev => ({ ...prev, location: val }))}
          />
          <FilterDropdown
            label="Experience"
            options={filterOptions.experience}
            value={filters.experience}
            onSelect={(val: string) => setFilters(prev => ({ ...prev, experience: val }))}
          />
          <FilterDropdown
            label="Salary"
            options={filterOptions.salary}
            value={filters.salary}
            onSelect={(val: string) => setFilters(prev => ({ ...prev, salary: val }))}
          />
          <FilterDropdown
            label="Job Type"
            options={filterOptions.jobType}
            value={filters.jobType}
            onSelect={(val: string) => setFilters(prev => ({ ...prev, jobType: val }))}
          />

          {(filters.location || filters.experience || filters.salary || filters.jobType) && (
            <button
              onClick={clearAllFilters}
              className="ml-auto text-xs text-red-500 hover:text-red-700 font-medium whitespace-nowrap px-2 flex items-center gap-1"
            >
              <X className="w-3 h-3" /> Clear All
            </button>
          )}
        </div>

        {/* 3. AI Recommended Section (Hero) */}
        {!filters.location && !filters.experience && !filters.salary && !filters.jobType && (
          <div className="px-4 md:px-6 py-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <h2 className="text-lg font-bold text-gray-900">Jobs Picked For You</h2>
              </div>
              <span className="text-xs text-purple-600 font-medium bg-purple-50 px-2 py-1 rounded-md">Based on your profile</span>
            </div>

            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
              {JOBS.slice(0, 3).map(job => (
                <div
                  key={job.id}
                  onClick={() => setSelectedJob(job)}
                  className="min-w-[280px] bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <img src={job.logo} alt={job.company} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <h3 className="font-semibold text-gray-900 text-sm">{job.company}</h3>
                        <p className="text-xs text-gray-500">{job.location}</p>
                      </div>
                    </div>
                    <div className="bg-green-50 text-green-700 text-[10px] font-bold px-2 py-1 rounded-full border border-green-100">
                      {job.match}% Match
                    </div>
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">{job.title}</h4>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                    <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-600">{job.salary}</span>
                    <span>•</span>
                    <span>{job.experience}</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-gray-900 text-white text-xs font-medium py-2 rounded-lg hover:bg-gray-800 transition-colors">
                      Apply Now
                    </button>
                    <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}


        {/* 4. Job List Panel */}
        <div className="px-4 md:px-6 pb-20 md:pb-6">
          <h3 className="text-base font-bold text-gray-900 mb-4 px-1">
            {filteredJobs.length} Jobs Found
          </h3>
          <div className="space-y-3">
            {filteredJobs.length > 0 ? (
              filteredJobs.map(job => (
                <div
                  key={job.id}
                  onClick={() => setSelectedJob(job)}
                  className={`bg-white rounded-xl p-4 border transition-all cursor-pointer hover:shadow-sm ${selectedJob?.id === job.id
                    ? 'border-blue-600 shadow-sm ring-1 ring-blue-100'
                    : 'border-gray-200 hover:border-gray-300'
                    }`}
                >
                  <div className="flex gap-4">
                    <img src={job.logo} alt={job.company} className="w-12 h-12 rounded-lg object-cover border border-gray-100" />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-gray-900">{job.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{job.company} • <span className="text-gray-400">{job.posted}</span></p>
                        </div>
                        {job.match > 85 && (
                          <span className="bg-green-50 text-green-700 text-xs font-bold px-2 py-1 rounded-full">
                            {job.match}% Match
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2 mb-3">
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded text-xs text-gray-600">
                          <MapPin className="w-3 h-3" /> {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded text-xs text-gray-600">
                          <Briefcase className="w-3 h-3" /> {job.experience}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded text-xs text-gray-600">
                          <DollarSign className="w-3 h-3" /> {job.salary}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {job.skills.map(skill => (
                          <span key={skill} className="text-[10px] font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-gray-900 font-bold mb-1">No jobs found</h3>
                <p className="text-gray-500 text-sm mb-4">Try adjusting your filters to find what you're looking for.</p>
                <Button onClick={clearAllFilters} variant="outline">Clear All Filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT: Job Details Panel (Sticky) */}
      {selectedJob ? (
        <div className={`${selectedJob ? 'fixed inset-0 z-40 md:static md:z-0' : 'hidden'} md:w-[450px] lg:w-[600px] bg-white border-l border-gray-200 flex flex-col h-full overflow-hidden`}>
          <div className="flex items-center gap-2 p-4 border-b border-gray-200 md:hidden">
            <button onClick={() => setSelectedJob(null)} className="p-2 hover:bg-gray-100 rounded-full">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="font-bold">Job Details</span>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <img src={selectedJob.logo} alt={selectedJob.company} className="w-16 h-16 rounded-xl border border-gray-200 shadow-sm" />
              <div className="flex gap-2">
                <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <ShareIcon className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <Bookmark className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 mb-1">{selectedJob.title}</h1>
            <div className="flex items-center gap-2 text-gray-600 mb-6">
              <span className="font-medium text-gray-900">{selectedJob.company}</span>
              <span>•</span>
              <span>{selectedJob.location}</span>
              <span>•</span>
              <span className="text-green-600 font-medium">{selectedJob.posted}</span>
            </div>

            {/* Match Score */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl border border-blue-100 mb-8">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  AI Match Score
                </h3>
                <span className="text-lg font-bold text-purple-600">{selectedJob.match}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full" style={{ width: `${selectedJob.match}%` }}></div>
              </div>
              <p className="text-xs text-gray-600">Your profile matches 9 out of 10 requirements for this role.</p>
            </div>

            {/* Job Details */}
            <div className="space-y-6">
              <section>
                <h3 className="font-bold text-gray-900 mb-3">About the Role</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {selectedJob.description}
                  <br /><br />
                  We are looking for someone who is passionate about building great products and has a strong eye for design. You will be working closely with our product and engineering teams to define and implement new features.
                </p>
              </section>

              <section>
                <h3 className="font-bold text-gray-900 mb-3">Requirements</h3>
                <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
                  <li>5+ years of experience in product design or related field</li>
                  <li>Strong portfolio showcasing your design process and final work</li>
                  <li>Proficiency in Figma, Adobe Creative Suite, and prototyping tools</li>
                  <li>Experience working with design systems</li>
                  <li>Excellent communication and collaboration skills</li>
                </ul>
              </section>

              <section>
                <h3 className="font-bold text-gray-900 mb-3">Skills & Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedJob.skills.concat(['Jira', 'Agile', 'User Research', 'Prototyping']).map((skill: string) => (
                    <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {/* Sticky Bottom Actions */}
          <div className="p-4 border-t border-gray-200 bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] safe-area-bottom">
            <div className="flex gap-3">
              <button
                onClick={() => setShowReelModal(true)}
                className="flex-1 flex flex-col items-center justify-center py-3 px-4 border border-purple-200 bg-purple-50 text-purple-700 rounded-xl font-bold hover:bg-purple-100 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Video className="w-4 h-4" /> Apply with Reel
                </span>
                <span className="text-[10px] font-normal opacity-80">Stand out with video</span>
              </button>

              <button className="flex-[2] py-3 px-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors shadow-lg shadow-gray-200">
                Apply Now
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 items-center justify-center bg-gray-50 border-l border-gray-200 text-gray-400 flex-col gap-4">
          <Briefcase className="w-16 h-16 opacity-20" />
          <p>Select a job to view details</p>
        </div>
      )}
    </div>
  );
}

function ApplicationsView({ filter, setFilter }: any) {
  const tabs = ["All", "Under Review", "Shortlisted", "Rejected"];

  return (
    <div className="h-full bg-gray-50 p-4 md:p-8 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">My Applications</h2>

        {/* Status Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar mb-8 pb-2">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${filter === tab
                ? 'bg-gray-900 text-white shadow-md'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Application Cards */}
        <div className="space-y-6">
          {APPLICATIONS.map((app) => {
            const job = JOBS.find(j => j.id === app.jobId);
            if (!job) return null;

            return (
              <div key={app.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <img src={job.logo} alt={job.company} className="w-16 h-16 rounded-xl border border-gray-100" />
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{job.title}</h3>
                      <p className="text-gray-500">{job.company}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${app.status === 'Interview' ? 'bg-orange-100 text-orange-700' :
                      app.status === 'Applied' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                      {app.status}
                    </span>
                    <button className="p-2 hover:bg-gray-100 rounded-full text-gray-400">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Timeline */}
                <div className="relative pt-4 pb-2">
                  {/* Progress Bar Background */}
                  <div className="absolute top-7 left-0 w-full h-1 bg-gray-100 rounded-full -z-10"></div>

                  {/* Active Progress Bar */}
                  <div className="absolute top-7 left-0 h-1 bg-green-500 rounded-full -z-10 transition-all duration-500"
                    style={{
                      width: `${(app.timeline.filter(t => t.completed).length - 1) / (app.timeline.length - 1) * 100}%`
                    }}
                  ></div>

                  <div className="flex justify-between items-start">
                    {app.timeline.map((step, idx) => (
                      <div key={idx} className="flex flex-col items-center gap-2 w-20">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 z-10 bg-white ${step.completed || step.current
                          ? 'border-green-500 text-green-500'
                          : 'border-gray-200 text-gray-300'
                          }`}>
                          {step.completed ? <CheckCircle2 className="w-4 h-4" /> : <div className="w-2 h-2 rounded-full bg-current" />}
                        </div>
                        <div className="text-center">
                          <p className={`text-xs font-semibold ${step.current ? 'text-gray-900' : 'text-gray-500'}`}>
                            {step.status}
                          </p>
                          <p className="text-[10px] text-gray-400">{step.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ReelApplyModal({ onClose, job }: any) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl"
      >
        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-bold text-gray-900">Apply to {job.company}</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-tr from-purple-500 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg shadow-purple-200">
              <Video className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Stand out with a Video Intro</h2>
            <p className="text-gray-500 text-sm">Recruiters are 3x more likely to view applications with a 60-second intro reel.</p>
          </div>

          <div className="space-y-3">
            <button className="w-full py-4 px-6 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all flex items-center justify-center gap-3 group">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                <Video className="w-4 h-4" />
              </div>
              <div className="text-left">
                <div className="text-sm">Record 60s Intro</div>
                <div className="text-[10px] text-gray-300 font-normal">Camera & Mic required</div>
              </div>
            </button>

            <button className="w-full py-4 px-6 bg-white border border-gray-200 text-gray-900 rounded-xl font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-3 group">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                <Upload className="w-4 h-4 text-gray-600" />
              </div>
              <div className="text-left">
                <div className="text-sm">Select from Profile</div>
                <div className="text-[10px] text-gray-500 font-normal">Use existing video</div>
              </div>
            </button>
          </div>

          <div className="mt-6 text-center">
            <button onClick={onClose} className="text-sm text-gray-500 hover:text-gray-900 font-medium">
              Skip, apply with resume only
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Icon helper since lucide-react ShareIcon might not be exported directly as "ShareIcon" sometimes or I missed it in import
function ShareIcon(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <polyline points="16 6 12 2 8 6" />
      <line x1="12" x2="12" y1="2" y2="15" />
    </svg>
  );
}
