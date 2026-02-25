import React from 'react';
import { DashboardClient } from './DashboardClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Agent Dashboard | ReAgentPro',
    description: 'Mission Control dashboard for managing active property listings.',
};

export default function DashboardPage() {
    return <DashboardClient />;
}
