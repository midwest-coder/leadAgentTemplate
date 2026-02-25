# Spec 15: Mission Control (The Agent Dashboard)

## 1. Objective
To provide a high-fidelity, unified administrative interface at `/admin` within the Next.js application. This is the user's "Mission Control" to oversee, approve, and audit the entire Anti-Gravity autonomous workforce.

## 2. UI Layout & Components
* **The Heartbeat Monitor:** A real-time, scrolling log of agent actions (Day 2 Activity).
* **The "Wait for Me" Queue:** A specialized inbox for tasks requiring human approval (Architectural shifts, high-cost actions, or security breaches).
* **Performance Charts:** Clean visualizations using `Tremor` or `Recharts` for:
    * **Self-Healing Rate:** Bugs detected vs. bugs fixed automatically.
    * **FinOps:** Real-time cost tracking (Day/Week/Month/Year).
    * **Data Health:** MLS sync success rates and database performance.

## 3. Time-Series Logic
Users must be able to toggle the entire dashboard view across:
* **Day:** Minute-by-minute logs and current CPU/Token burn.
* **Week/Month:** Trend analysis of system stability and user growth.
* **Quarter/Year:** High-level ROI and total cost of ownership.

## 4. Technical Implementation
* **Route:** Protected `/admin` layout in Next.js.
* **Security:** Restricted to "Super-Admin" roles only (defined in Spec 02).
* **Data Source:** Pulls from an `agent_logs` collection in Firestore, updated by all Day Two agents.

## 5. Agent Constraints
* **Transparency:** The dashboard must show the "Reasoning" behind agent decisions, not just the outcome.
* **Control:** There must be a "Global Pause" button that can freeze all Day Two loops immediately if the user detects erratic behavior.