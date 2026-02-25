"use client";

import React, { useEffect, useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useTenant } from '../../contexts/TenantContext';
import { getProperties } from '../actions/property';
import { PropertyCard } from '@repo/ui';

export function DashboardClient() {
    const { tenant, loading: tenantLoading } = useTenant();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const {
        data,
        error,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        status
    } = useInfiniteQuery({
        queryKey: ['properties', tenant?.org_id],
        queryFn: async ({ pageParam = null }) => {
            if (!tenant?.org_id) throw new Error("No Tenant org_id available");
            return getProperties(tenant.org_id, 20, pageParam as string | undefined);
        },
        initialPageParam: null as string | null,
        getNextPageParam: (lastPage) => lastPage.nextCursor,
        enabled: !!tenant?.org_id && isMounted, // Ensures we don't fetch until the tenant org_id is loaded
    });

    if (!isMounted || tenantLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <p className="text-slate-500 font-medium animate-pulse">Loading Mission Control...</p>
            </div>
        );
    }

    if (!tenant || tenant.role === 'pending') {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6">
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Account Pending Verification</h2>
                <p className="text-slate-500 text-center max-w-md">
                    Your account has been created but has not yet been assigned to an organization.
                    Please contact your administrator to be added to a workspace.
                </p>
            </div>
        );
    }

    const flattenedProperties = data?.pages.flatMap(page => page.properties) || [];

    return (
        <div className="min-h-screen bg-slate-50 pb-24">
            {/* Header */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <h1 className="text-2xl font-bold text-slate-900">Mission Control</h1>
                        <nav className="hidden sm:flex items-center gap-4">
                            <a href="/dashboard" className="text-sm font-semibold text-slate-900 border-b-2 border-emerald-500 pb-1 text-emerald-600">Dashboard</a>
                            <a href="/search" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors pb-1">Search</a>
                        </nav>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-slate-500 hidden sm:inline-block">Organization: <span className="font-semibold text-slate-800">{tenant.org_id}</span></span>
                        <div className="h-8 w-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold relative group cursor-pointer">
                            {tenant.role.charAt(0).toUpperCase()}
                            <div className="absolute top-10 right-0 w-32 bg-white shadow-lg border border-slate-100 rounded-md p-2 hidden group-hover:block text-xs text-slate-600">
                                <p>UID: {tenant.uid.slice(0, 6)}...</p>
                                <p className="capitalize">Role: {tenant.role}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-6 flex justify-between items-end">
                    <div>
                        <h2 className="text-xl font-semibold text-slate-800">Active Listings</h2>
                        <p className="text-slate-500 text-sm mt-1">Properties strictly scoped to your brokerage.</p>
                    </div>
                </div>

                {status === 'pending' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                            <div key={i} className="bg-white rounded-xl h-72 animate-pulse border border-slate-100"></div>
                        ))}
                    </div>
                ) : status === 'error' ? (
                    <div className="bg-red-50 border border-red-100 rounded-xl p-6 text-center">
                        <p className="text-red-700 font-medium">Error loading properties</p>
                        <p className="text-red-500 text-sm mt-1">{(error as Error)?.message}</p>
                    </div>
                ) : flattenedProperties.length === 0 ? (
                    <div className="bg-white border text-center border-slate-200 rounded-xl p-12">
                        <h3 className="text-lg font-medium text-slate-900 mb-2">No listings found</h3>
                        <p className="text-slate-500">There are no properties currently synced for your organization.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {flattenedProperties.map((property: any) => (
                            <PropertyCard
                                key={property.id}
                                property={property as any}
                            />
                        ))}
                    </div>
                )}

                {hasNextPage && (
                    <div className="mt-12 flex justify-center">
                        <button
                            onClick={() => fetchNextPage()}
                            disabled={isFetchingNextPage}
                            className="bg-white border border-slate-200 shadow-sm text-slate-700 px-6 py-2.5 rounded-full font-medium hover:bg-slate-50 transition-colors disabled:opacity-50"
                        >
                            {isFetchingNextPage ? 'Loading more...' : 'Load more listings'}
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
}
