
import "./RentalSections.css";

const purposes = [
  {
    title: "Personal Ride",
    image: "/assets/personal-ride.png",
  },
  {
    title: "Family Trip",
    image: "/assets/family-trip.png",
  },
  {
    title: "Goods Delivery",
    image: "/assets/goods-delivery.png",
  },
];

const vehicles = [
  {
    name: "Suzuki Ertiga",
    subtitle: "Suzuki Petrol Car",
    seats: "7 Seats",
    transmission: "Manual",
    fuel: "Petrol",
    image: "/assets/vehicle-ertiga.jpg",
  },
  {
    name: "Mahindra Thar",
    subtitle: "Mahindra Diesel Car",
    seats: "4 Seats",
    transmission: "Manual",
    fuel: "Petrol",
    image: "/assets/vehicle-ertiga.jpg",
  },
  {
    name: "TVS Apache",
    subtitle: "Apache Sports Bike",
    seats: "2 Seats",
    transmission: "Manual",
    fuel: "Petrol",
    image: "/assets/vehicle-ertiga.jpg",
  },
  {
    name: "TATA EV",
    subtitle: "Tata Electric Car",
    seats: "4 Seats",
    transmission: "Auto",
    fuel: "EV",
    image: "/assets/vehicle-ertiga.jpg",
  },
];

function RentalSections() {
  return (
    <div className="rental-container">

      {/* Rental Purpose Section */}
      <section className="purpose-section">
        <h2 className="purpose-heading">
          What are you Renting for ?
        </h2>

        <div className="purpose-list">
          {purposes.map((item) => (
            <div className="purpose-item" key={item.title}>
              <img src={item.image} alt={item.title} />
            </div>
          ))}
        </div>
      </section>

      {/* Vehicle Categories Section */}
      <section className="category-section">
        <h2 className="category-heading">
  <span className="explore-text">Explore by </span>
  <span className="vehicle-text">Vehicle Categories</span>
</h2>

        <div className="vehicle-list">
          {vehicles.map((vehicle) => (
            <div className="vehicle-card" key={vehicle.name}>

              <div className="vehicle-top">
                <span className="rating">
                  <span className="star">★</span> 4.8
                </span>
                <span className="heart">♡</span>
              </div>

              <div className="vehicle-photo">
                <img src={vehicle.image} alt={vehicle.name} />
              </div>

              <div className="vehicle-content">
                <h3>{vehicle.name}</h3>
                <p className="vehicle-subtitle">{vehicle.subtitle}</p>

                <div className="vehicle-features">
                  <span>♙ {vehicle.seats}</span>
                  <span>⚙ {vehicle.transmission}</span>
                  <span>⛽ {vehicle.fuel}</span>
                </div>

                <div className="vehicle-footer">
                  <p className="vehicle-price">
                    ₹1000 <span>Per Day</span>
                  </p>

                  <button
                    className="book-now"
                    onClick={() => alert(`Selected ${vehicle.name}`)}
                  >
                    Book Now
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default RentalSections;
