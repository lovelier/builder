"use client";
import { useState, useEffect } from "react";
import { auth } from "@/lib/firebase/auth";
import { User } from "firebase/auth";

export function useAuth() {
  const [state, setState] = useState<{
    user?: User;
    loading: boolean;
    error?: string;
  }>({
    user: undefined,
    loading: true,
    error: undefined,
  });

  useEffect(() => {
    let isMounted = true;

    const unsubscribe = auth.onAuthStateChanged(
      (currentUser) => {
        if (!isMounted) return;
        setState({
          user: currentUser ? { ...currentUser } : undefined,
          loading: false,
        });
      },
      (error) => {
        if (!isMounted) return;
        setState({
          loading: false,
          error: error.message || "Authentication error",
        });
      }
    );

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  return {
    ...state,
    isAuthenticated: !!state.user,
  };
}
