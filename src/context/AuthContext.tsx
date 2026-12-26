<<<<<<< HEAD
import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { ApiUser, api } from '../services/api.js';
import { Language, translations, TranslationDictionary } from '../i18n/translations.js';

interface ToastNotification {
  id: string;
  type: 'success' | 'error' | 'info';
=======
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from "react";
import { ApiUser, api } from "../services/api.js";
import {
  Language,
  translations,
  TranslationDictionary,
} from "../i18n/translations.js";

interface ToastNotification {
  id: string;
  type: "success" | "error" | "info";
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  message: string;
}

interface AuthContextType {
  user: ApiUser | null;
  token: string | null;
  isLoading: boolean;
  language: Language;
  t: TranslationDictionary;
  tr: (en: string, km: string) => string;
  setLanguage: (lang: Language) => void;
  login: (token: string, user: ApiUser) => void;
  logout: () => void;
  updateUser: (updatedUser: Partial<ApiUser>) => void;
  refreshUser: () => Promise<void>;
  toasts: ToastNotification[];
<<<<<<< HEAD
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
=======
  showToast: (message: string, type?: "success" | "error" | "info") => void;
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  removeToast: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

<<<<<<< HEAD
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
=======
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  const [user, setUser] = useState<ApiUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [language, setLanguageState] = useState<Language>(
<<<<<<< HEAD
    (localStorage.getItem('sams_lang') as Language) || 'en'
=======
    (localStorage.getItem("sams_lang") as Language) || "en",
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  );
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const sessionVersionRef = useRef<number>(0);

  const t = translations[language] || translations.en;
<<<<<<< HEAD
  const tr = (en: string, km: string) => (language === 'km' ? km : en);
=======
  const tr = (en: string, km: string) => (language === "km" ? km : en);
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

<<<<<<< HEAD
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
=======
  const showToast = (
    message: string,
    type: "success" | "error" | "info" = "info",
  ) => {
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
<<<<<<< HEAD
    localStorage.setItem('sams_lang', lang);
=======
    localStorage.setItem("sams_lang", lang);
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  };

  const persistCachedUser = (u: ApiUser | null) => {
    try {
      if (u) {
<<<<<<< HEAD
        localStorage.setItem('sams_auth_user', JSON.stringify(u));
      } else {
        localStorage.removeItem('sams_auth_user');
=======
        localStorage.setItem("sams_auth_user", JSON.stringify(u));
      } else {
        localStorage.removeItem("sams_auth_user");
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
      }
    } catch {
      // Ignore storage quota errors
    }
  };

  const clearSessionLocal = () => {
    sessionVersionRef.current += 1;
<<<<<<< HEAD
    localStorage.removeItem('sams_auth_token');
=======
    localStorage.removeItem("sams_auth_token");
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    persistCachedUser(null);
    api.setAuthToken(null);
    setToken(null);
    setUser(null);
  };

  const login = (newToken: string, newUser: ApiUser) => {
    if (!newToken || !newUser) {
<<<<<<< HEAD
      console.warn('Attempted login with missing token or user payload');
      return;
    }
    sessionVersionRef.current += 1;
    localStorage.setItem('sams_auth_token', newToken);
=======
      console.warn("Attempted login with missing token or user payload");
      return;
    }
    sessionVersionRef.current += 1;
    localStorage.setItem("sams_auth_token", newToken);
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    persistCachedUser(newUser);
    api.setAuthToken(newToken);
    setToken(newToken);
    setUser(newUser);
    const displayName =
<<<<<<< HEAD
      language === 'km'
        ? newUser.nameKhmer || newUser.nameEnglish || newUser.name || 'អ្នកប្រើប្រាស់'
        : newUser.nameEnglish || newUser.name || 'User';
    showToast(
      language === 'km' ? `សូមស្វាគមន៍ត្រឡប់មកវិញ, ${displayName}!` : `Welcome back, ${displayName}!`,
      'success'
=======
      language === "km"
        ? newUser.nameKhmer ||
          newUser.nameEnglish ||
          newUser.name ||
          "អ្នកប្រើប្រាស់"
        : newUser.nameEnglish || newUser.name || "User";
    showToast(
      language === "km"
        ? `សូមស្វាគមន៍ត្រឡប់មកវិញ, ${displayName}!`
        : `Welcome back, ${displayName}!`,
      "success",
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    );
  };

  const logout = () => {
    sessionVersionRef.current += 1;
    if (api.getAuthToken()) {
      void api.logout().catch(() => {});
    }
<<<<<<< HEAD
    localStorage.removeItem('sams_auth_token');
=======
    localStorage.removeItem("sams_auth_token");
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    persistCachedUser(null);
    api.setAuthToken(null);
    setToken(null);
    setUser(null);
    showToast(
<<<<<<< HEAD
      language === 'km' ? 'បានចាកចេញដោយជោគជ័យ។' : 'Signed out successfully.',
      'info'
=======
      language === "km" ? "បានចាកចេញដោយជោគជ័យ។" : "Signed out successfully.",
      "info",
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    );
  };

