<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use App\Models\Room;
use Illuminate\Database\QueryException;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class ReservationController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('reservations/index', [
            'rooms' => Room::orderBy('name')->get(),
            'reservations' => Reservation::with(['room', 'user:id,name'])
                ->where('status', 'confirmed')
                ->where('ends_at', '>', now())
                ->orderBy('starts_at')
                ->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'room_id' => 'required|exists:rooms,id',
            'starts_at' => 'required|date|after:now',
            'ends_at' => ['required', 'date', 'after:starts_at', 'before_or_equal:'.substr((string) $request->starts_at, 0, 10).' 23:59'],
        ]);

        try {
            Reservation::create($data + ['user_id' => $request->user()->id]);
        } catch (QueryException $e) {
            if ($e->getCode() === '23P01') {
                throw ValidationException::withMessages(['room_id' => 'Cette salle est déjà réservée sur ce créneau.']);
            }
            throw $e;
        }

        return back();
    }

    public function cancel(Request $request, Reservation $reservation): RedirectResponse
    {
        abort_unless($reservation->user_id === $request->user()->id || $request->user()->role === 'admin', 403);

        $reservation->update(['status' => 'cancelled']);

        return back();
    }
}
