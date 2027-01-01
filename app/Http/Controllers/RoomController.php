<?php

namespace App\Http\Controllers;

use App\Models\Room;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class RoomController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('rooms/index', ['rooms' => Room::orderBy('name')->get()]);
    }

    public function store(Request $request): RedirectResponse
    {
        Room::create($request->validate([
            'name' => 'required|string|max:255|unique:rooms',
            'capacity' => 'required|integer|min:1',
            'equipment' => 'nullable|string',
        ]));

        return back();
    }

    public function destroy(Room $room): RedirectResponse
    {
        $room->delete();

        return back();
    }
}
