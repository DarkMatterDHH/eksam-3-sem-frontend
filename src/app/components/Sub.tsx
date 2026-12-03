export default function Sub() {
  return (
    <div className="mx-auto flex max-w-md gap-4">
      <input
        type="email"
        placeholder="Enter Your Email"
        aria-label="Email address"
        className="w-full min-w-0 border border-gray-500 bg-transparent p-3 text-xs"
      />

      <button
        type="button"
        className="border-y border-gray-500 px-5 text-xs hover:text-[#ff2670]"
      >
        SUBSCRIBE
      </button>
    </div>
  );
}
