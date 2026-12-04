import type { TripStatus } from '@/components/seapass/status-badge';

export type VoyageSummary = {
    id: string;
    route: string;
    departure: string;
    arrival: string;
    status: TripStatus;
    boarded: number;
    capacity: number;
};

export const voyages: VoyageSummary[] = [
    {
        id: 'VYG-2026-014',
        route: 'North',
        departure: '08:30 AM',
        arrival: '09:15 AM',
        status: 'Waiting',
        boarded: 24,
        capacity: 32,
    },
    {
        id: 'VYG-2026-013',
        route: 'Central',
        departure: '07:45 AM',
        arrival: '08:30 AM',
        status: 'Underway',
        boarded: 32,
        capacity: 32,
    },
    {
        id: 'VYG-2026-012',
        route: 'South',
        departure: '06:50 AM',
        arrival: '07:35 AM',
        status: 'Completed',
        boarded: 28,
        capacity: 30,
    },
    {
        id: 'VYG-2026-011',
        route: 'North',
        departure: '06:00 AM',
        arrival: '06:45 AM',
        status: 'Completed',
        boarded: 26,
        capacity: 30,
    },
];

export const latestScans = [
    { name: 'Maria Santos', time: '08:22 AM', route: 'North' },
    { name: 'Daniel Cruz', time: '08:10 AM', route: 'Bongbong' },
    { name: 'Liza Reyes', time: '08:15 AM', route: 'Kasili' },
    { name: 'Noah Garcia', time: '08:11 AM', route: 'Kasili' },
];
