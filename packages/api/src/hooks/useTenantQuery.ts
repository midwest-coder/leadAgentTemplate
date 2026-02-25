import { collection, query, where, QueryConstraint, DocumentData, Query } from "firebase/firestore";
import { db } from "../firebase.config";

/**
 * useTenantQuery
 * 
 * Secures all generic Firestore queries by mandating the inclusion of the 
 * active tenant's org_id, ensuring zero cross-tenant data leaks at the client layer.
 * 
 * @param path The collection path (e.g. 'leads', 'listings')
 * @param currentOrgId The active org_id retrieved from the TenantContext
 * @param additionalConstraints Any other `where` or `orderBy` constraints
 */
export const useTenantQuery = (
    path: string,
    currentOrgId: string | null,
    additionalConstraints: QueryConstraint[] = []
): Query<DocumentData> | null => {
    if (!currentOrgId) {
        console.warn(`useTenantQuery blocked query to ${path} due to missing orgId.`);
        return null;
    }

    const baseCollection = collection(db, path);
    const tenantFilter = where("org_id", "==", currentOrgId);

    return query(baseCollection, tenantFilter, ...additionalConstraints);
};
