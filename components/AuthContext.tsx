"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import { AppRole } from '../types';

interface AuthContextType {
    user: any;
    loading: boolean;
    role: AppRole;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    role: AppRole.CLIENT,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [role, setRole] = useState<AppRole>(AppRole.CLIENT);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                const userRef = doc(db, "users", firebaseUser.uid);
                const snap = await getDoc(userRef);
                if (snap.exists()) {
                    const userData = snap.data();
                    setUser({ ...firebaseUser, ...userData });
                    setRole(userData.role as AppRole);
                } else {
                    setUser(firebaseUser);
                }
            } else {
                setUser(null);
                setRole(AppRole.CLIENT);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading, role }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
