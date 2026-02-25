"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Tenant } from '../types';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@repo/api';

interface TenantContextProps {
    tenant: Tenant | null;
    user: User | null;
    role: string | null;
    orgId: string | null;
    loading: boolean;
    gradientStyle: React.CSSProperties;
    getStyle: (key: string) => React.CSSProperties;
}

const TenantContext = createContext<TenantContextProps | undefined>(undefined);

export const TenantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [tenant, setTenant] = useState<Tenant | null>(null);
    const [user, setUser] = useState<User | null>(null);
    const [role, setRole] = useState<string | null>(null);
    const [orgId, setOrgId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            if (currentUser) {
                try {
                    const idTokenResult = await currentUser.getIdTokenResult();
                    const currentOrgId = idTokenResult.claims.org_id as string;
                    const currentRole = idTokenResult.claims.role as string;

                    setOrgId(currentOrgId || null);
                    setRole(currentRole || null);

                    if (currentOrgId) {
                        const tenantDoc = await getDoc(doc(db, 'organizations', currentOrgId));
                        if (tenantDoc.exists()) {
                            setTenant({ id: tenantDoc.id, ...tenantDoc.data() } as Tenant);
                        } else {
                            setTenant(null);
                        }
                    } else {
                        setTenant(null);
                    }
                } catch (error) {
                    console.error("Failed to parse tenant custom claims", error);
                    setTenant(null);
                }
            } else {
                setTenant(null);
                setOrgId(null);
                setRole(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const gradientStyle = tenant ? { background: `linear-gradient(to right, ${tenant.primaryColor}, ${tenant.secondaryColor})` } : {};

    const getStyle = (key: string) => {
        if (!tenant || !tenant.uiOverrides || !tenant.uiOverrides[key]) return {};
        return tenant.uiOverrides[key];
    };

    return (
        <TenantContext.Provider value={{ tenant, user, role, orgId, loading, gradientStyle, getStyle }}>
            {children}
        </TenantContext.Provider>
    );
};

export const useTenant = () => {
    const context = useContext(TenantContext);
    if (!context) throw new Error('useTenant must be used within a TenantProvider');
    return context;
};
