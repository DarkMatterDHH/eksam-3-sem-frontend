type EventComment = {
  id: number;
  name: string;
  content: string;
  date: string;
};

export default async function Comments({ eventId }: { eventId: string }) {
  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL ?? "https://eksam-3-sem.onrender.com";
  const response = await fetch(
    `${apiUrl}/comments?eventId=${encodeURIComponent(eventId)}`,
    { cache: "no-store" },
  );

  if (!response.ok) {
    throw new Error("Kunne ikke hente kommentarer.");
  }

  const comments: EventComment[] = await response.json();

  return (
    <section aria-labelledby="event-comments">
      <h2
        id="event-comments"
        className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#ff2670]"
      >
        Comments
      </h2>
      {comments.length === 0 ? (
        <p className="text-sm text-gray-300">No comments yet.</p>
      ) : (
        <ul className="space-y-4">
          {comments.slice(0, 3).map((comment) => (
            <li
              key={comment.id}
              className="border-b border-white/10 pb-4 last:border-b-0"
            >
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-sm font-semibold text-white">
                  {comment.name}
                </h3>
                <time
                  className="text-xs text-gray-400"
                  dateTime={comment.date}
                >
                  {new Date(comment.date).toLocaleDateString()}
                </time>
              </div>
              <p className="whitespace-pre-line text-sm leading-6 text-gray-300">
                {comment.content}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}