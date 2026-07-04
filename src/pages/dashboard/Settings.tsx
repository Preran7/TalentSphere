import { useState } from 'react';
import { User, Bell, Shield, Palette, Globe, CreditCard, ChevronRight, Check, Camera, Mail, Phone, MapPin, Briefcase, IndianRupee } from 'lucide-react';

export function Settings() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'language', label: 'Language', icon: Globe },
    { id: 'billing', label: 'Billing', icon: CreditCard },
  ];

  const indianCities = [
    'Bangalore', 'Mumbai', 'Hyderabad', 'Delhi NCR', 'Pune', 'Chennai', 'Kolkata', 'Ahmedabad', 'Remote'
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">Settings</h1>
        <p className="text-zinc-500">Manage your account preferences</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-4 h-fit">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-zinc-600 hover:bg-zinc-50'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
                {activeTab === tab.id && <ChevronRight className="w-4 h-4 ml-auto" />}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <div className="bg-white rounded-2xl border border-zinc-200 p-6">
              <h2 className="text-lg font-semibold text-zinc-900 mb-6">Profile Settings</h2>

              {/* Avatar */}
              <div className="flex items-center gap-6 mb-8 p-4 bg-zinc-50 rounded-xl">
                <div className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center text-white text-3xl font-bold relative group cursor-pointer">
                  RS
                  <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-medium text-zinc-900">Rahul Sharma</h3>
                  <p className="text-sm text-zinc-500 mb-3">Full Stack Developer · Bangalore</p>
                  <div className="flex items-center gap-2">
                    <button className="btn-primary py-2 px-4 text-sm">Change Photo</button>
                    <button className="btn-secondary py-2 px-4 text-sm">Remove</button>
                  </div>
                  <p className="text-xs text-zinc-400 mt-2">JPG, PNG or GIF. 1MB max.</p>
                </div>
              </div>

              {/* Form */}
              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2 flex items-center gap-1">
                      <User className="w-4 h-4 text-zinc-400" />
                      First Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Rahul"
                      className="w-full px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2 flex items-center gap-1">
                      <User className="w-4 h-4 text-zinc-400" />
                      Last Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Sharma"
                      className="w-full px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2 flex items-center gap-1">
                    <Mail className="w-4 h-4 text-zinc-400" />
                    Email
                  </label>
                  <input
                    type="email"
                    defaultValue="rahul.sharma@example.com"
                    className="w-full px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2 flex items-center gap-1">
                    <Phone className="w-4 h-4 text-zinc-400" />
                    Phone
                  </label>
                  <input
                    type="tel"
                    defaultValue="+91 98765 43210"
                    className="w-full px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2 flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-zinc-400" />
                      Location
                    </label>
                    <select className="w-full px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900">
                      {indianCities.map((city) => (
                        <option key={city} selected={city === 'Bangalore'}>{city}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2 flex items-center gap-1">
                      <Briefcase className="w-4 h-4 text-zinc-400" />
                      Current Role
                    </label>
                    <input
                      type="text"
                      defaultValue="Full Stack Developer"
                      className="w-full px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2 flex items-center gap-1">
                      <IndianRupee className="w-4 h-4 text-zinc-400" />
                      Expected Salary (LPA)
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="text-zinc-500">₹</span>
                      <input
                        type="text"
                        defaultValue="18-35"
                        className="flex-1 px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
                      />
                      <span className="text-zinc-500">Lakhs</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-2">
                      Experience (Years)
                    </label>
                    <input
                      type="number"
                      defaultValue="3"
                      className="w-full px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-2">Bio</label>
                  <textarea
                    rows={4}
                    defaultValue="Full-stack developer with 3+ years of experience building scalable web applications. Passionate about clean code, user experience, and continuous learning. Looking for opportunities in product-based companies in Bangalore."
                    className="w-full px-4 py-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-zinc-900 focus:border-zinc-900"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-zinc-100">
                  <button className="btn-secondary px-6">Cancel</button>
                  <button className="btn-primary px-6">
                    <Check className="w-4 h-4 mr-2" />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="bg-white rounded-2xl border border-zinc-200 p-6">
              <h2 className="text-lg font-semibold text-zinc-900 mb-6">Notification Preferences</h2>
              <div className="space-y-4">
                {[
                  { label: 'Email Notifications', desc: 'Receive updates via email', checked: true },
                  { label: 'Push Notifications', desc: 'Browser push notifications', checked: true },
                  { label: 'Weekly Progress Reports', desc: 'Your learning summary every week', checked: true },
                  { label: 'Job Alerts', desc: 'New job matches for your profile', checked: true },
                  { label: 'Interview Reminders', desc: 'Upcoming interview notifications', checked: true },
                  { label: 'Community Updates', desc: 'New discussions and replies', checked: false },
                  { label: 'Promotional Emails', desc: 'Offers and feature updates', checked: false },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-4 bg-zinc-50 rounded-xl">
                    <div>
                      <span className="font-medium text-zinc-900">{item.label}</span>
                      <p className="text-xs text-zinc-500 mt-0.5">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={item.checked} className="sr-only peer" />
                      <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-zinc-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-zinc-900"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="bg-white rounded-2xl border border-zinc-200 p-6">
              <h2 className="text-lg font-semibold text-zinc-900 mb-6">Security Settings</h2>
              <div className="space-y-4">
                <div className="p-4 bg-zinc-50 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium text-zinc-900">Change Password</span>
                      <p className="text-xs text-zinc-500 mt-0.5">Last changed 30 days ago</p>
                    </div>
                    <button className="btn-secondary py-2 px-4 text-sm">Update</button>
                  </div>
                </div>
                <div className="p-4 bg-zinc-50 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium text-zinc-900">Two-Factor Authentication</span>
                      <p className="text-xs text-zinc-500 mt-0.5">Add extra security to your account</p>
                    </div>
                    <button className="btn-primary py-2 px-4 text-sm">Enable</button>
                  </div>
                </div>
                <div className="p-4 bg-zinc-50 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium text-zinc-900">Active Sessions</span>
                      <p className="text-xs text-zinc-500 mt-0.5">Manage your logged in devices</p>
                    </div>
                    <span className="text-sm text-zinc-600">2 devices</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab !== 'profile' && activeTab !== 'notifications' && activeTab !== 'security' && (
            <div className="bg-white rounded-2xl border border-zinc-200 p-6">
              <h2 className="text-lg font-semibold text-zinc-900 mb-4">{tabs.find((t) => t.id === activeTab)?.label}</h2>
              <p className="text-zinc-600">This section is coming soon.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
