function updateLocationSelection(locations, location, checked) {
  const existing = new Set(locations)

  if (checked) {
    existing.add(location)
  } else {
    existing.delete(location)
  }

  return Array.from(existing)
}

export default function FiltersPanel({ filters, onFiltersChange, locationOptions }) {
  const handleReset = () => {
    onFiltersChange({
      salaryMin: '',
      salaryMax: '',
      locations: [],
      minYearsExperience: '',
    })
  }

  return (
    <section className="panel filters-panel">
      <h2>Filters</h2>

      <label className="field-group">
        <span>Salary Min</span>
        <input
          className="text-input"
          type="number"
          min="0"
          placeholder="e.g. 120000"
          value={filters.salaryMin}
          onChange={(event) => onFiltersChange({ ...filters, salaryMin: event.target.value })}
        />
      </label>

      <label className="field-group">
        <span>Salary Max</span>
        <input
          className="text-input"
          type="number"
          min="0"
          placeholder="e.g. 180000"
          value={filters.salaryMax}
          onChange={(event) => onFiltersChange({ ...filters, salaryMax: event.target.value })}
        />
      </label>

      <label className="field-group">
        <span>Min Experience (Years)</span>
        <input
          className="text-input"
          type="number"
          min="0"
          max="50"
          placeholder="e.g. 3"
          value={filters.minYearsExperience}
          onChange={(event) => onFiltersChange({ ...filters, minYearsExperience: event.target.value })}
        />
      </label>

      <div className="field-group">
        <span>Location</span>
        <div className="location-list">
          {locationOptions.length === 0 ? (
            <p className="helper-text">No locations available yet.</p>
          ) : (
            locationOptions.map((location) => (
              <label key={location} className="check-row">
                <input
                  type="checkbox"
                  checked={filters.locations.includes(location)}
                  onChange={(event) =>
                    onFiltersChange({
                      ...filters,
                      locations: updateLocationSelection(filters.locations, location, event.target.checked),
                    })
                  }
                />
                <span>{location}</span>
              </label>
            ))
          )}
        </div>
      </div>

      <button type="button" className="reset-btn" onClick={handleReset}>
        Reset Filters
      </button>
    </section>
  )
}
