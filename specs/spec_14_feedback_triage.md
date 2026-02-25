# Spec 14: User Feedback & Feature Triage (The PM Agent)

## 1. Objective
To act as the "Product Manager" for the live application. This agent bridges the gap between human user experience and technical execution by translating non-technical feedback into actionable engineering tickets.

## 2. Feedback Channels
* **In-App Support Widget:** (e.g., Intercom or Crisp) where agents report UI/UX issues.
* **App Store Reviews:** Monitoring iOS/Android feedback for the Expo app.
* **Direct Bug Reports:** Form submissions from the Next.js Dashboard.

## 3. The Triage Process
1.  **Ingestion:** The agent reads the raw feedback (e.g., "The 'Add Lead' button is hidden on my iPhone SE").
2.  **Synthesis:** It cross-references the feedback with `@specs/09_telemetry.md`. If it sees a corresponding layout error in Log Rocket, it confirms the bug.
3.  **Ticket Creation:** It generates a structured GitHub Issue containing:
    * **User Story:** "As an agent on a small device, I can't access the primary CTA."
    * **Technical Context:** Device specs, screen resolution, and current CSS classes.
4.  **Prioritization:** Assigns a "Low/Medium/High" impact score based on how many users have reported similar issues.

## 4. Interaction Logic
* **Response:** The agent can send an automated "We've logged this and our agents are working on a fix" message back to the user.
* **Handoff:** If the issue is critical and the **Loop Agent** (Spec 10) can't fix it, this agent flags it for the "Human Intervention" queue.

## 5. Agent Constraints
* **No Code Changes:** This agent can only *request* changes; it cannot modify the codebase itself.
* **Empathy Filter:** All outgoing communication to users must be professional, supportive, and clear.