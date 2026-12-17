import { useCallback, useEffect, useReducer } from "react";
import type { ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { apiFetch, SESSION_EXPIRED, TOKEN_KEY } from "../api/client";
import type { User } from "../types";
import { AuthContext } from "./AuthContext";
import type { AuthAction, AuthState } from "./AuthContext";

function authReducer(_state: AuthState, action: AuthAction): AuthState {
  return action.type === "login" ? { status: "authed", user: action.user } : { status: "anon" };
}

function initAuth(): AuthState {
  return localStorage.getItem(TOKEN_KEY) ? { status: "loading" } : { status: "anon" };
}

interface AuthResponse {
  token: string;
  user: User;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, undefined, initAuth);
  const queryClient = useQueryClient();

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    queryClient.clear();
    dispatch({ type: "logout" });
  }, [queryClient]);

  useEffect(() => {
    window.addEventListener(SESSION_EXPIRED, logout);
    return () => window.removeEventListener(SESSION_EXPIRED, logout);
  }, [logout]);

  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;

    const controller = new AbortController();
    apiFetch<User>("/auth/me", { signal: controller.signal })
      .then((user) => {
        if (!controller.signal.aborted) dispatch({ type: "login", user });
      })
      .catch(() => {
        if (!controller.signal.aborted) logout();
      });

    return () => controller.abort();
  }, [logout]);

  async function authenticate(path: string, fields: object) {
    const { token, user } = await apiFetch<AuthResponse>(
      path,
      { method: "POST", body: JSON.stringify(fields) },
      false,
    );
    localStorage.setItem(TOKEN_KEY, token);
    queryClient.clear();
    dispatch({ type: "login", user });
  }

  return (
    <AuthContext.Provider value={{
      status: state.status,
      user: state.status === "authed" ? state.user : null,
      login: (username, password) => authenticate("/auth/login", { username, password }),
      register: (username, password, displayName) =>
        authenticate("/auth/register", { username, password, displayName }),
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
}
