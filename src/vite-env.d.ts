/// <reference types="vite/client" />

// Allow importing PDF and other static assets as strings
declare module "*.pdf" {
  const src: string;
  export default src;
}
