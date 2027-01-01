<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use App\Models\Room;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('dashboard', [
            'rooms' => Room::all()->map(fn (Room $room) => [
                'label' => $room->name,
                'total' => Reservation::where('room_id', $room->id)->where('status', 'confirmed')->count(),
            ])->sortByDesc('total')->values(),
            'hours' => Reservation::where('status', 'confirmed')
                ->selectRaw('EXTRACT(HOUR FROM starts_at)::int AS hour, COUNT(*) AS total')
                ->groupBy('hour')
                ->orderBy('hour')
                ->toBase()
                ->get()
                ->map(fn (\stdClass $r) => ['label' => $r->hour.'h', 'total' => $r->total]),
        ]);
    }
}
