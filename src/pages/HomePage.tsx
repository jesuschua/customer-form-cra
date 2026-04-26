import React from 'react';
import { Link } from 'react-router-dom';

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

export default HomePage;
