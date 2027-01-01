import { Head, router, useForm, usePage } from '@inertiajs/react';
import { DoorOpen, Plus, Projector, Trash2, Users } from 'lucide-react';

type Room = {
    id: number;
    name: string;
    capacity: number;
    equipment: string | null;
};

const input =
    'w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-500';

export default function Rooms({ rooms }: { rooms: Room[] }) {
    const isAdmin = (usePage().props as any).auth.user.role === 'admin';
    const form = useForm({ name: '', capacity: '', equipment: '' });
    const seats = rooms.reduce((sum, r) => sum + r.capacity, 0);

    return (
        <div className="mx-auto w-full max-w-6xl space-y-6 p-6">
            <Head title="Salles" />

            <header>
                <h1 className="text-3xl font-bold tracking-tight">
                    Salles de réunion
                </h1>
                <p className="mt-1 text-muted-foreground">
                    {rooms.length} salle(s), {seats} places au total
                </p>
            </header>

            {isAdmin && (
                <form
                    className="grid gap-3 rounded-xl border bg-card p-4 md:grid-cols-[2fr_1fr_2fr_auto]"
                    onSubmit={(e) => {
                        e.preventDefault();
                        form.post('/rooms', { onSuccess: () => form.reset() });
                    }}
                >
                    <label className="space-y-1 text-sm">
                        <span>Nom de la salle</span>
                        <input
                            className={input}
                            required
                            value={form.data.name}
                            onChange={(e) =>
                                form.setData('name', e.target.value)
                            }
                        />
                    </label>
                    <label className="space-y-1 text-sm">
                        <span>Capacité</span>
                        <input
                            className={input}
                            type="number"
                            min="1"
                            required
                            value={form.data.capacity}
                            onChange={(e) =>
                                form.setData('capacity', e.target.value)
                            }
                        />
                    </label>
                    <label className="space-y-1 text-sm">
                        <span>Équipements</span>
                        <input
                            className={input}
                            placeholder="Projecteur, Wi-Fi"
                            value={form.data.equipment}
                            onChange={(e) =>
                                form.setData('equipment', e.target.value)
                            }
                        />
                    </label>
                    <button
                        className="flex items-center justify-center gap-2 self-end rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700 disabled:opacity-50"
                        disabled={form.processing}
                    >
                        <Plus className="size-4" /> Ajouter la salle
                    </button>
                    {Object.values(form.errors).length > 0 && (
                        <p className="text-sm text-red-500 md:col-span-4">
                            {Object.values(form.errors).join(' ')}
                        </p>
                    )}
                </form>
            )}

            {rooms.length === 0 && (
                <p className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">
                    Aucune salle pour le moment.
                </p>
            )}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {rooms.map((room) => (
                    <article
                        key={room.id}
                        className="overflow-hidden rounded-xl border bg-card"
                    >
                        <div className="flex h-24 items-center justify-center bg-teal-600/15 text-teal-500">
                            <DoorOpen className="size-10" />
                        </div>
                        <div className="space-y-3 p-4">
                            <h2 className="text-lg font-semibold">
                                {room.name}
                            </h2>
                            <p className="flex items-center gap-2 text-sm">
                                <Users className="size-4" /> {room.capacity}{' '}
                                places
                            </p>
                            <p className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Projector className="size-4" />{' '}
                                {room.equipment || 'Aucun équipement indiqué'}
                            </p>
                            {isAdmin && (
                                <button
                                    className="flex items-center gap-2 text-sm text-red-500 hover:underline"
                                    onClick={() =>
                                        router.delete(`/rooms/${room.id}`)
                                    }
                                >
                                    <Trash2 className="size-4" /> Supprimer
                                </button>
                            )}
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
