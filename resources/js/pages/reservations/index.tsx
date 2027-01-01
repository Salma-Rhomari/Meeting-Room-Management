import { Head, router, useForm, usePage } from '@inertiajs/react';
import { CalendarCheck, Clock, User, X } from 'lucide-react';
import ReservationsCalendar from '@/components/reservations-calendar';

type Room = { id: number; name: string };
type Reservation = {
    id: number;
    user_id: number;
    starts_at: string;
    ends_at: string;
    room: Room;
    user: { name: string };
};

const input =
    'w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-500';

const toDate = (s: string) => new Date(s.slice(0, 16).replace(' ', 'T'));
const day = (s: string) =>
    toDate(s).toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
    });
const time = (s: string) =>
    toDate(s).toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
    });

export default function Reservations({
    rooms,
    reservations,
}: {
    rooms: Room[];
    reservations: Reservation[];
}) {
    const user = (usePage().props as any).auth.user;
    const form = useForm({ room_id: '', starts_at: '', ends_at: '' });
    const errors = Object.values(form.errors);

    return (
        <div className="mx-auto w-full max-w-4xl space-y-6 p-6">
            <Head title="Réservations" />

            <header>
                <h1 className="text-3xl font-bold tracking-tight">
                    Réservations
                </h1>
                <p className="mt-1 text-muted-foreground">
                    {reservations.length} réservation(s) à venir
                </p>
            </header>

            <form
                className="grid gap-3 rounded-xl border bg-card p-4 md:grid-cols-[1fr_1fr_1fr_auto]"
                onSubmit={(e) => {
                    e.preventDefault();
                    form.post('/reservations', {
                        onSuccess: () => form.reset(),
                    });
                }}
            >
                <label className="space-y-1 text-sm">
                    <span>Salle</span>
                    <select
                        className={input}
                        required
                        value={form.data.room_id}
                        onChange={(e) =>
                            form.setData('room_id', e.target.value)
                        }
                    >
                        <option value="">Choisir une salle</option>
                        {rooms.map((r) => (
                            <option key={r.id} value={r.id}>
                                {r.name}
                            </option>
                        ))}
                    </select>
                </label>
                <label className="space-y-1 text-sm">
                    <span>Début</span>
                    <input
                        className={input}
                        type="datetime-local"
                        required
                        value={form.data.starts_at}
                        onChange={(e) =>
                            form.setData('starts_at', e.target.value)
                        }
                    />
                </label>
                <label className="space-y-1 text-sm">
                    <span>Fin</span>
                    <input
                        className={input}
                        type="datetime-local"
                        required
                        value={form.data.ends_at}
                        onChange={(e) =>
                            form.setData('ends_at', e.target.value)
                        }
                    />
                </label>
                <button
                    className="self-end rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700 disabled:opacity-50"
                    disabled={form.processing}
                >
                    Réserver
                </button>
                {errors.length > 0 && (
                    <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-500 md:col-span-4">
                        {errors.join(' ')}
                    </p>
                )}
            </form>

            <div className="rounded-xl border bg-card p-4 text-sm">
                <ReservationsCalendar reservations={reservations} />
            </div>

            {reservations.length === 0 && (
                <p className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">
                    Aucune réservation à venir.
                </p>
            )}

            <ul className="space-y-3">
                {reservations.map((r) => (
                    <li
                        key={r.id}
                        className="flex flex-wrap items-center gap-4 rounded-xl border border-l-4 border-l-teal-500 bg-card p-4"
                    >
                        <CalendarCheck className="size-8 text-teal-500" />
                        <div className="flex-1 space-y-1">
                            <h2 className="font-semibold">{r.room.name}</h2>
                            <p className="flex items-center gap-2 text-sm">
                                <Clock className="size-4" /> {day(r.starts_at)},
                                de {time(r.starts_at)} à {time(r.ends_at)}
                            </p>
                            <p className="flex items-center gap-2 text-sm text-muted-foreground">
                                <User className="size-4" /> {r.user.name}
                            </p>
                        </div>
                        {(r.user_id === user.id || user.role === 'admin') && (
                            <button
                                className="flex items-center gap-1 text-sm text-red-500 hover:underline"
                                onClick={() =>
                                    router.patch(`/reservations/${r.id}/cancel`)
                                }
                            >
                                <X className="size-4" /> Annuler
                            </button>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
