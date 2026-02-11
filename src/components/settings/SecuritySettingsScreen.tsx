import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function SecuritySettingsScreen() {
    const navigate = useNavigate();

    return (
        <div className="bg-white min-h-screen">
            <div className="sticky top-0 bg-white border-b border-gray-200 z-10 px-4 py-3 flex items-center gap-3">
                <button
                    onClick={() => navigate(-1)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                    <ArrowLeft className="w-5 h-5 text-gray-900" />
                </button>
                <h1 className="text-lg font-bold text-gray-900">Security</h1>
            </div>

            <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
                <div className="space-y-4">
                    <button className="w-full text-left px-4 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 font-medium text-gray-900">
                        Change Password
                    </button>
                    <button className="w-full text-left px-4 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 font-medium text-gray-900">
                        Two-Factor Authentication
                    </button>
                    <button className="w-full text-left px-4 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 font-medium text-gray-900">
                        Manage Devices
                    </button>
                </div>
            </div>
        </div>
    );
}
