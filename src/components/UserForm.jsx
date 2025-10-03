import React, { useState, useEffect, useRef } from 'react';

function UserForm({ initialData = {}, onSubmit, onCancel }) {
  const [name, setName] = useState(initialData.name || '');
  const [email, setEmail] = useState(initialData.email || '');
  const [company, setCompany] = useState(initialData.company?.name || '');
  const [street, setStreet] = useState(initialData.address?.street || '');
  const [suite, setSuite] = useState(initialData.address?.suite || '');
  const [city, setCity] = useState(initialData.address?.city || '');
  const [zipcode, setZipcode] = useState(initialData.address?.zipcode || '');
  const [phone, setPhone] = useState(initialData.phone || '');
  const [website, setWebsite] = useState(initialData.website || '');

  const nameRef = useRef(null);

  useEffect(() => {
    setName(initialData.name || '');
    setEmail(initialData.email || '');
    setCompany(initialData.company?.name || '');
    setStreet(initialData.address?.street || '');
    setSuite(initialData.address?.suite || '');
    setCity(initialData.address?.city || '');
    setZipcode(initialData.address?.zipcode || '');
    setPhone(initialData.phone || '');
    setWebsite(initialData.website || '');
    nameRef.current?.focus();
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) {
      alert('Name and email required');
      return;
    }
    onSubmit({
      id: initialData.id || Date.now(),
      name,
      email,
      company: { name: company },
      address: { street, suite, city, zipcode },
      phone,
      website
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        ref={nameRef}
        type="text"
        className="form-control mb-2" 
        placeholder="Name" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
      />
      <input 
        type="text"
        className="form-control mb-2" 
        placeholder="Email" 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
      />
      <input 
        type="text"
        className="form-control mb-2" 
        placeholder="Company" 
        value={company} 
        onChange={(e) => setCompany(e.target.value)} 
      />
      <input 
        type="text"
        className="form-control mb-2" 
        placeholder="Street" 
        value={street} 
        onChange={(e) => setStreet(e.target.value)} 
      />
      <input 
        type="text"
        className="form-control mb-2" 
        placeholder="Suite" 
        value={suite} 
        onChange={(e) => setSuite(e.target.value)} 
      />
      <input 
        type="text"
        className="form-control mb-2" 
        placeholder="City" 
        value={city} 
        onChange={(e) => setCity(e.target.value)} 
      />
      <input 
        type="text"
        className="form-control mb-2" 
        placeholder="Zipcode" 
        value={zipcode} 
        onChange={(e) => setZipcode(e.target.value)} 
      />
      <input 
        type="text"
        className="form-control mb-2" 
        placeholder="Phone" 
        value={phone} 
        onChange={(e) => setPhone(e.target.value)} 
      />
      <input 
        type="text"
        className="form-control mb-3" 
        placeholder="Website" 
        value={website} 
        onChange={(e) => setWebsite(e.target.value)} 
      />
      <button type="submit" className="btn btn-primary me-2">Save</button>
      <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
    </form>
  );
}

export default UserForm;