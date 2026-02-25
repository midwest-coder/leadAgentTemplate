---
name: Fullstack Tenant Query & Dashboard
description: Explains how to inject Multi-Tenant isolation context into TanStack Infinite Queries for Next.js App Router Client Components.
---

# Multi-Tenant Dashboard Fetching

When fetching data for a Tenant user, their data must be strictly scoped to their `org_id` context to prevent cross-tenant data leaks.

## 1. Context Enforcement `TenantContext.tsx`
`TenantContext` parses `customClaims` off a user's Firebase Auth token (`idTokenResult`). Components relying on data querying wait for the `orgId` state to settle before issuing API calls to Server Actions. 

## 2. TanStack Infinite Query Pagination
To map a Next.js Server Action over a TanStack Query seamlessly, ensure the `queryFn` only executes when the tenant context is fully loaded:

```tsx
"use client";
import React, { useEffect, useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useTenant } from '../../contexts/TenantContext';

export function DashboardClient() {
    const { tenant, loading: tenantLoading } = useTenant();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => setIsMounted(true), []);

    const {
        data,
        error,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        status
    } = useInfiniteQuery({
        // org_id added to queryKey for refetch cache-busting
        queryKey: ['properties', tenant?.org_id], 
        queryFn: async ({ pageParam = null }) => {
            if (!tenant?.org_id) throw new Error("No Tenant org_id available");
            return getProperties(tenant.org_id, 20, pageParam as string | undefined);
        },
        initialPageParam: null as string | null,
        getNextPageParam: (lastPage) => lastPage.nextCursor,
        enabled: !!tenant?.org_id && isMounted, // Stops React Server boundaries mismatch
    });

    const flattenedProperties = data?.pages.flatMap(page => page.properties) || [];

    // Render loop
}
```
