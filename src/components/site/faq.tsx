import { Plus } from "lucide-react";

const faqs = [
  {
    question: "How does the deposit work?",
    answer:
      "A $30 non-refundable deposit is required to secure every appointment and comes off the final cost of your style. The remaining balance is paid on the day, in cash or by card (a card surcharge may apply). Online booking does not take payment — the salon will arrange the deposit with you after you book.",
  },
  {
    question: "Do I need to confirm my appointment?",
    answer:
      "Yes. Every appointment must be confirmed at least 24 hours ahead. The salon will send a reminder; reply to confirm or cancel. If the appointment is not confirmed, the slot may be released.",
  },
  {
    question: "How far ahead should I book?",
    answer:
      "Online booking opens 90 days ahead and closes 24 hours before an appointment. Longer styles such as small knotless or boho braids are best booked one to two weeks in advance.",
  },
  {
    question: "What should I do before my appointment?",
    answer:
      "Arrive with clean, detangled hair and no heavy oils, gels or leave-in buildup. If you have a reference photo, bring it. Your stylist will confirm length, size and colour before starting.",
  },
  {
    question: "Can I bring my own hair?",
    answer:
      "Yes. The salon only carries certain colours, so if you want a specific colour, bring your own hair just in case. Mention it in your booking notes so we can plan the time.",
  },
  {
    question: "How long will my appointment take?",
    answer:
      "Each service shows an estimated appointment time on the services page. Small braids and longer lengths take longer. These are estimates and can shift slightly with hair density and length.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Please call at least 24 hours before your appointment to cancel or reschedule. Deposits are non-refundable, but they can be transferred if you reschedule before the 24-hour window. Repeated late cancellations or no-shows may mean a deposit is required for future bookings.",
  },
  {
    question: "Do you braid children's hair?",
    answer:
      "Yes. Kids and teen styles are on the menu. Book under the child's name and add their age in the notes. A parent or guardian should stay for the appointment.",
  },
];

export function Faq() {
  return (
    <div className="divide-y divide-border border-y border-border">
      {faqs.map((faq) => (
        <details key={faq.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-display text-[1.15rem] tracking-[-0.02em] text-ink marker:hidden sm:text-[1.3rem]">
            {faq.question}
            <Plus
              className="size-5 shrink-0 text-brand transition-transform duration-200 group-open:rotate-45"
              aria-hidden
            />
          </summary>
          <p className="max-w-2xl pb-6 pr-8 text-sm leading-relaxed text-ink-soft">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
