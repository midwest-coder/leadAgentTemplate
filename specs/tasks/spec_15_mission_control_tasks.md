# Spec 15: Mission Control Tasks

## 2. UI Layout & Components
- [ ] Render a Heartbeat Monitor mapping the real-time scrolling log of Day 2 Agent actions.
- [ ] Establish a "Wait for Me" Queue handling human approvals (architecture/billing/security flags).
- [ ] Build visual Performance Charts mapping the Self-Healing Rate (detected vs. fixed).
- [ ] Build FinOps Tracking graphs mapping cost usage (Day/Week/Month/Year).
- [ ] Build Data Health tracking for MLS sync success rates and DB performance metrics.

## 3. Time-Series Logic
- [ ] Implement Dashboard toggles to view Minute-by-minute Day metrics (CPU/Burn).
- [ ] Implement Dashboard toggles to view Week/Month trends mapping system stability.
- [ ] Implement Dashboard toggles to view Quarter/Year high-level Cost of Ownership views.

## 4. Technical Implementation
- [ ] Create the protected `/admin` layout in the Next.js app.
- [ ] Restrict dashboard route specifically to "Super-Admin" roles defined in Spec 02.
- [ ] Supply dashboard data from a central `agent_logs` Firestore collection.

## 5. Agent Constraints
- [ ] Render data with transparent "Reasoning" context mapping why an Agent took a specific action.
- [ ] Surface a Global "Kill Switch" allowing users to freeze Day Two autonomous loops entirely.
