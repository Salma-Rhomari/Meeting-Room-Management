<?php

namespace Database\Seeders;

use App\Models\Reservation;
use App\Models\Room;
use App\Models\User;
use Illuminate\Database\Seeder;

class DemoSeeder extends Seeder
{
    public function run(): void
    {
        if (app()->isProduction()) {
            return;
        }

        $rooms = [
            ['Salle Atlas', 20, 'Projecteur, tableau blanc, Wi-Fi'],
            ['Salle Toubkal', 12, 'Écran TV, visioconférence'],
            ['Salle Oukaimeden', 8, 'Tableau blanc, Wi-Fi'],
            ['Salle Bouregreg', 30, 'Projecteur, micros, sonorisation'],
            ['Salle Chellah', 6, 'Écran TV'],
            ['Salle Oudayas', 15, 'Projecteur, visioconférence'],
            ['Salle Hassan', 50, 'Scène, micros, projecteur'],
            ['Salle Agdal', 4, 'Tableau blanc'],
        ];

        $roomIds = [];
        foreach ($rooms as [$name, $capacity, $equipment]) {
            $roomIds[] = Room::firstOrCreate(['name' => $name], compact('capacity', 'equipment'))->id;
        }

        $names = ['Admin Demo', 'Yassine Alaoui', 'Imane Bennani', 'Omar Tazi', 'Sara Idrissi', 'Mehdi Chraibi', 'Nadia Fassi', 'Anas Berrada', 'Khadija Amrani', 'Hamza Lahlou', 'Lina Sqalli', 'Reda Kettani'];

        $userIds = [];
        foreach ($names as $i => $name) {
            $email = $i === 0 ? 'admin@example.com' : "employee{$i}@example.com";
            $user = User::where('email', $email)->first() ?? User::forceCreate([
                'name' => $name,
                'email' => $email,
                'password' => bcrypt(config('app.demo_password')),
                'role' => $i === 0 ? 'admin' : 'employee',
                'email_verified_at' => now(),
            ]);
            $userIds[] = $user->id;
        }

        $slots = [['09:00', '10:00'], ['10:00', '11:30'], ['14:00', '15:00'], ['15:30', '17:00']];

        for ($d = -30; $d <= 14; $d++) {
            $day = now()->startOfDay()->addDays($d);

            if ($day->isWeekend()) {
                continue;
            }

            foreach ($roomIds as $roomId) {
                foreach ($slots as [$from, $to]) {
                    if (random_int(1, 100) > ($d < 0 ? 45 : 15)) {
                        continue;
                    }

                    $start = $day->copy()->setTimeFromTimeString($from);
                    $end = $day->copy()->setTimeFromTimeString($to);

                    $taken = Reservation::where('room_id', $roomId)
                        ->where('status', 'confirmed')
                        ->where('starts_at', '<', $end)
                        ->where('ends_at', '>', $start)
                        ->exists();

                    if (! $taken) {
                        Reservation::create([
                            'room_id' => $roomId,
                            'user_id' => $userIds[array_rand($userIds)],
                            'starts_at' => $start,
                            'ends_at' => $end,
                        ]);
                    }
                }
            }
        }
    }
}
