<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use App\Models\Room;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('dashboard', [
            'rooms' => Room::all()->map(fn ($room) => [
                'label' => $room->name,
                'total' => Reservation::where('room_id', $room->id)->where('status', 'confirmed')->count(),
            ])->sortByDesc('total')->values(),
            'hours' => Reservation::where('status', 'confirmed')
                ->selectRaw('EXTRACT(HOUR FROM starts_at)::int AS hour, COUNT(*) AS total')
                ->groupBy('hour')
                ->orderBy('hour')
                ->get()
                ->map(fn ($r) => ['label' => $r->hour.'h', 'total' => $r->total]),
        ]);
    }
}
