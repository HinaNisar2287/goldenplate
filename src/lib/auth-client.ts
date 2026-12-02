
import { createAuthClient } from "better-auth/react";

const authURL =
  process.env.NEXT_PUBLIC_APP_URL?.trim() ||
  "http://localhost:3000";

export const authClient = createAuthClient({
  baseURL: authURL,
});

export const {
  signIn,
  signUp,
  signOut,
  useSession,
} = authClient;
