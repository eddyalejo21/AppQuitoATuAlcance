import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'ec.gob.epmmop.uioapp',
  appName: 'QuitoATuAlcance',
  webDir: 'www',
  server: {
    cleartext: true,          // 🔑 Permite HTTP
    androidScheme: "http"     // 🔑 Fuerza a abrir en http:// en lugar de https://
  }
};

export default config;
