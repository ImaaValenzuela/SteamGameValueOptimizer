/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_IGDB_CLIENT_ID: string;
  readonly VITE_IGDB_ACCESS_TOKEN: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
