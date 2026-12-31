import { Head } from '@inertiajs/react';

type Stat = { label: string; total: number };

function Chart({ title, data }: { title: string; data: Stat[] }) {
    const max = Math.max(1, ...data.map((d) => d.total));

    return (
        <div className="space-y-2 rounded border p-4">
            <h2 className="font-semibold">{title}</h2>
            {data.map((d) => (
                <div key={d.label} className="flex items-center gap-2">
                    <span className="w-24 truncate">{d.label}</span>
                    <div className="h-3 flex-1">
                        <div className="h-3 rounded bg-blue-500" style={{ width: `${(d.total / max) * 100}%` }} />
                    </div>
                    <span>{d.total}</span>
                </div>
            ))}
        </div>
    );
}

export default function Dashboard({ rooms, hours }: { rooms: Stat[]; hours: Stat[] }) {
    return (
        <div className="grid gap-4 p-4 md:grid-cols-2">
            <Head title="Tableau de bord" />
            <Chart title="Salles les plus réservées" data={rooms} />
            <Chart title="Heures de pointe" data={hours} />
        </div>
    );
}