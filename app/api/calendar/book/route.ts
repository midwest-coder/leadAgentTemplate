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

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { agentId, clientName, clientEmail, startTime, endTime, summary, description } = body;

        if (!agentId || !startTime || !endTime) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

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

        const event = {
            summary: summary || `Meeting with ${clientName}`,
            description: description || `Client Email: ${clientEmail}`,
            start: {
                dateTime: startTime,
                timeZone: 'UTC',
            },
            end: {
                dateTime: endTime,
                timeZone: 'UTC',
            },
            attendees: [
                { email: clientEmail }
            ],
        };

        const response = await calendar.events.insert({
            calendarId: 'primary',
            requestBody: event,
            sendUpdates: 'all'
        });

        return NextResponse.json({ success: true, eventId: response.data.id, eventLink: response.data.htmlLink });
    } catch (error) {
        console.error("Error booking appointment", error);
        return NextResponse.json({ error: "Failed to book appointment" }, { status: 500 });
    }
}
