import Link from "next/link";

export default function EventCard({ event, index, apiUrl }) {
  const eventId = event._id ?? event.id;
  const image = event.asset?.url
    ? new URL(event.asset.url, `${apiUrl}/`).toString()
    : null;
  const isReversed = index % 2 === 1;
  const date = event.date
    ? new Date(event.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <article className="grid min-h-[240px] overflow-hidden bg-[#111]/80 md:grid-cols-2">
      <div
        className={`relative min-h-[220px] md:min-h-[240px] ${
          isReversed ? "md:order-2" : ""
        }`}
      >
        {image && (
          <img
            src={image}
            alt={event.asset?.alt ?? event.title ?? "Event"}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        )}
      </div>

      <div
        className={`flex flex-col justify-center px-7 py-8 md:px-9 ${
          isReversed ? "md:order-1" : ""
        }`}
      >
        <h2 className="text-sm font-bold uppercase tracking-wide text-[#ff2670]">
          {event.title ?? "Untitled event"}
        </h2>
        {date && (
          <p className="mt-1 text-xs font-semibold uppercase text-white">
            {date}
          </p>
        )}
        {event.description && (
          <p className="mt-5 line-clamp-4 text-[11px] leading-5 text-gray-300">
            {event.description}
          </p>
        )}
        {eventId && (
          <Link
            href={`/eventDetails?id=${encodeURIComponent(eventId)}`}
            className="
      relative mt-auto flex w-28 cursor-pointer items-center justify-center self-end
      overflow-hidden py-2.5
      text-[11px] font-medium uppercase tracking-wide text-white
      transition-colors duration-300
      hover:text-[#ff2670]

      before:absolute before:inset-x-0 before:top-0 before:h-px
      before:bg-[linear-gradient(to_right,white_50%,#ff2670_50%)]
      before:bg-[length:200%_100%]
      before:bg-left before:transition-[background-position]
      before:duration-300 hover:before:bg-right

      after:absolute after:inset-x-0 after:bottom-0 after:h-px
      after:bg-[linear-gradient(to_left,white_50%,#ff2670_50%)]
      after:bg-[length:200%_100%]
      after:bg-right after:transition-[background-position]
      after:duration-300 hover:after:bg-left

      md:w-40 md:py-3 md:text-sm"
          >
            Read more
          </Link>
        )}
      </div>
    </article>
  );
}
