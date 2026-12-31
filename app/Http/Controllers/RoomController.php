<?php

namespace App\Http\Controllers;

use App\Models\Room;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RoomController extends Controller
{
    public function index()
    {
        return Inertia::render('rooms/index', ['rooms' => Room::orderBy('name')->get()]);
    }

    public function store(Request $request)
    {
        Room::create($request->validate([
            'name' => 'required|string|max:255|unique:rooms',
            'capacity' => 'required|integer|min:1',
            'equipment' => 'nullable|string',
        ]));

        return back();
    }

    public function destroy(Room $room)
    {
        $room->delete();

        return back();
    }
}