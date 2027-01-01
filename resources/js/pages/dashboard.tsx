import { Head, Link } from '@inertiajs/react';
import { CalendarCheck, Clock, DoorOpen } from 'lucide-react';

type Stat = { label: string; total: number };

function Chart({ title, data }: { title: string; data: Stat[] }) {
    const max = Math.max(1, ...data.map((d) => d.total));

    return (
        <section className="space-y-4 rounded-xl border bg-card p-5">
            <h2 className="text-lg font-semibold">{title}</h2>
            {data.length === 0 && (
                <p className="text-sm text-muted-foreground">
                    Pas encore de données.
                </p>
            )}
            {data.map((d) => (
                <div key={d.label} className="flex items-center gap-3 text-sm">
                    <span className="w-24 truncate">{d.label}</span>
                    <div className="h-3 flex-1 overflow-hidden rounded-full bg-muted">
                        <div
                            className="h-full rounded-full bg-teal-500"
                            style={{ width: `${(d.total / max) * 100}%` }}
                        />
                    </div>
                    <span className="w-6 text-right font-medium">
                        {d.total}
                    </span>
                </div>
            ))}
        </section>
    );
}

export default function Dashboard({
    rooms,
    hours,
}: {
    rooms: Stat[];
    hours: Stat[];
}) {
    const bookings = rooms.reduce((sum, r) => sum + r.total, 0);
    const peak = [...hours].sort((a, b) => b.total - a.total)[0];
    const cards = [
        { label: 'Salles', value: rooms.length, icon: DoorOpen },
        {
            label: 'Réservations confirmées',
            value: bookings,
            icon: CalendarCheck,
        },
        {
            label: 'Heure la plus demandée',
            value: peak?.label ?? 'Aucune',
            icon: Clock,
        },
    ];

    return (
        <div className="mx-auto w-full max-w-6xl space-y-6 p-6">
            <Head title="Tableau de bord" />

            <header className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-3xl font-bold tracking-tight">
                    Tableau de bord
                </h1>
                <Link
                    href="/reservations"
                    className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
                >
                    Réserver une salle
                </Link>
            </header>

            <div className="grid gap-4 md:grid-cols-3">
                {cards.map(({ label, value, icon: Icon }) => (
                    <div
                        key={label}
                        className="flex items-center gap-4 rounded-xl border bg-card p-5"
                    >
                        <Icon className="size-9 text-teal-500" />
                        <div>
                            <p className="text-2xl font-bold">{value}</p>
                            <p className="text-sm text-muted-foreground">
                                {label}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Chart title="Salles les plus réservées" data={rooms} />
                <Chart title="Heures de pointe" data={hours} />
            </div>
        </div>
    );
}
