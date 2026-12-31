import { Head, router, useForm, usePage } from '@inertiajs/react';

type Room = { id: number; name: string; capacity: number; equipment: string | null };

export default function Rooms({ rooms }: { rooms: Room[] }) {
    const isAdmin = (usePage().props as any).auth.user.role === 'admin';
    const form = useForm({ name: '', capacity: '', equipment: '' });
    const input = 'rounded border p-2 bg-transparent';

    return (
        <div className="space-y-4 p-4">
            <Head title="Salles" />
            <h1 className="text-xl font-semibold">Salles de réunion</h1>

            {isAdmin && (
                <form
                    className="flex flex-wrap gap-2"
                    onSubmit={(e) => {
                        e.preventDefault();
                        form.post('/rooms', { onSuccess: () => form.reset() });
                    }}
                >
                    <input className={input} placeholder="Nom" value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} />
                    <input className={input} type="number" placeholder="Capacité" value={form.data.capacity} onChange={(e) => form.setData('capacity', e.target.value)} />
                    <input className={input} placeholder="Équipements" value={form.data.equipment} onChange={(e) => form.setData('equipment', e.target.value)} />
                    <button className="rounded border px-4" disabled={form.processing}>Ajouter</button>
                    <p className="w-full text-red-500">{Object.values(form.errors).join(' ')}</p>
                </form>
            )}

            {rooms.map((room) => (
                <div key={room.id} className="flex justify-between rounded border p-3">
                    <span>{room.name} · {room.capacity} places · {room.equipment}</span>
                    {isAdmin && (
                        <button className="text-red-500" onClick={() => router.delete(`/rooms/${room.id}`)}>Supprimer</button>
                    )}
                </div>
            ))}
        </div>
    );
}