// src/context/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";

/*
  AuthContext provides Firebase auth user (if any) and a logout helper.
  - Keeps session in sync using onAuthStateChanged (this makes student login persistent across reloads)
  - Also exposes simple role read from localStorage for non-Firebase roles (prof/admin)
*/

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Firebase user object (students)
  const [loading, setLoading] = useState(true);
  const auth = getAuth();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser || null);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [auth]);

  const logout = async () => {
    // If logged with Firebase -> sign out
    try {
      await signOut(auth);
    } catch (e) {
      // ignore
    }
    // Also clear role stored in localStorage
    localStorage.removeItem('role');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
