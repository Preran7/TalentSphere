import { Bell, CheckCircle, BookOpen, Code2, Briefcase, MessageCircle, Trophy, Flame } from 'lucide-react';
import { useUser } from '../../hooks/useUser';

export function Notifications() {
  const { state, markNotificationRead, markAllNotificationsRead } = useUser();

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'learning':
        return <BookOpen className="w-4 h-4" />;
      case 'coding':
        return <Code2 className="w-4 h-4" />;
      case 'job':
        return <Briefcase className="w-4 h-4" />;
      case 'interview':
        return <MessageCircle className="w-4 h-4" />;
      case 'achievement':
        return <Trophy className="w-4 h-4" />;
      case 'streak':
        return <Flame className="w-4 h-4" />;
      default:
        return <Bell className="w-4 h-4" />;
    }
  };

  const handleNotificationClick = (id: string) => {
    markNotificationRead(id);
  };

  const handleMarkAllRead = () => {
    markAllNotificationsRead();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">Notifications</h1>
          <p className="text-zinc-500">
            {state.notifications.filter(n => !n.read).length > 0
              ? `${state.notifications.filter(n => !n.read).length} unread notifications`
              : 'All caught up!'}
          </p>
        </div>
        {state.notifications.filter(n => !n.read).length > 0 && (
          <button
            onClick={handleMarkAllRead}
            className="text-sm text-zinc-600 font-medium hover:text-zinc-900 transition-colors flex items-center gap-1.5"
          >
            <CheckCircle className="w-4 h-4" />
            Mark all as read
          </button>
        )}
      </div>

      {/* Notification List */}
      <div className="bg-white rounded-xl border border-zinc-200 divide-y divide-zinc-100 overflow-hidden">
        {state.notifications.length === 0 ? (
          <div className="p-12 text-center">
            <Bell className="w-12 h-12 text-zinc-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-zinc-900 mb-2">No notifications yet</h3>
            <p className="text-sm text-zinc-500">We'll let you know when something important happens</p>
          </div>
        ) : (
          state.notifications.map((notification) => (
            <div
              key={notification.id}
              onClick={() => handleNotificationClick(notification.id)}
              className={`p-5 transition-all cursor-pointer hover:bg-zinc-50 ${
                !notification.read ? 'bg-zinc-50 border-l-2 border-l-zinc-900' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                  notification.read ? 'bg-zinc-50 text-zinc-400' : 'bg-zinc-100 text-zinc-600'
                }`}>
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className={`font-medium transition-colors ${
                        notification.read ? 'text-zinc-400' : 'text-zinc-900'
                      }`}>
                        {notification.title}
                      </h3>
                      <p className={`text-sm mt-0.5 ${
                        notification.read ? 'text-zinc-300' : 'text-zinc-500'
                      }`}>
                        {notification.desc}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {!notification.read && (
                        <span className="w-1.5 h-1.5 bg-zinc-900 rounded-full animate-pulse" />
                      )}
                      <span className={`text-xs whitespace-nowrap ${
                        notification.read ? 'text-zinc-300' : 'text-zinc-400'
                      }`}>
                        {notification.time}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Notification Stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-zinc-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center">
              <Bell className="w-5 h-5 text-zinc-600" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-zinc-900">{state.notifications.length}</p>
              <p className="text-xs text-zinc-500">Total notifications</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-zinc-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center">
              <span className="text-white font-medium text-sm">
                {state.notifications.filter(n => !n.read).length}
              </span>
            </div>
            <div>
              <p className="text-2xl font-semibold text-zinc-900">
                {state.notifications.filter(n => !n.read).length}
              </p>
              <p className="text-xs text-zinc-500">Unread</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-zinc-200 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center">
              <Trophy className="w-5 h-5 text-zinc-600" />
            </div>
            <div>
              <p className="text-2xl font-semibold text-zinc-900">
                {state.notifications.filter(n => n.type === 'achievement').length}
              </p>
              <p className="text-xs text-zinc-500">Achievements</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
