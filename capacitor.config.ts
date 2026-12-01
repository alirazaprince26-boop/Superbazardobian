import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'pk.superbazardobain.app',
  appName: 'Super Bazar Dobain',
  webDir: 'dist',
  bundledWebRuntime: false,
  plugins: {
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#a90018'
    }
  }
};

export default config;
