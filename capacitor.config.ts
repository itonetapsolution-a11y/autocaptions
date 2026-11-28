import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.moonshotai.editor',
  appName: 'Moonshot AI',
  webDir: 'out',
  server: {
    // During local testing or live server APK, point to your PC or hosted URL:
    // url: 'http://192.168.1.5:3000',
    cleartext: true,
    androidScheme: 'https',
  },
  android: {
    allowMixedContent: true,
    backgroundColor: '#020617',
  },
};

export default config;
