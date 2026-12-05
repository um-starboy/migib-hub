
function Admin() {
  return (
    <main className="container section">
      <span className="section-label">MIGIB HUB MANAGEMENT</span>
      <h1>Admin <span style={{ color: "#ed8b42" }}>Dashboard.</span></h1>
      <p>Manage your food discovery platform.</p>

      <div className="row g-4 mt-3">
        {[
          ["Food Categories", "Manage food categories"],
          ["Recipes", "Add and manage recipes"],
          ["Restaurants", "Manage restaurant listings"],
        ].map(([title, description]) => (
          <div className="col-md-4" key={title}>
            <div className="category-card">
              <h5>{title}</h5>
              <span>{description}</span>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Admin;
