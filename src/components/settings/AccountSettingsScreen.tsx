import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useState } from 'react';

export function AccountSettingsScreen() {
    const navigate = useNavigate();
    const { user } = useAppStore();
    const [name, setName] = useState(user.name);
    const [role, setRole] = useState(user.role);

    return (
        <div className="bg-white min-h-screen">
            <div className="sticky top-0 bg-white border-b border-gray-200 z-10 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => navigate(-1)}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 text-gray-900" />
                    </button>
                    <h1 className="text-lg font-bold text-gray-900">Account</h1>
                </div>
                <button className="text-blue-600 font-semibold text-sm hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
                    Save
                </button>
            </div>

            <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Professional Role</label>
                        <input
                            type="text"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            value="alex.morgan@example.com"
                            disabled
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 bg-gray-50 text-gray-500"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
