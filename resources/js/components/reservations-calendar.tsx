import frLocale from '@fullcalendar/core/locales/fr';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import type { CSSProperties } from 'react';

type Reservation = {
    id: number;
    starts_at: string;
    ends_at: string;
    room: { name: string };
};

const colors = {
    '--fc-page-bg-color': 'var(--background)',
    '--fc-border-color': 'var(--border)',
    '--fc-event-bg-color': '#0d9488',
    '--fc-event-border-color': '#0d9488',
    '--fc-today-bg-color': 'rgba(20, 184, 166, 0.1)',
    '--fc-button-bg-color': '#0d9488',
    '--fc-button-border-color': '#0d9488',
    '--fc-button-hover-bg-color': '#0f766e',
    '--fc-button-hover-border-color': '#0f766e',
    '--fc-button-active-bg-color': '#0f766e',
    '--fc-button-active-border-color': '#0f766e',
} as CSSProperties;

export default function ReservationsCalendar({
    reservations,
}: {
    reservations: Reservation[];
}) {
    return (
        <div style={colors}>
            <FullCalendar
                plugins={[timeGridPlugin]}
                initialView="timeGridWeek"
                locale={frLocale}
                allDaySlot={false}
                slotMinTime="08:00:00"
                slotMaxTime="22:00:00"
                height="auto"
                events={reservations.map((r) => ({
                    id: String(r.id),
                    title: r.room.name,
                    start: r.starts_at.slice(0, 19),
                    end: r.ends_at.slice(0, 19),
                }))}
            />
        </div>
    );
}
