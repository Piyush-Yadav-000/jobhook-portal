export default function Pagination({ current, total, onPage }) {
  if (total <= 1) return null;
  return (
    <div className="flex justify-center mt-6 gap-1">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          className={`px-3 py-1 border rounded ${
            i === current ? "bg-blue-700 text-white" : "bg-white text-blue-700 hover:bg-blue-100"
          } font-semibold transition`}
          onClick={() => onPage(i)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}
