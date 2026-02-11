import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Lock, Bell, Shield, ChevronRight } from 'lucide-react';

export function SettingsHomeScreen() {
    const navigate = useNavigate();

    const settingsGroups = [
        {
            title: 'Account',
            items: [
                { icon: User, label: 'Account Information', path: '/settings/account' },
                { icon: Lock, label: 'Privacy', path: '/settings/privacy' },
                { icon: Shield, label: 'Security', path: '/settings/security' },
            ]
        },
        {
            title: 'Preferences',
            items: [
                { icon: Bell, label: 'Notifications', path: '/settings/notifications' },
            ]
        }
    ];

    return (
        <div className="bg-white min-h-screen">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 z-10 px-4 py-3 flex items-center gap-3">
                <button
                    onClick={() => navigate('/profile')}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                    <ArrowLeft className="w-5 h-5 text-gray-900" />
                </button>
                <h1 className="text-lg font-bold text-gray-900">Settings</h1>
            </div>

            <div className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
                {settingsGroups.map((group, idx) => (
                    <div key={idx}>
                        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">
                            {group.title}
                        </h3>
                        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                            {group.items.map((item, itemIdx) => {
                                const Icon = item.icon;
                                return (
                                    <button
                                        key={itemIdx}
                                        onClick={() => navigate(item.path)}
                                        className={`w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors ${itemIdx !== group.items.length - 1 ? 'border-b border-gray-100' : ''
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-gray-100 rounded-lg">
                                                <Icon className="w-5 h-5 text-gray-600" />
                                            </div>
                                            <span className="font-medium text-gray-900">{item.label}</span>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-gray-400" />
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}

                <div className="pt-6">
                    <button className="w-full py-3 text-red-600 font-medium hover:bg-red-50 rounded-xl transition-colors">
                        Log Out
                    </button>
                    <p className="text-center text-xs text-gray-400 mt-4">GroNxtWay v0.1.0</p>
                </div>
            </div>
        </div>
    );
}
