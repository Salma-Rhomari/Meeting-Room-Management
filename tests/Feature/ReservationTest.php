<?php

use App\Models\Room;
use App\Models\User;

test('a room cannot be booked twice for the same time', function () {
    $this->actingAs(User::factory()->create());
    $room = Room::create(['name' => 'Salle A', 'capacity' => 10]);
    $data = [
        'room_id' => $room->id,
        'starts_at' => now()->addDay()->format('Y-m-d H:i'),
        'ends_at' => now()->addDay()->addHour()->format('Y-m-d H:i'),
    ];

    $this->post('/reservations', $data)->assertSessionHasNoErrors();
    $this->post('/reservations', $data)->assertSessionHasErrors('room_id');
});

test('an employee cannot add a room', function () {
    $this->actingAs(User::factory()->create());

    $this->post('/rooms', ['name' => 'Salle B', 'capacity' => 5])->assertForbidden();
});
