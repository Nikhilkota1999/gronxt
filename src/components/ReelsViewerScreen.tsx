import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, MessageCircle, Share2, MoreVertical, Bookmark } from 'lucide-react';
import { useAppStore, Reel } from '../store/useAppStore';

// Mock data - In a real app this would come from an API or passed via state
const MOVIE_URL = "https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-monitor-close-up-1728-large.mp4"; // Placeholder video

const mockReels: Reel[] = [
    {
        id: 1,
        creator: 'Sarah Tech',
        avatar: 'https://i.pravatar.cc/150?img=20',
        title: 'How I got into FAANG',
        views: '234K',
        likes: 1240,
        comments: 45,
        videoUrl: MOVIE_URL,
        description: "The interview process was intense but worth it! Here are my top 3 tips for cracking the coding interview. #faang #coding #career",
        category: 'Career Guidance',
    },
    {
        id: 2,
        creator: 'Startup Mike',
        avatar: 'https://i.pravatar.cc/150?img=21',
        title: 'Building a $1M SaaS',
        views: '567K',
        likes: 5600,
        comments: 120,
        videoUrl: MOVIE_URL,
        description: "Bootstrapping vs VC funding? Let's talk about the pros and cons of each path for your SaaS.",
        category: 'Entrepreneurship',
    },
    {
        id: 3,
        creator: 'Alex Investor',
        avatar: 'https://i.pravatar.cc/150?img=22',
        title: 'What VCs look for in 2026',
        views: '123K',
        likes: 890,
        comments: 34,
        videoUrl: MOVIE_URL,
        description: "Market size, team, or product? Here is what matters most in the current economic climate.",
        category: 'Investors',
    },
];

export function ReelsViewerScreen() {
    const navigate = useNavigate();
    const { reelId } = useParams();
    const { toggleLike, toggleSave, isLiked, isSaved } = useAppStore();
    const [activeReelId, setActiveReelId] = useState<number>(Number(reelId) || 1);

    // Scroll to the active reel on mount
    useEffect(() => {
        const element = document.getElementById(`reel-${activeReelId}`);
        if (element) {
            element.scrollIntoView({ behavior: 'auto' });
        }
    }, [activeReelId]);

    return (
        <div className="bg-black h-screen w-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide relative">
            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="absolute top-4 left-4 z-20 p-2 bg-black/20 backdrop-blur-md rounded-full text-white hover:bg-black/40 transition-colors"
            >
                <ArrowLeft className="w-6 h-6" />
            </button>

            {mockReels.map((reel) => (
                <div
                    key={reel.id}
                    id={`reel-${reel.id}`}
                    className="h-screen w-full snap-start relative flex items-center justify-center bg-gray-900"
                >
                    {/* Video Placeholder */}
                    <div className="w-full h-full relative">
                        {/* Actual Video Implementation would go here. Using an image/overlay for now to mimic UI */}
                        <video
                            src={reel.videoUrl}
                            className="w-full h-full object-cover"
                            autoPlay
                            loop
                            muted
                            playsInline
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
                    </div>

                    {/* Right Sidebar Actions */}
                    <div className="absolute right-4 bottom-24 flex flex-col items-center gap-6 z-10">
                        <div className="flex flex-col items-center gap-1">
                            <button
                                onClick={() => toggleLike(reel.id)}
                                className="p-2 transition-transform active:scale-90"
                            >
                                <Heart className={`w-8 h-8 ${isLiked(reel.id) ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                            </button>
                            <span className="text-white text-xs font-medium">{isLiked(reel.id) ? reel.likes + 1 : reel.likes}</span>
                        </div>

                        <div className="flex flex-col items-center gap-1">
                            <button className="p-2 transition-transform active:scale-90">
                                <MessageCircle className="w-8 h-8 text-white" />
                            </button>
                            <span className="text-white text-xs font-medium">{reel.comments}</span>
                        </div>

                        <button className="p-2 transition-transform active:scale-90">
                            <Share2 className="w-8 h-8 text-white" />
                        </button>

                        <button
                            onClick={() => toggleSave(reel.id)}
                            className="p-2 transition-transform active:scale-90"
                        >
                            <Bookmark className={`w-8 h-8 ${isSaved(reel.id) ? 'fill-blue-500 text-blue-500' : 'text-white'}`} />
                        </button>

                        <button className="p-2 transition-transform active:scale-90">
                            <MoreVertical className="w-8 h-8 text-white" />
                        </button>
                    </div>

                    {/* Bottom Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 pb-8 z-10 bg-gradient-to-t from-black/80 to-transparent">
                        <div className="flex items-center gap-3 mb-3">
                            <img src={reel.avatar} alt={reel.creator} className="w-10 h-10 rounded-full border-2 border-white" />
                            <div className="flex flex-col">
                                <div className="flex items-center gap-2">
                                    <span className="text-white font-semibold text-sm">{reel.creator}</span>
                                    <button className="px-2 py-0.5 border border-white/50 rounded-md text-white text-[10px] font-medium backdrop-blur-sm">Follow</button>
                                </div>
                            </div>
                        </div>
                        <p className="text-white text-sm mb-2">{reel.description}</p>
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-2 py-1 rounded-full">
                                <span className="text-white text-xs">♫ Original Audio</span>
                            </div>
                            {reel.category && (
                                <div className="flex items-center gap-1 bg-blue-500/80 backdrop-blur-md px-2 py-1 rounded-full">
                                    <span className="text-white text-xs">{reel.category}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
