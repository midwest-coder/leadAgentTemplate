import { collection, query, where, Query, DocumentData } from 'firebase/firestore';
import { db } from '@repo/api';
import { useTenant } from '../contexts/TenantContext';

export function useTenantQuery() {
    const { orgId } = useTenant();

    /**
     * Creates a Firestore query for a collection that is strictly scoped 
     * to the current tenant's org_id, enforcing "Zero Leaks".
     * 
     * @param collectionName The name of the Firestore collection
     * @param additionalConstraints Any additional query constraints (where, orderBy, etc.)
     * @returns A Firestore Query object
     */
    const createTenantQuery = (collectionName: string, ...additionalConstraints: any[]): Query<DocumentData> => {
        if (!orgId) {
            throw new Error("Cannot create tenant query: No active organization ID found.");
        }

        const baseCollection = collection(db, collectionName);
        return query(baseCollection, where("org_id", "==", orgId), ...additionalConstraints);
    };

    return { createTenantQuery };
}
