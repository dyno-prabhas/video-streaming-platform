"use client"

interface FilterSectionProps {
  statusFilter: "all" | "processing" | "ready"
  sensitivityFilter: "all" | "safe" | "flagged"
  onStatusChange: (filter: "all" | "processing" | "ready") => void
  onSensitivityChange: (filter: "all" | "safe" | "flagged") => void
}

export function FilterSection({
  statusFilter,
  sensitivityFilter,
  onStatusChange,
  onSensitivityChange,
}: FilterSectionProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">Filters</h3>
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
          <select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value as "all" | "processing" | "ready")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
          >
            <option value="all">All Status</option>
            <option value="processing">Processing</option>
            <option value="ready">Ready</option>
          </select>
        </div>

        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">Sensitivity</label>
          <select
            value={sensitivityFilter}
            onChange={(e) => onSensitivityChange(e.target.value as "all" | "safe" | "flagged")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
          >
            <option value="all">All Sensitivity</option>
            <option value="safe">Safe</option>
            <option value="flagged">Flagged</option>
          </select>
        </div>
      </div>
    </div>
  )
}
