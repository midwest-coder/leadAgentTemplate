"use server";

import { adminDb } from "@repo/database";
import type { QueryDocumentSnapshot } from "firebase-admin/firestore";

export interface PropertyData {
    id: string;
    mls_id: string;
    address: string;
    price: number;
    status: string;
    bedrooms: number;
    bathrooms: number;
    sqft: number;
    images: string[];
    organization_id: string;
    agent_notes?: any;
}

export async function getProperties(orgId: string, limitCount = 10, cursorId?: string) {
    if (!orgId) {
        throw new Error("unauthenticated: missing organization_id");
    }

    let baseQuery = adminDb.collection("listings")
        .where("organization_id", "==", orgId)
        .orderBy("mls_id", "desc")
        .limit(limitCount);

    if (cursorId) {
        const cursorDoc = await adminDb.collection("listings").doc(cursorId).get();
        if (cursorDoc.exists) {
            baseQuery = baseQuery.startAfter(cursorDoc);
        }
    }

    const snapshot = await baseQuery.get();

    const properties = snapshot.docs.map((doc: QueryDocumentSnapshot) => ({
        id: doc.id,
        ...doc.data()
    })) as PropertyData[];

    const lastVisible = snapshot.docs[snapshot.docs.length - 1];

    return {
        properties,
        nextCursor: lastVisible ? lastVisible.id : null,
    };
}
