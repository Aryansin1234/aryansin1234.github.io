/** The chatbot needs the /api/chat serverless function, which static hosts (GitHub Pages) can't run. */
export const CHAT_ENABLED = import.meta.env.VITE_DISABLE_CHAT !== "true";
