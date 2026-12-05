
import { useState } from "react";
import { Link } from "react-router-dom";

const categories = [
  { name: "Breakfast", icon: "🍳", count: "12 dishes" },
  { name: "Lunch", icon: "🍛", count: "24 dishes" },
  { name: "Dinner", icon: "🍽️", count: "18 dishes" },
  { name: "Desserts", icon: "🍰", count: "16 dishes" },
  { name: "Drinks", icon: "🥤", count: "10 dishes" },
  { name: "Traditional", icon: "🇪🇹", count: "20 dishes" },
];

const foods = [
  {
    name: "Ethiopian Doro Wat",
    category: "Traditional",
    price: "Traditional favorite",
    image: "photo-1547592180-85f173990554",
    rating: "4.9",
  },
  {
    name: "Classic Beef Burger",
    category: "Fast Food",
    price: "Popular choice",
    image: "photo-1568901346375-23c9450c58cd",
    rating: "4.8",
  },
  {
    name: "Creamy Italian Pasta",
    category: "International",
    price: "Chef's choice",
    image: "photo-1473093295043-cdd812d0e601",
    rating: "4.9",
  },
];

const image = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;

function Home() {
  const [search, setSearch] = useState("");

  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <section className="hero-section">
        <div className="hero-overlay"></div>

        <div className="container hero-content">
          <div className="hero-text">
            <div className="eyebrow">
              <span></span> DISCOVER THE WORLD OF FOOD
            </div>

            <h1>
              Good food.
              <br />
              <span>Great moments.</span>
            </h1>

            <p>
              Discover delicious dishes, explore amazing recipes,
              and find the restaurants worth talking about.
            </p>

            <div className="hero-buttons">
              <Link to="/categories" className="primary-btn">
                Explore food <i className="bi bi-arrow-right"></i>
              </Link>
              <Link to="/recipes" className="secondary-btn">
                Discover recipes
              </Link>
            </div>

            <div className="hero-stats">
              <div>
                <strong>100+</strong>
                <span>Food discoveries</span>
              </div>
              <div>
                <strong>50+</strong>
                <span>Delicious recipes</span>
              </div>
              <div>
                <strong>20+</strong>
                <span>Restaurants</span>
              </div>
            </div>
          </div>

          <div className="hero-badge">
            <span>✦</span> A WORLD OF FLAVORS
          </div>
        </div>
      </section>

      <section className="search-section container">
        <div className="search-box">
          <i className="bi bi-search"></i>
          <input
            type="search"
            placeholder="Search for food, recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="button">Search</button>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="section-label">EXPLORE</span>
            <h2>What are you <span>craving?</span></h2>
            <p>Find something delicious for every moment.</p>
          </div>
          <Link to="/categories" className="view-link">
            All categories <i className="bi bi-arrow-up-right"></i>
          </Link>
        </div>

        <div className="row g-3">
          {categories.map((cat) => (
            <div className="col-6 col-md-4 col-lg-2" key={cat.name}>
              <Link to="/categories" className="category-card">
                <div className="category-icon">{cat.icon}</div>
                <h5>{cat.name}</h5>
                <span>{cat.count}</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="section-label">HANDPICKED FOR YOU</span>
            <h2>Popular <span>discoveries.</span></h2>
            <p>Some delicious places to start your journey.</p>
          </div>
          <Link to="/categories" className="view-link">
            Explore more <i className="bi bi-arrow-up-right"></i>
          </Link>
        </div>

        <div className="row g-4">
          {filteredFoods.length > 0 ? (
            filteredFoods.map((food) => (
              <div className="col-md-6 col-lg-4" key={food.name}>
                <div className="food-card">
                  <div className="food-image">
                    <img src={image(food.image)} alt={food.name} />
                    <span className="food-rating">
                      <i className="bi bi-star-fill"></i> {food.rating}
                    </span>
                    <button className="favorite-btn" aria-label={`Save ${food.name}`}>
                      <i className="bi bi-heart"></i>
                    </button>
                  </div>

                  <div className="food-info">
                    <span className="food-category">{food.category}</span>
                    <h4>{food.name}</h4>
                    <div className="food-bottom">
                      <span>{food.price}</span>
                      <Link to="/categories">
                        Discover <i className="bi bi-arrow-right"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12">
              <p className="empty-message">
                No matching foods found. Try another search.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="featured-section container">
        <div className="featured-image">
          <img
            src={image("photo-1547592180-85f173990554")}
            alt="Delicious food"
          />
        </div>

        <div className="featured-content">
          <span className="section-label">THE RECIPE SPOTLIGHT</span>
          <h2>Something delicious is always cooking.</h2>
          <p>
            Discover inspiring recipes, explore new flavors,
            and bring something special to your table.
          </p>
          <Link to="/recipes" className="primary-btn">
            Explore recipes <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </section>

      <section className="restaurant-section">
        <div className="container restaurant-inner">
          <div>
            <span className="section-label">GOOD FOOD, GREAT PLACES</span>
            <h2>Find your next <span>favorite spot.</span></h2>
            <p>
              Explore restaurants, discover local favorites,
              and find somewhere worth visiting.
            </p>
          </div>
          <Link to="/restaurants" className="primary-btn">
            Discover restaurants <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
