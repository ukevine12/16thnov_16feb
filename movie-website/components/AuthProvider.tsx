
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  onAuthStateChanged,
  type User,
} from "firebase/auth";

import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/redux/store";

import {
  login,
  logout,
} from "@/redux/features/auth/authSlice";

import { auth } from "@/lib/firebase";

interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
});

export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
        setLoading(false);

        if (currentUser) {
          dispatch(
            login({
              uid: currentUser.uid,
              name: currentUser.displayName || "",
              email: currentUser.email || "",
            })
          );
        } else {
          dispatch(logout());
        }
      },
      (error) => {
        console.error("Authentication error:", error);

        setUser(null);
        setLoading(false);
        dispatch(logout());
      }
    );

    return () => unsubscribe();
  }, [dispatch]);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
