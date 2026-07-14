export default function Navbar({ searchText, onSearchTextChange, onGo, validationMessage, contextLabel }) {
  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      onGo()
    }
  }

  return (
    <header className="navbar-shell">
      <div className="brand-block">
        <span className="brand-orb" aria-hidden="true"></span>
        <div>
          <p className="brand-name">HireLane</p>
          <p className="brand-tag">{contextLabel}</p>
        </div>
      </div>

      <div className="search-block">
        <input
          className="text-input"
          type="text"
          value={searchText}
          placeholder="Search jobs by title, description, or skill"
          onChange={(event) => onSearchTextChange(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button type="button" className="go-btn" onClick={onGo}>
          Go
        </button>
      </div>

      {validationMessage ? <p className="validation-text">{validationMessage}</p> : null}
    </header>
  )
}
