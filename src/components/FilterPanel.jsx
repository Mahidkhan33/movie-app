import React, { useMemo, useState } from 'react';

export default function FilterPanel({ genres = [], initial = {}, onApply, onClear }) {
  const [open, setOpen] = useState(false);
  const [genreId, setGenreId] = useState(initial.genreId ?? '');
  const [year, setYear] = useState(initial.year ?? '');
  const [rating, setRating] = useState(initial.rating ?? '');

  const currentYear = new Date().getFullYear();
  const years = useMemo(() => {
    const arr = [];
    for (let y = currentYear; y >= 2000; y--) arr.push(y);
    return arr;
  }, [currentYear]);

  const ratingOptions = [9, 8, 7, 6, 5]; 

  const handleApply = () => {
    const filters = {
      genreId: genreId ? Number(genreId) : null,
      year: year ? Number(year) : null,
      rating: rating ? Number(rating) : null,
    };
    if (onApply) onApply(filters);
  };

  const handleClear = () => {
    setGenreId('');
    setYear('');
    setRating('');
    if (onClear) onClear();
  };

  return (
    <div className="mb-4">
      <div className="flex items-center gap-3 mb-2">
        <button
          onClick={() => setOpen((s) => !s)}
          className="px-3 py-1 bg-gray-200 rounded text-sm"
        >
          {open ? 'Hide Filters' : 'Show Filters'}
        </button>
        <div className="text-sm text-gray-600">Advanced Filters</div>
      </div>

      {open && (
        <div className="bg-white p-4 border rounded-md shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Genre */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Genre</label>
              <select
                value={genreId}
                onChange={(e) => setGenreId(e.target.value)}
                className="w-full p-2 border rounded"
              >
                <option value="">All genres</option>
                {genres.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Release Year</label>
              <select value={year} onChange={(e) => setYear(e.target.value)} className="w-full p-2 border rounded">
                <option value="">Any year</option>
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Min Rating</label>
              <select value={rating} onChange={(e) => setRating(e.target.value)} className="w-full p-2 border rounded">
                <option value="">Any</option>
                {ratingOptions.map((r) => (
                  <option key={r} value={r}>
                    {r}+
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button onClick={handleApply} className="px-4 py-2 bg-blue-600 text-white rounded-md">
              Apply Filters
            </button>
            <button onClick={handleClear} className="px-3 py-2 bg-gray-100 rounded-md">
              Clear Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
