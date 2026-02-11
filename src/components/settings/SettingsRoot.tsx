import { Routes, Route } from 'react-router-dom';
import { SettingsHomeScreen } from './SettingsHomeScreen';
import { AccountSettingsScreen } from './AccountSettingsScreen';
import { PrivacySettingsScreen } from './PrivacySettingsScreen';
import { NotificationSettingsScreen } from './NotificationSettingsScreen';
import { SecuritySettingsScreen } from './SecuritySettingsScreen';

export function SettingsRoot() {
    return (
        <Routes>
            <Route path="/" element={<SettingsHomeScreen />} />
            <Route path="/account" element={<AccountSettingsScreen />} />
            <Route path="/privacy" element={<PrivacySettingsScreen />} />
            <Route path="/notifications" element={<NotificationSettingsScreen />} />
            <Route path="/security" element={<SecuritySettingsScreen />} />
        </Routes>
    );
}
