import React, { useState } from 'react';

function SearchBar({ onFilter }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('');

  const handleSearch = () => onFilter(searchTerm, sortBy);

  const clearAll = () => {
    setSearchTerm('');
    setSortBy('');
    onFilter('', ''); // Reset to original
  };

  return (
    <div className="row mb-3">
      <div className="col-md-5">
        <input
          type="text"
          className="form-control"
          placeholder="Search name or email"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            handleSearch();
          }}
        />
      </div>
      <div className="col-md-5">
        <select className="form-select" value={sortBy} onChange={(e) => { setSortBy(e.target.value); handleSearch(); }}>
          <option value="">No Sort</option>
          <option value="name-asc">Name Asc (A-Z)</option>
          <option value="name-desc">Name Desc (Z-A)</option>
          <option value="company-asc">Company Asc (A-Z)</option>
          <option value="company-desc">Company Desc (Z-A)</option>
        </select>
      </div>
      <div className="col-md-2">
        <button className="btn btn-outline-secondary w-100" onClick={clearAll}>Reset</button>
      </div>
    </div>
  );
}

export default SearchBar;