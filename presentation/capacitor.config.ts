import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.armarix.app',
  appName: 'Armarix',
  webDir: 'dist/Presentation/browser',
  server: {
    androidScheme: 'http',
    cleartext: true
  }
};

export default config;
