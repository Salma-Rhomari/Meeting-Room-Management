import { Head, router, useForm, usePage } from '@inertiajs/react';

type Room = { id: number; name: string };
type Reservation = { id: number; user_id: number; starts_at: string; ends_at: string; room: Room; user: { name: string } };

export default function Reservations({ rooms, reservations }: { rooms: Room[]; reservations: Reservation[] }) {
    const user = (usePage().props as any).auth.user;
    const form = useForm({ room_id: '', starts_at: '', ends_at: '' });
    const input = 'rounded border p-2 bg-background';

    return (
        <div className="space-y-4 p-4">
            <Head title="Réservations" />
            <h1 className="text-xl font-semibold">Réservations</h1>

            <form
                className="flex flex-wrap gap-2"
                onSubmit={(e) => {
                    e.preventDefault();
                    form.post('/reservations', { onSuccess: () => form.reset() });
                }}
            >
                <select className={input} value={form.data.room_id} onChange={(e) => form.setData('room_id', e.target.value)}>
                    <option value="">Choisir une salle</option>
                    {rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
                <input className={input} type="datetime-local" value={form.data.starts_at} onChange={(e) => form.setData('starts_at', e.target.value)} />
                <input className={input} type="datetime-local" value={form.data.ends_at} onChange={(e) => form.setData('ends_at', e.target.value)} />
                <button className="rounded border px-4" disabled={form.processing}>Réserver</button>
                <p className="w-full text-red-500">{Object.values(form.errors).join(' ')}</p>
            </form>

            {reservations.map((r) => (
                <div key={r.id} className="flex justify-between rounded border p-3">
                    <span>{r.room.name} · {r.starts_at.slice(0, 16)} → {r.ends_at.slice(0, 16)} · {r.user.name}</span>
                    {(r.user_id === user.id || user.role === 'admin') && (
                        <button className="text-red-500" onClick={() => router.patch(`/reservations/${r.id}/cancel`)}>Annuler</button>
                    )}
                </div>
            ))}
        </div>
    );
}