
function Categories() {
  return (
    <main className="container section">
      <span className="section-label">EXPLORE OUR COLLECTION</span>
      <h1>Food <span style={{ color: "#ed8b42" }}>Categories.</span></h1>
      <p>Discover delicious food from around the world.</p>
      <div className="row g-4 mt-3">
        {["Breakfast", "Lunch", "Dinner", "Desserts", "Drinks", "Traditional Ethiopian"].map((item, i) => (
          <div className="col-6 col-md-4" key={item}>
            <div className="category-card">
              <div className="category-icon">{["🍳", "🍛", "🍽️", "🍰", "🥤", "🇪🇹"][i]}</div>
              <h5>{item}</h5>
              <span>Explore delicious dishes</span>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Categories;
