import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.twinjump.game',
  appName: 'Twin Jump',
  webDir: 'dist',
  backgroundColor: '#0f172a',
  android: {
    allowMixedContent: true,
    backgroundColor: '#0f172a',
  },
};

export default config;
