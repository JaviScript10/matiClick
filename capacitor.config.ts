import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.maticlick.app',
  appName: 'MatiClick',
  webDir: 'build',
  server: {
    androidScheme: 'https'
  }
};

export default config;
