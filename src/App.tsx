import React, { FormEvent, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import './App.css';

function HomePage() {
  return (
    <main className="app">
      <section className="card">
        <h1>Choose a flow</h1>
        <p className="subtitle">Start by choosing what you want to create.</p>
        <div className="actions">
          <Link className="button-link" to="/customers/new">
            Customer creation
          </Link>
          <Link className="button-link secondary" to="/orders/new">
            Order creation (stub)
          </Link>
        </div>
      </section>
    </main>
  );
}

function CustomerFormPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState<{ name: string; email: string; phone: string } | null>(null);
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
    });
  };

  return (
    <main className="app">
      <section className="card">
        <nav className="top-nav">
          <Link className="back-link" to="/">← Back to flow selection</Link>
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

          {error && <p className="error">{error}</p>}

          <button type="submit">Save Customer</button>
        </form>

        {submitted && (
          <div className="result">
            <h2>Submitted Customer</h2>
            <p><strong>Name:</strong> {submitted.name}</p>
            <p><strong>Email:</strong> {submitted.email}</p>
            <p><strong>Phone:</strong> {submitted.phone || 'N/A'}</p>
          </div>
        )}
      </section>
    </main>
  );
}

function OrderStubPage() {
  return (
    <main className="app">
      <section className="card">
        <nav className="top-nav">
          <Link className="back-link" to="/">← Back to flow selection</Link>
        </nav>
        <h1>Order Creation</h1>
        <p className="subtitle">This is a stub page for now.</p>
        <p>Next step later: add room + product selection here.</p>
      </section>
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/customers/new" element={<CustomerFormPage />} />
      <Route path="/orders/new" element={<OrderStubPage />} />
    </Routes>
  );
}

export default App;
