import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { 
  User, Camera, Mail, Calendar, Shield, Edit3, Save, X, Upload, 
  MapPin, Phone, Globe, Briefcase, Award, Star, Settings, 
  Lock, Eye, EyeOff, Check
} from 'lucide-react';

const Profile: React.FC = () => {
  const { user, updateProfile, changePassword, isLoading } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const { showToast } = useToast();
  
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'preferences'>('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    avatar: user?.avatar || '',
    bio: user?.bio || '',
    location: user?.location || '',
    phone: user?.phone || '',
    website: user?.website || '',
    profession: user?.profession || '',
    company: user?.company || '',
    birthday: user?.birthday || ''
  });
  
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string>('');

  useEffect(() => {
    if (user) {
      console.log('User updated, syncing profile data:', user);
      setProfileData({
        name: user.name || '',
        email: user.email || '',
        avatar: user.avatar || '',
        bio: user.bio || '',
        location: user.location || '',
        phone: user.phone || '',
        website: user.website || '',
        profession: user.profession || '',
        company: user.company || '',
        birthday: user.birthday || ''
      });
    }
  }, [user]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        showToast('File size must be less than 5MB', 'error');
        return;
      }
      
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onload = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      let finalAvatarUrl = profileData.avatar;
      
      // If user uploaded a new avatar, convert to base64 for demo
      if (avatarFile && avatarPreview) {
        finalAvatarUrl = avatarPreview;
      }
      
      console.log('Updating profile with data:', {
        ...profileData,
        avatar: finalAvatarUrl
      });
      
      await updateProfile({
        ...profileData,
        avatar: finalAvatarUrl
      });
      
      // Force a re-render by updating the profileData with the new user data
      if (user) {
        setProfileData({
          name: user.name || '',
          email: user.email || '',
          avatar: finalAvatarUrl || user.avatar || '',
          bio: user.bio || '',
          location: user.location || '',
          phone: user.phone || '',
          website: user.website || '',
          profession: user.profession || '',
          company: user.company || '',
          birthday: user.birthday || ''
        });
      }
      
      setIsEditing(false);
      setAvatarFile(null);
      setAvatarPreview('');
      showToast('Profile updated successfully!', 'success');
    } catch (error) {
      console.error('Profile update error:', error);
      showToast('Failed to update profile', 'error');
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }
    
    if (passwordData.newPassword.length < 6) {
      showToast('Password must be at least 6 characters', 'error');
      return;
    }
    
    try {
      const result = await changePassword(passwordData.currentPassword, passwordData.newPassword);
      if (result.success) {
        setIsChangingPassword(false);
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        showToast('Password updated successfully!', 'success');
      } else {
        showToast(result.message || 'Failed to update password', 'error');
      }
    } catch (error) {
      showToast('Failed to update password', 'error');
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Not set';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateProfileCompletion = () => {
    const fields = [
      profileData.name,
      profileData.email,
      profileData.avatar,
      profileData.bio,
      profileData.location,
      profileData.profession
    ];
    const filledFields = fields.filter(field => field && field.trim()).length;
    return Math.round((filledFields / fields.length) * 100);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading profile...</p>
        </div>
      </div>
    );
  }

  const profileCompletion = calculateProfileCompletion();

  return (
    <div className={`min-h-screen pt-20 pb-10 transition-colors duration-300 ${
      isDarkMode ? 'bg-black' : 'bg-gray-50'
    }`}>
      {/* Futuristic Background Effects - only in dark mode */}
      {isDarkMode && (
        <>
          <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-black to-purple-900/20 pointer-events-none"></div>
          <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.1),transparent_50%)] pointer-events-none"></div>
        </>
      )}
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-gray-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-2xl p-8 mb-8 cyber-glow">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">
            {/* Avatar Section */}
            <div className="relative">
              <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden border-4 border-cyan-400/50 cyber-glow">
                <img
                  src={avatarPreview || profileData.avatar || `https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400`}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {isEditing && (
                <label className="absolute bottom-2 right-2 bg-cyan-500 hover:bg-cyan-600 text-black p-2 rounded-full cursor-pointer transition-colors cyber-glow">
                  <Camera size={16} />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* User Info */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                <div>
                  <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    {profileData.name}
                  </h1>
                  <p className="text-gray-400 text-lg">{profileData.profession || 'Digital Citizen'}</p>
                  {profileData.company && (
                    <p className="text-cyan-400 text-sm">@ {profileData.company}</p>
                  )}
                </div>
                
                <div className="flex items-center gap-4 mt-4 sm:mt-0">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-cyan-400">{profileCompletion}%</div>
                    <div className="text-xs text-gray-400">Complete</div>
                  </div>
                  
                  {!isEditing ? (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white rounded-lg transition-all cyber-glow"
                    >
                      <Edit3 size={16} />
                      Edit Profile
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setIsEditing(false);
                          setAvatarFile(null);
                          setAvatarPreview('');
                        }}
                        className="p-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Profile Completion Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
                  <span>Profile Completion</span>
                  <span>{profileCompletion}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-cyan-400 to-purple-400 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${profileCompletion}%` }}
                  ></div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-600">
                  <div className="flex items-center gap-2 text-cyan-400">
                    <Shield size={16} />
                    <span className="text-sm">{user?.provider === 'google' ? 'Google' : 'Local'}</span>
                  </div>
                </div>
                <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-600">
                  <div className="flex items-center gap-2 text-purple-400">
                    <Star size={16} />
                    <span className="text-sm">{user?.role || 'User'}</span>
                  </div>
                </div>
                <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-600">
                  <div className="flex items-center gap-2 text-green-400">
                    <Check size={16} />
                    <span className="text-sm">{user?.isVerified ? 'Verified' : 'Unverified'}</span>
                  </div>
                </div>
                <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-600">
                  <div className="flex items-center gap-2 text-blue-400">
                    <Calendar size={16} />
                    <span className="text-sm">Joined {formatDate(user?.createdAt)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-gray-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-xl mb-8">
          <div className="flex">
            {[
              { id: 'profile', label: 'Profile', icon: User },
              { id: 'security', label: 'Security', icon: Lock },
              { id: 'preferences', label: 'Preferences', icon: Settings }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 font-medium transition-all ${
                    activeTab === tab.id
                      ? 'text-cyan-400 border-b-2 border-cyan-400 bg-cyan-400/10'
                      : 'text-gray-400 hover:text-cyan-300 hover:bg-gray-800/50'
                  }`}
                >
                  <Icon size={20} />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {activeTab === 'profile' && (
              <>
                {/* Personal Information */}
                <div className="bg-gray-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6 cyber-glow">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-cyan-400">Personal Information</h3>
                  </div>

                  {isEditing ? (
                    <form onSubmit={handleProfileUpdate} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                          <input
                            type="text"
                            value={profileData.name}
                            onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none cyber-glow"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                          <input
                            type="email"
                            value={profileData.email}
                            onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none cyber-glow"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">Profession</label>
                          <input
                            type="text"
                            value={profileData.profession}
                            onChange={(e) => setProfileData({ ...profileData, profession: e.target.value })}
                            placeholder="e.g., Software Developer"
                            className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none cyber-glow"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">Company</label>
                          <input
                            type="text"
                            value={profileData.company}
                            onChange={(e) => setProfileData({ ...profileData, company: e.target.value })}
                            placeholder="e.g., Tech Corp"
                            className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none cyber-glow"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
                          <input
                            type="text"
                            value={profileData.location}
                            onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                            placeholder="e.g., San Francisco, CA"
                            className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none cyber-glow"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                          <input
                            type="tel"
                            value={profileData.phone}
                            onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                            placeholder="e.g., +1 (555) 123-4567"
                            className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none cyber-glow"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">Website</label>
                          <input
                            type="url"
                            value={profileData.website}
                            onChange={(e) => setProfileData({ ...profileData, website: e.target.value })}
                            placeholder="e.g., https://yourwebsite.com"
                            className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none cyber-glow"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">Birthday</label>
                          <input
                            type="date"
                            value={profileData.birthday}
                            onChange={(e) => setProfileData({ ...profileData, birthday: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none cyber-glow"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Bio</label>
                        <textarea
                          value={profileData.bio}
                          onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                          placeholder="Tell us about yourself..."
                          rows={4}
                          className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none cyber-glow resize-none"
                        />
                      </div>

                      <div className="flex gap-4 pt-4">
                        <button
                          type="submit"
                          disabled={isLoading}
                          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white rounded-lg transition-all cyber-glow disabled:opacity-50"
                        >
                          <Save size={16} />
                          {isLoading ? 'Saving...' : 'Save Changes'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setIsEditing(false);
                            setAvatarFile(null);
                            setAvatarPreview('');
                          }}
                          className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex items-center gap-3">
                          <User size={20} className="text-cyan-400" />
                          <div>
                            <p className="text-sm text-gray-400">Name</p>
                            <p className="text-white">{profileData.name}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <Mail size={20} className="text-cyan-400" />
                          <div>
                            <p className="text-sm text-gray-400">Email</p>
                            <p className="text-white">{profileData.email}</p>
                          </div>
                        </div>

                        {profileData.profession && (
                          <div className="flex items-center gap-3">
                            <Briefcase size={20} className="text-cyan-400" />
                            <div>
                              <p className="text-sm text-gray-400">Profession</p>
                              <p className="text-white">{profileData.profession}</p>
                            </div>
                          </div>
                        )}

                        {profileData.company && (
                          <div className="flex items-center gap-3">
                            <Award size={20} className="text-cyan-400" />
                            <div>
                              <p className="text-sm text-gray-400">Company</p>
                              <p className="text-white">{profileData.company}</p>
                            </div>
                          </div>
                        )}

                        {profileData.location && (
                          <div className="flex items-center gap-3">
                            <MapPin size={20} className="text-cyan-400" />
                            <div>
                              <p className="text-sm text-gray-400">Location</p>
                              <p className="text-white">{profileData.location}</p>
                            </div>
                          </div>
                        )}

                        {profileData.phone && (
                          <div className="flex items-center gap-3">
                            <Phone size={20} className="text-cyan-400" />
                            <div>
                              <p className="text-sm text-gray-400">Phone</p>
                              <p className="text-white">{profileData.phone}</p>
                            </div>
                          </div>
                        )}

                        {profileData.website && (
                          <div className="flex items-center gap-3">
                            <Globe size={20} className="text-cyan-400" />
                            <div>
                              <p className="text-sm text-gray-400">Website</p>
                              <a href={profileData.website} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                                {profileData.website}
                              </a>
                            </div>
                          </div>
                        )}

                        {profileData.birthday && (
                          <div className="flex items-center gap-3">
                            <Calendar size={20} className="text-cyan-400" />
                            <div>
                              <p className="text-sm text-gray-400">Birthday</p>
                              <p className="text-white">{formatDate(profileData.birthday)}</p>
                            </div>
                          </div>
                        )}
                      </div>

                      {profileData.bio && (
                        <div className="pt-4 border-t border-gray-700">
                          <p className="text-sm text-gray-400 mb-2">Bio</p>
                          <p className="text-white leading-relaxed">{profileData.bio}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </>
            )}

            {activeTab === 'security' && (
              <>
                {/* Security Settings */}
                <div className="bg-gray-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6 cyber-glow">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-cyan-400">Security Settings</h3>
                    <Lock className="text-cyan-400" size={24} />
                  </div>

                  {/* Password Change Section */}
                  <div className="border-b border-gray-700 pb-6 mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="text-lg font-semibold text-white">Change Password</h4>
                        <p className="text-gray-400 text-sm">Update your password to keep your account secure</p>
                      </div>
                      {!isChangingPassword && (
                        <button
                          onClick={() => setIsChangingPassword(true)}
                          className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg transition-all cyber-glow"
                        >
                          Change Password
                        </button>
                      )}
                    </div>

                    {isChangingPassword && (
                      <form onSubmit={handlePasswordChange} className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">Current Password</label>
                          <div className="relative">
                            <input
                              type={showCurrentPassword ? 'text' : 'password'}
                              value={passwordData.currentPassword}
                              onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                              className="w-full px-4 py-3 pr-12 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none cyber-glow"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-cyan-400"
                            >
                              {showCurrentPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">New Password</label>
                          <div className="relative">
                            <input
                              type={showNewPassword ? 'text' : 'password'}
                              value={passwordData.newPassword}
                              onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                              className="w-full px-4 py-3 pr-12 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none cyber-glow"
                              required
                            />
                            <button
                              type="button"
                              onClick={() => setShowNewPassword(!showNewPassword)}
                              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-cyan-400"
                            >
                              {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">Confirm New Password</label>
                          <input
                            type="password"
                            value={passwordData.confirmPassword}
                            onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                            className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none cyber-glow"
                            required
                          />
                        </div>

                        <div className="flex gap-4 pt-4">
                          <button
                            type="submit"
                            disabled={isLoading}
                            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg transition-all cyber-glow disabled:opacity-50"
                          >
                            <Save size={16} />
                            {isLoading ? 'Updating...' : 'Update Password'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setIsChangingPassword(false);
                              setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                            }}
                            className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    )}
                  </div>

                  {/* Account Security Info */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-600">
                      <div className="flex items-center gap-3">
                        <Shield className="text-green-400" size={20} />
                        <div>
                          <p className="text-white font-medium">Account Verification</p>
                          <p className="text-sm text-gray-400">
                            {user?.isVerified ? 'Your account is verified' : 'Account not verified'}
                          </p>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs ${user?.isVerified ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                        {user?.isVerified ? 'Verified' : 'Pending'}
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-600">
                      <div className="flex items-center gap-3">
                        <Calendar className="text-blue-400" size={20} />
                        <div>
                          <p className="text-white font-medium">Last Login</p>
                          <p className="text-sm text-gray-400">{formatDate(user?.lastLogin)}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-600">
                      <div className="flex items-center gap-3">
                        <User className="text-purple-400" size={20} />
                        <div>
                          <p className="text-white font-medium">Account Created</p>
                          <p className="text-sm text-gray-400">{formatDate(user?.createdAt)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'preferences' && (
              <>
                {/* Preferences */}
                <div className="bg-gray-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6 cyber-glow">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-cyan-400">Preferences</h3>
                    <Settings className="text-cyan-400" size={24} />
                  </div>

                  <div className="space-y-6">
                    {/* Theme Preferences */}
                    <div className="border-b border-gray-700 pb-6">
                      <h4 className="text-lg font-semibold text-white mb-4">Theme & Display</h4>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-600">
                          <div>
                            <p className="text-white font-medium">Dark Mode</p>
                            <p className="text-sm text-gray-400">Toggle between dark and light themes</p>
                          </div>
                          <button
                            onClick={toggleTheme}
                            className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${
                              isDarkMode ? 'bg-cyan-500' : 'bg-gray-600'
                            }`}
                          >
                            <div 
                              className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${
                                isDarkMode ? 'right-1' : 'left-1'
                              }`}
                            ></div>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Notification Preferences */}
                    <div className="border-b border-gray-700 pb-6">
                      <h4 className="text-lg font-semibold text-white mb-4">Notifications</h4>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-600">
                          <div>
                            <p className="text-white font-medium">Email Notifications</p>
                            <p className="text-sm text-gray-400">Receive updates via email</p>
                          </div>
                          <div className="bg-gray-600 w-12 h-6 rounded-full relative cursor-pointer">
                            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-600">
                          <div>
                            <p className="text-white font-medium">Push Notifications</p>
                            <p className="text-sm text-gray-400">Get notified about new activities</p>
                          </div>
                          <div className="bg-cyan-500 w-12 h-6 rounded-full relative cursor-pointer">
                            <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Privacy Settings */}
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-4">Privacy</h4>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-600">
                          <div>
                            <p className="text-white font-medium">Public Profile</p>
                            <p className="text-sm text-gray-400">Make your profile visible to others</p>
                          </div>
                          <div className="bg-cyan-500 w-12 h-6 rounded-full relative cursor-pointer">
                            <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-600">
                          <div>
                            <p className="text-white font-medium">Show Online Status</p>
                            <p className="text-sm text-gray-400">Let others see when you're online</p>
                          </div>
                          <div className="bg-gray-600 w-12 h-6 rounded-full relative cursor-pointer">
                            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Completion Card */}
            <div className="bg-gray-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6 cyber-glow">
              <h3 className="text-lg font-bold text-cyan-400 mb-4">Profile Strength</h3>
              
              <div className="relative w-24 h-24 mx-auto mb-4">
                <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="rgba(75, 85, 99, 0.5)"
                    strokeWidth="3"
                  />
                  <path
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="3"
                    strokeDasharray={`${profileCompletion}, 100`}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold text-cyan-400">{profileCompletion}%</span>
                </div>
              </div>

              <div className="space-y-2">
                {[
                  { label: 'Basic Info', completed: !!(profileData.name && profileData.email) },
                  { label: 'Profile Picture', completed: !!profileData.avatar },
                  { label: 'Bio', completed: !!profileData.bio },
                  { label: 'Contact Info', completed: !!(profileData.location || profileData.phone) },
                  { label: 'Professional Info', completed: !!(profileData.profession || profileData.company) }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${item.completed ? 'bg-green-400' : 'bg-gray-600'}`}></div>
                    <span className={`text-sm ${item.completed ? 'text-green-400' : 'text-gray-400'}`}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gray-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-xl p-6 cyber-glow">
              <h3 className="text-lg font-bold text-cyan-400 mb-4">Quick Actions</h3>
              
              <div className="space-y-3">
                <button
                  onClick={() => {
                    setActiveTab('profile');
                    setIsEditing(true);
                  }}
                  className="w-full flex items-center gap-3 p-3 bg-gray-800/50 hover:bg-gray-700/50 rounded-lg transition-colors border border-gray-600"
                >
                  <Edit3 size={16} className="text-cyan-400" />
                  <span className="text-white">Edit Profile</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab('security');
                    setIsChangingPassword(true);
                  }}
                  className="w-full flex items-center gap-3 p-3 bg-gray-800/50 hover:bg-gray-700/50 rounded-lg transition-colors border border-gray-600"
                >
                  <Lock size={16} className="text-purple-400" />
                  <span className="text-white">Change Password</span>
                </button>

                <button className="w-full flex items-center gap-3 p-3 bg-gray-800/50 hover:bg-gray-700/50 rounded-lg transition-colors border border-gray-600">
                  <Upload size={16} className="text-blue-400" />
                  <span className="text-white">Upload Avatar</span>
                </button>
              </div>
            </div>

            {/* Account Stats */}
            <div className={`backdrop-blur-sm border rounded-xl p-6 ${
              isDarkMode 
                ? 'bg-gray-900/50 border-cyan-500/30 cyber-glow' 
                : 'bg-white border-gray-200 shadow-lg'
            }`}>
              <h3 className={`text-lg font-bold mb-4 ${
                isDarkMode ? 'text-cyan-400' : 'text-blue-600'
              }`}>Account Stats</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Account Type</span>
                  <span className={`font-medium ${
                    isDarkMode ? 'text-cyan-400' : 'text-blue-600'
                  }`}>{user?.provider === 'google' ? 'Google' : 'Local'}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Role</span>
                  <span className={`font-medium ${
                    isDarkMode ? 'text-purple-400' : 'text-purple-600'
                  }`}>{user?.role || 'User'}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Status</span>
                  <span className={`font-medium ${
                    user?.isVerified 
                      ? (isDarkMode ? 'text-green-400' : 'text-green-600')
                      : (isDarkMode ? 'text-yellow-400' : 'text-yellow-600')
                  }`}>
                    {user?.isVerified ? 'Verified' : 'Unverified'}
                  </span>
                </div>
                  <div className="flex justify-between items-center">
                  <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Member Since</span>
                  <span className={`font-medium ${
                    isDarkMode ? 'text-blue-400' : 'text-blue-600'
                  }`}>
                    {user?.createdAt ? new Date(user.createdAt).getFullYear() : 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;