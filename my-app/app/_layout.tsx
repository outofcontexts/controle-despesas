import { Stack } from 'expo-router';
import { GastosProvider } from '../context/GastosContext';

export default function RootLayout() {
  return (
    <GastosProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#0f1117' },
          animation: 'slide_from_right',
        }}
      />
    </GastosProvider>
  );
}