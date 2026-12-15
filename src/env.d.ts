/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  readonly PUBLIC_FORMSPREE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
