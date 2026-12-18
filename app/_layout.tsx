import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { initializeNotifications } from '../src/services/notifications';

export default function RootLayout() {
  useEffect(() => { initializeNotifications().catch(console.warn); }, []);
  return <>
    <StatusBar style="dark" />
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#F8F7FC' } }} />
  </>;
}