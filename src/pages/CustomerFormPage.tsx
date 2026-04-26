import React, { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { SubmittedCustomer } from '../types/customer';

function CustomerFormPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedCustomer | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim()) {
      setError('Name is required.');
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email.');
      return;
    }

    setError('');
    setSubmitted({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      zip: zip.trim(),
    });
  };

  return (
    <main className="app">
      <section className="card">
        <nav className="top-nav">
          <Link className="back-link" to="/">
            ← Back to flow selection
          </Link>
        </nav>
        <h1>Customer Form</h1>
        <p className="subtitle">Customer creation flow</p>

        <form onSubmit={handleSubmit} className="form">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Jane Doe"
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="jane@example.com"
          />

          <label htmlFor="phone">Phone (optional)</label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+45 12 34 56 78"
          />

          <label htmlFor="address">Address</label>
          <input
            id="address"
            type="text"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="123 Main St"
          />

          <label htmlFor="city">City</label>
          <input
            id="city"
            type="text"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="Anytown"
          />

          <label htmlFor="zip">Zip</label>
          <input
            id="zip"
            type="text"
            value={zip}
            onChange={(event) => setZip(event.target.value)}
            placeholder="12345"
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">Save Customer</button>
        </form>

        {submitted && (
          <div className="result">
            <h2>Submitted Customer</h2>
            <p>
              <strong>Name:</strong> {submitted.name}
            </p>
            <p>
              <strong>Email:</strong> {submitted.email}
            </p>
            <p>
              <strong>Phone:</strong> {submitted.phone || 'N/A'}
            </p>
            <p>
              <strong>Address:</strong> {submitted.address}
            </p>
            <p>
              <strong>City:</strong> {submitted.city}
            </p>
            <p>
              <strong>Zip:</strong> {submitted.zip}
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default CustomerFormPage;
