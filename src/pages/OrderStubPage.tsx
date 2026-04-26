import React from 'react';
import { Link } from 'react-router-dom';

function OrderStubPage() {
  return (
    <main className="app">
      <section className="card">
        <nav className="top-nav">
          <Link className="back-link" to="/">
            ← Back to flow selection
          </Link>
        </nav>
        <h1>Order Creation</h1>
        <p className="subtitle">This is a stub page for now.</p>
        <p>Next step later: add room + product selection here.</p>
      </section>
    </main>
  );
}

export default OrderStubPage;
