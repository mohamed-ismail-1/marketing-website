import './Explorevehiclecategories.css';
import bikesImage from "../assets/bikes.png";
import carsImage from "../assets/cars.png";
import tempoImage from "../assets/tempo.png";
import busImage from "../assets/bus.png";
import minivanImage from "../assets/mini-van.png";
import electriccarImage from "../assets/electric-car.png";
import {Link} from "react-router-dom";


function Explorevehiclecategories() {
    return (
        <section className="explore-vehicle-categories">
            <div className="explore-header">

                     <h2>Explore by Vehicle Categories</h2>
                    <Link to="/explore-all-vehicles" className="view-all-link"> view all vehicle <span>&gt;</span></Link>
                     
                </div>

            <div className="categories-cards">

                <div className="category-card">
                    <img src={bikesImage} alt="Bikes" className="category-image"/>
                    <h3>Bikes</h3>
                    <Link to="/explore-all-vehicles?category=bikes" className="explore-button"> &gt; </Link>

                </div>

                <div className="category-card">
                    <img src={carsImage} alt="Cars" className="category-image"/>
                    <h3>Cars</h3>
                    <Link to="/explore-all-vehicles?category=cars" className="explore-button"> &gt; </Link>
                </div>

                <div className="category-card">
                    <img src={tempoImage} alt="Tempo" className="category-image"/>
                    <h3>Tempo</h3>
                    <Link to="/explore-all-vehicles?category=tempo" className="explore-button"> &gt; </Link>
                </div>

                <div className="category-card">
                    <img src={minivanImage} alt="Mini Van" className="category-image"/>
                    <h3>Mini Van</h3>
                    <Link to="/explore-all-vehicles?category=minivan" className="explore-button"> &gt; </Link>
                </div>

                <div className="category-card">
                    <img src={busImage} alt="Bus" className="category-image"/>
                    <h3>Bus</h3>
                    <Link to="/explore-all-vehicles?category=bus" className="explore-button"> &gt; </Link>
                </div>

                <div className="category-card">
                    <img src={electriccarImage} alt="Electric Cars" className="category-image"/>
                    <h3>Electric Cars</h3>
                    <Link to="/explore-all-vehicles?category=electric" className="explore-button"> &gt; </Link>
                </div>




            </div>


            </section>
    );
}
    export default Explorevehiclecategories;






