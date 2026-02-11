import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';

export function PrivacySettingsScreen() {
    const navigate = useNavigate();
    const [isPrivate, setIsPrivate] = useState(false);
    const [showStatus, setShowStatus] = useState(true);

    return (
        <div className="bg-white min-h-screen">
            <div className="sticky top-0 bg-white border-b border-gray-200 z-10 px-4 py-3 flex items-center gap-3">
                <button
                    onClick={() => navigate(-1)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                    <ArrowLeft className="w-5 h-5 text-gray-900" />
                </button>
                <h1 className="text-lg font-bold text-gray-900">Privacy</h1>
            </div>

            <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-semibold text-gray-900">Private Account</p>
                            <p className="text-sm text-gray-500">Only followers can see your posts</p>
                        </div>
                        <button
                            onClick={() => setIsPrivate(!isPrivate)}
                            className={`w-12 h-6 rounded-full transition-colors relative ${isPrivate ? 'bg-blue-600' : 'bg-gray-200'}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all shadow-sm ${isPrivate ? 'left-7' : 'left-1'}`} />
                        </button>
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-semibold text-gray-900">Active Status</p>
                            <p className="text-sm text-gray-500">Show when you're active</p>
                        </div>
                        <button
                            onClick={() => setShowStatus(!showStatus)}
                            className={`w-12 h-6 rounded-full transition-colors relative ${showStatus ? 'bg-blue-600' : 'bg-gray-200'}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all shadow-sm ${showStatus ? 'left-7' : 'left-1'}`} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
