import { NextResponse } from 'next/server';
import { google } from 'googleapis';
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, doc, getDoc } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const agentId = searchParams.get('agentId');
    const date = searchParams.get('date');

    if (!agentId || !date) {
        return NextResponse.json({ error: "Missing agentId or date" }, { status: 400 });
    }

    try {
        const docSnap = await getDoc(doc(db, "agent_calendars", agentId));
        if (!docSnap.exists()) {
            return NextResponse.json({ error: "Agent calendar not connected" }, { status: 404 });
        }

        const { tokens } = docSnap.data();
        const oauth2Client = new google.auth.OAuth2(
            process.env.OAUTH_CLIENT_ID,
            process.env.OAUTH_CLIENT_SECRET
        );
        oauth2Client.setCredentials(tokens);

        const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

        const timeMin = new Date(`${date}T00:00:00Z`);
        const timeMax = new Date(`${date}T23:59:59Z`);

        const response = await calendar.freebusy.query({
            requestBody: {
                timeMin: timeMin.toISOString(),
                timeMax: timeMax.toISOString(),
                items: [{ id: 'primary' }]
            }
        });

        const busyTimes = response.data.calendars?.['primary']?.busy || [];
        return NextResponse.json({ busy: busyTimes });
    } catch (error) {
        console.error("Error fetching availability", error);
        return NextResponse.json({ error: "Failed to fetch availability" }, { status: 500 });
    }
}
