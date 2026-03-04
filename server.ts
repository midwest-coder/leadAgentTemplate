import express from "express";
import { createServer as createViteServer } from "vite";
import cors from "cors";
import { google } from "googleapis";
import dotenv from "dotenv";
import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore";

dotenv.config();

const firebaseConfig = {
  apiKey: "AIzaSyBJ1SVhxVVT6JJTL44o-8zNtY4urlzZDzA",
  authDomain: "studio-7211936199-68fd4.firebaseapp.com",
  projectId: "studio-7211936199-68fd4",
  storageBucket: "studio-7211936199-68fd4.firebasestorage.app",
  messagingSenderId: "201290908032",
  appId: "1:201290908032:web:b6c4a96f561e50d6308165"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  const getRedirectUri = (req: express.Request) => {
    // In production, use the APP_URL from env or construct from headers
    // But since we are in AI Studio, we can use the referer or origin
    // Wait, the callback must be exact. The prompt says to use the origin of the request or the APP_URL.
    // We will pass the redirectUri from the client to the /api/auth/url endpoint.
    return req.query.redirectUri as string;
  };

  const getOAuth2Client = (redirectUri: string) => {
    return new google.auth.OAuth2(
      process.env.OAUTH_CLIENT_ID,
      process.env.OAUTH_CLIENT_SECRET,
      redirectUri
    );
  };

  // 1. Get Google OAuth URL
  app.get("/api/auth/url", (req, res) => {
    const redirectUri = getRedirectUri(req);
    const uid = req.query.uid as string;

    if (!redirectUri || !uid) {
      return res.status(400).json({ error: "Missing redirectUri or uid" });
    }

    const oauth2Client = getOAuth2Client(redirectUri);
    const scopes = [
      'https://www.googleapis.com/auth/calendar',
      'https://www.googleapis.com/auth/calendar.events'
    ];

    const url = oauth2Client.generateAuthUrl({
      access_type: 'offline',
      scope: scopes,
      prompt: 'consent', // Force consent to get refresh token
      state: JSON.stringify({ uid, redirectUri })
    });

    res.json({ url });
  });

  // 2. Handle Google OAuth Callback
  app.get("/api/auth/callback", async (req, res) => {
    const code = req.query.code as string;
    const stateStr = req.query.state as string;

    if (!code || !stateStr) {
      return res.status(400).send("Missing code or state");
    }

    try {
      const state = JSON.parse(stateStr);
      const oauth2Client = getOAuth2Client(state.redirectUri);
      const { tokens } = await oauth2Client.getToken(code);

      // Store tokens in Firestore
      await setDoc(doc(db, "agent_calendars", state.uid), {
        tokens,
        updatedAt: new Date().toISOString()
      }, { merge: true });

      res.send(`
        <html>
          <body>
            <script>
              if (window.opener) {
                window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS' }, '*');
                window.close();
              } else {
                window.location.href = '/';
              }
            </script>
            <p>Authentication successful. This window should close automatically.</p>
          </body>
        </html>
      `);
    } catch (error) {
      console.error("Error exchanging code for tokens", error);
      res.status(500).send("Authentication failed");
    }
  });

  // 3. Get Availability
  app.get("/api/calendar/availability", async (req, res) => {
    const agentId = req.query.agentId as string;
    const date = req.query.date as string; // YYYY-MM-DD

    if (!agentId || !date) {
      return res.status(400).json({ error: "Missing agentId or date" });
    }

    try {
      const docSnap = await getDoc(doc(db, "agent_calendars", agentId));
      if (!docSnap.exists()) {
        return res.status(404).json({ error: "Agent calendar not connected" });
      }

      const { tokens } = docSnap.data();
      const oauth2Client = new google.auth.OAuth2(
        process.env.OAUTH_CLIENT_ID,
        process.env.OAUTH_CLIENT_SECRET
      );
      oauth2Client.setCredentials(tokens);

      const calendar = google.calendar({ version: 'v3', auth: oauth2Client });
      
      const timeMin = new Date(\`\${date}T00:00:00Z\`);
      const timeMax = new Date(\`\${date}T23:59:59Z\`);

      const response = await calendar.freebusy.query({
        requestBody: {
          timeMin: timeMin.toISOString(),
          timeMax: timeMax.toISOString(),
          items: [{ id: 'primary' }]
        }
      });

      const busyTimes = response.data.calendars?.['primary']?.busy || [];
      res.json({ busy: busyTimes });
    } catch (error) {
      console.error("Error fetching availability", error);
      res.status(500).json({ error: "Failed to fetch availability" });
    }
  });

  // 4. Book Appointment
  app.post("/api/calendar/book", async (req, res) => {
    const { agentId, clientName, clientEmail, startTime, endTime, summary, description } = req.body;

    if (!agentId || !startTime || !endTime) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    try {
      const docSnap = await getDoc(doc(db, "agent_calendars", agentId));
      if (!docSnap.exists()) {
        return res.status(404).json({ error: "Agent calendar not connected" });
      }

      const { tokens } = docSnap.data();
      const oauth2Client = new google.auth.OAuth2(
        process.env.OAUTH_CLIENT_ID,
        process.env.OAUTH_CLIENT_SECRET
      );
      oauth2Client.setCredentials(tokens);

      const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

      const event = {
        summary: summary || \`Meeting with \${clientName}\`,
        description: description || \`Client Email: \${clientEmail}\`,
        start: {
          dateTime: startTime,
          timeZone: 'UTC', // You might want to pass the timezone from the client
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

      res.json({ success: true, eventId: response.data.id, eventLink: response.data.htmlLink });
    } catch (error) {
      console.error("Error booking appointment", error);
      res.status(500).json({ error: "Failed to book appointment" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(\`Server running on http://localhost:\${PORT}\`);
  });
}

startServer();
