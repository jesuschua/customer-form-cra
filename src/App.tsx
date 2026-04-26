import React, { FormEvent, useState } from 'react';
import './App.css';

type Page = 'home' | 'customer' | 'order';

function HomePage({ goToPage }: { goToPage: (page: Page) => void }) {
  return (
    <main className="app">
      <section className="card">
        <h1>Choose a flow</h1>
        <p className="subtitle">Start by choosing what you want to create.</p>
        <div className="actions">
          <button className="button-link" type="button" onClick={() => goToPage('customer')}>
            Customer creation
          </button>
          <button className="button-link secondary" type="button" onClick={() => goToPage('order')}>
            Order creation (stub)
          </button>
        </div>
      </section>
    </main>
  );
}

function CustomerFormPage({ goToPage }: { goToPage: (page: Page) => void }) {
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
          <button type="button" className="back-link" onClick={() => goToPage('home')}>
            ← Back to flow selection
          </button>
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

function OrderStubPage({ goToPage }: { goToPage: (page: Page) => void }) {
  return (
    <main className="app">
      <section className="card">
        <nav className="top-nav">
          <button type="button" className="back-link" onClick={() => goToPage('home')}>
            ← Back to flow selection
          </button>
        </nav>
        <h1>Order Creation</h1>
        <p className="subtitle">This is a stub page for now.</p>
        <p>Next step later: add room + product selection here.</p>
      </section>
    </main>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  if (currentPage === 'customer') {
    return <CustomerFormPage goToPage={setCurrentPage} />;
  }

  if (currentPage === 'order') {
    return <OrderStubPage goToPage={setCurrentPage} />;
  }

  return <HomePage goToPage={setCurrentPage} />;
}

export default App;
