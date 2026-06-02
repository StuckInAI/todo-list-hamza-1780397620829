import type { FilterType } from '@/types/todo';

interface TodoFiltersProps {
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export default function TodoFilters({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: TodoFiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex gap-1 rounded-lg bg-gray-100 p-1">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              filter === f.value
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4 text-sm text-gray-500">
        <span>
          {activeCount} item{activeCount !== 1 ? 's' : ''} left
        </span>
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="rounded-md px-2 py-1 text-red-500 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            Clear completed
          </button>
        )}
      </div>
    </div>
  );
}