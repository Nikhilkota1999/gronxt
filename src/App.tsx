import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import { HomeScreen } from './components/HomeScreen';
import { CoursesScreen } from './components/CoursesScreen';
import { JobsScreen } from './components/JobsScreen';
import { SearchScreen } from './components/SearchScreen';
import { MessagesScreen } from './components/MessagesScreen';
import { NotificationsScreen } from './components/NotificationsScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { ReelsViewerScreen } from './components/ReelsViewerScreen';
import { EditProfileScreen } from './components/EditProfileScreen';
import { SettingsRoot } from './components/settings/SettingsRoot';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main App Layout Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/jobs" element={<JobsScreen />} />
          <Route path="/courses" element={<CoursesScreen />} />
          <Route path="/search" element={<SearchScreen />} />
          <Route path="/notifications" element={<NotificationsScreen />} />
          <Route path="/messages" element={<MessagesScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
        </Route>

        {/* Full Screen Routes (Outside MainLayout) */}
        <Route path="/reels/:reelId" element={<ReelsViewerScreen />} />
        <Route path="/profile/edit" element={<EditProfileScreen />} />
        <Route path="/settings/*" element={<SettingsRoot />} />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}