import { CalendarDays, ClipboardCheck, MailCheck } from "lucide-react";

const steps = [
  { icon: CalendarDays, title: "Choose a time", detail: "The visitor books a call." },
  { icon: MailCheck, title: "Confirm the booking", detail: "The visitor gets an email." },
  { icon: ClipboardCheck, title: "Update the schedule", detail: "The team sees the booking." },
];

export default function BookingHandoff() {
  return (
    <figure className="booking-handoff">
      <figcaption>Example booking</figcaption>
      <ol className="booking-handoff-steps">
        {steps.map(({ icon: Icon, title, detail }) => (
          <li key={title}>
            <span className="booking-handoff-icon" aria-hidden="true">
              <Icon size={25} strokeWidth={1.65} />
            </span>
            <div>
              <strong>{title}</strong>
              <span>{detail}</span>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
