import { Bell, Heart, UserPlus, Clock } from 'lucide-react';

const connectionRequests = [
  {
    id: 1,
    name: 'David Kim',
    role: 'Senior SWE at Google',
    avatar: 'https://i.pravatar.cc/150?img=20',
    mutual: 12,
    time: '2h ago'
  },
  {
    id: 2,
    name: 'Rachel Green',
    role: 'Product Designer',
    avatar: 'https://i.pravatar.cc/150?img=21',
    mutual: 5,
    time: '4h ago'
  },
  {
    id: 3,
    name: 'James Wilson',
    role: 'Tech Lead at Meta',
    avatar: 'https://i.pravatar.cc/150?img=22',
    mutual: 8,
    time: '1d ago'
  },
];

const generalNotifications = [
  {
    id: 1,
    type: 'like',
    content: 'Sarah Chen liked your post about AWS Architecture',
    time: '15m ago',
    read: false,
    avatar: 'https://i.pravatar.cc/150?img=10'
  },
  {
    id: 2,
    type: 'comment',
    content: 'Alex Rodriguez commented: "Great insights! 🚀"',
    time: '1h ago',
    read: false,
    avatar: 'https://i.pravatar.cc/150?img=11'
  },
  {
    id: 3,
    type: 'job',
    content: 'New job alert: Senior Frontend Developer at Netflix matches your profile',
    time: '3h ago',
    read: true,
    avatar: 'https://images.unsplash.com/photo-1579389083078-4e7018379f7e?w=150&h=150&fit=crop'
  }
];

export function NotificationsScreen() {
  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-10 px-4 md:px-6 py-3 md:py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 md:w-6 md:h-6 text-gray-900" />
            <h2 className="text-lg md:text-xl font-bold text-gray-900">Notifications</h2>
          </div>
          <button className="text-sm text-blue-600 font-medium hover:text-blue-700">
            Mark all as read
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 md:px-6 py-4 md:py-6 space-y-6">
        {/* Connection Requests Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-blue-600" />
              Connection Requests
              <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full">
                {connectionRequests.length}
              </span>
            </h3>
            <button className="text-sm text-gray-500 hover:text-gray-900">See all</button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {connectionRequests.map((request, idx) => (
              <div 
                key={request.id} 
                className={`p-4 flex items-center gap-4 ${
                  idx !== connectionRequests.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <img 
                  src={request.avatar} 
                  alt={request.name} 
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm md:text-base">{request.name}</h4>
                      <p className="text-gray-500 text-xs md:text-sm">{request.role}</p>
                    </div>
                    <span className="text-xs text-gray-400">{request.time}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                    <UserPlus className="w-3 h-3" />
                    {request.mutual} mutual connections
                  </p>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                    Accept
                  </button>
                  <button className="px-4 py-1.5 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                    Ignore
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Notifications Section */}
        <section>
          <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-gray-600" />
            Recent
          </h3>
          <div className="space-y-3">
            {generalNotifications.map((notification) => (
              <div 
                key={notification.id}
                className={`flex gap-4 p-4 rounded-xl transition-colors ${
                  notification.read ? 'bg-white' : 'bg-blue-50/50'
                } border border-gray-100 hover:border-blue-200`}
              >
                <div className="relative">
                  <img 
                    src={notification.avatar} 
                    alt="Avatar" 
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center border border-gray-100 shadow-sm">
                    {notification.type === 'like' && <Heart className="w-3 h-3 text-red-500 fill-red-500" />}
                    {notification.type === 'comment' && <div className="w-3 h-3 text-blue-500">💬</div>}
                    {notification.type === 'job' && <div className="w-3 h-3 text-purple-500">💼</div>}
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900 leading-snug">
                    <span className="font-medium">{notification.content.split(':')[0]}</span>
                    {notification.content.includes(':') && (
                      <span className="text-gray-600">{notification.content.substring(notification.content.indexOf(':'))}</span>
                    )}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                </div>
                {!notification.read && (
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