  const updateUser = (updatedUser: Partial<ApiUser>) => {
    setUser((prev) => {
<<<<<<< HEAD
      const next = prev ? { ...prev, ...updatedUser } : (updatedUser as ApiUser);
=======
      const next = prev
        ? { ...prev, ...updatedUser }
        : (updatedUser as ApiUser);
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
      persistCachedUser(next);
      return next;
    });
  };

  const refreshUser = async () => {
    const requestToken = api.getAuthToken();
    const requestVersion = sessionVersionRef.current;
    if (!requestToken) {
      setUser(null);
      persistCachedUser(null);
      setIsLoading(false);
      return;
    }
    try {
      const res = await api.getCurrentUser();
      if (
        sessionVersionRef.current !== requestVersion ||
        api.getAuthToken() !== requestToken
      ) {
        return;
      }
      const fetchedUser = res.user || (res as any).data?.user;
      if (res.success && fetchedUser) {
        setUser(fetchedUser);
        persistCachedUser(fetchedUser);
      }
    } catch (err: any) {
      if (
        sessionVersionRef.current !== requestVersion ||
        api.getAuthToken() !== requestToken
      ) {
        return;
      }
<<<<<<< HEAD
      console.warn('Failed to fetch user session:', err);
=======
      console.warn("Failed to fetch user session:", err);
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
      if (err?.status === 401 || err?.status === 403) {
        clearSessionLocal();
      }
    } finally {
      if (sessionVersionRef.current === requestVersion) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hasExplicitTokenLink =
<<<<<<< HEAD
      params.has('resetToken') ||
      params.has('token') ||
      params.has('activationToken') ||
      params.has('invitationToken') ||
      window.location.pathname.includes('activate') ||
      window.location.pathname.includes('reset-password');
=======
      params.has("resetToken") ||
      params.has("token") ||
      params.has("activationToken") ||
      params.has("invitationToken") ||
      window.location.pathname.includes("activate") ||
      window.location.pathname.includes("reset-password");
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9

    // Do not hydrate or probe an old cached session while opening an activation or reset link
    if (hasExplicitTokenLink) {
      clearSessionLocal();
      setIsLoading(false);
      return;
    }

<<<<<<< HEAD
    const storedToken = localStorage.getItem('sams_auth_token');
    const storedUserRaw = localStorage.getItem('sams_auth_user');
=======
    const storedToken = localStorage.getItem("sams_auth_token");
    const storedUserRaw = localStorage.getItem("sams_auth_user");
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
    if (storedToken) {
      api.setAuthToken(storedToken);
      setToken(storedToken);
      if (storedUserRaw) {
        try {
          const parsedUser = JSON.parse(storedUserRaw) as ApiUser;
          if (parsedUser && parsedUser.id) {
            setUser(parsedUser);
            setIsLoading(false);
          }
        } catch {
          // Ignore malformed cache
        }
      }
    }
    refreshUser();
  }, []);

  useEffect(() => {
    api.setUnauthorizedHandler(() => {
      if (!api.getAuthToken()) return;
      clearSessionLocal();
      showToast(
<<<<<<< HEAD
        language === 'km'
          ? 'សម័យប្រើប្រាស់បានផុតកំណត់ ឬត្រូវបានចាកចេញពីឧបករណ៍ផ្សេង។ សូមចូលម្តងទៀត។'
          : 'Your session expired or was signed out on another device. Please sign in again.',
        'info'
=======
        language === "km"
          ? "សម័យប្រើប្រាស់បានផុតកំណត់ ឬត្រូវបានចាកចេញពីឧបករណ៍ផ្សេង។ សូមចូលម្តងទៀត។"
          : "Your session expired or was signed out on another device. Please sign in again.",
        "info",
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
      );
    });
    return () => {
      api.setUnauthorizedHandler(null);
    };
  }, [language]);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        language,
        t,
        tr,
        setLanguage,
        login,
        logout,
        updateUser,
        refreshUser,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
      {/* Global Toast Container */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-3.5 rounded-lg border text-sm font-medium shadow-md transition-all duration-200 flex items-start justify-between gap-3 ${
<<<<<<< HEAD
              toast.type === 'success'
                ? 'bg-slate-900 border-slate-800 text-white'
                : toast.type === 'error'
                ? 'bg-rose-950 border-rose-800 text-rose-100'
                : 'bg-slate-900 border-slate-800 text-slate-100'
=======
              toast.type === "success"
                ? "bg-slate-900 border-slate-800 text-white"
                : toast.type === "error"
                  ? "bg-rose-950 border-rose-800 text-rose-100"
                  : "bg-slate-900 border-slate-800 text-slate-100"
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
            }`}
          >
            <div className="flex-1 leading-snug">{toast.message}</div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-white shrink-0"
              aria-label="Dismiss notification"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
<<<<<<< HEAD
    throw new Error('useAuth must be used within an AuthProvider');
=======
    throw new Error("useAuth must be used within an AuthProvider");
>>>>>>> bd6ed3dfdf77b77fc6fe5f8deb9a53dc8c3ee8b9
  }
  return context;
};
