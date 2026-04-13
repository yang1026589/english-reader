'use client';

import { ThemeProvider } from '@/hooks/useTheme';
import { App } from '@/components/App';

export default function Home() {
  return (
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
}
