# RoomBook: Meeting Room Management

![CI](https://github.com/Salma-Rhomari/Meeting-Room-Management/actions/workflows/tests.yml/badge.svg)

A web application for booking meeting rooms, built with Laravel, React and PostgreSQL.

**Live demo:** https://meeting-room-management-one.vercel.app

The first visit can take a few seconds while the server wakes up. Demo access is available on request.

## Screenshots

### Dashboard

![Dashboard](docs/screenshots/dashboard-php.png)

### Reservations and weekly calendar

![Reservations](docs/screenshots/res-php.png)

## Features

- Registration and login with email verification
- Two roles: **admin** and **employee**
- Room management: admins add and delete rooms (name, capacity, equipment)
- Booking and cancellation: employees cancel their own bookings, admins can cancel any
- A booking must start in the future and end after it starts, on the same day
- Double booking is blocked at database level
- Weekly calendar of upcoming reservations
- Dashboard with the most booked rooms and peak hours

## Tech stack

| Layer      | Technology                                                |
| ---------- | --------------------------------------------------------- |
| Backend    | PHP, Laravel                                              |
| Frontend   | React, TypeScript, Inertia.js, Tailwind CSS, FullCalendar |
| Database   | PostgreSQL                                                |
| Quality    | Pest, PHPStan, Pint, GitHub Actions                       |
| Deployment | Docker, Vercel, Neon                                      |

## Conflict prevention

Checking availability in PHP before saving is not enough: two simultaneous requests can both see the room as free. A PostgreSQL exclusion constraint rejects the second one:

```sql
ALTER TABLE reservations ADD CONSTRAINT no_overlap
EXCLUDE USING gist (
    room_id WITH =,
    tsrange(starts_at, ends_at) WITH &&
) WHERE (status = 'confirmed');
```

The application catches this error and shows a clear message to the user. Cancelled bookings do not block the slot.

## Data model

- **users**: name, email, password, role
- **rooms**: name, capacity, equipment
- **reservations**: user_id, room_id, starts_at, ends_at, status

A user has many reservations, and a room has many reservations.

## Run with Docker

Requirements: Docker Desktop.

```bash
cp .env.example .env
docker compose build
docker compose run --rm --no-deps app php artisan key:generate --show
```

Copy the printed key into `.env` as `APP_KEY=base64:...`, then:

```bash
docker compose up -d
docker compose exec app php artisan migrate --force
docker compose exec app php artisan db:seed --class=DemoSeeder --force
```

Open http://localhost:8000 and log in with `admin@example.com`. The password is `password`, unless `DEMO_PASSWORD` is set in `.env`.

## Installation without Docker

Requirements: PHP 8.3+ with the `pdo_pgsql` extension, Composer, Node.js, PostgreSQL and Git.

```bash
git clone https://github.com/Salma-Rhomari/Meeting-Room-Management.git
cd Meeting-Room-Management
composer install
npm install
cp .env.example .env
php artisan key:generate
```

Set your PostgreSQL settings in `.env`:

```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=meeting_room
DB_USERNAME=postgres
DB_PASSWORD=
```

Create the tables and start the application:

```bash
php artisan migrate
composer run dev
```

Open http://localhost:8000.

## First admin account

Register in the application, then run the following with your email. It verifies the account and makes it an admin:

```bash
php artisan tinker --execute="App\Models\User::where('email', 'you@example.com')->update(['email_verified_at' => now(), 'role' => 'admin']);"
```

In local development, emails are not sent. They are written to `storage/logs/laravel.log`.

## Tests

The tests use a separate database. Create it once in pgAdmin or psql:

```sql
CREATE DATABASE meeting_room_test;
```

Then run:

```bash
php artisan test
```

## Deployment

The application runs on Vercel as a container built from `Dockerfile.vercel`, with a PostgreSQL database hosted on Neon. Each push to `main` redeploys it. Secrets are stored in Vercel environment variables, not in the repository.
