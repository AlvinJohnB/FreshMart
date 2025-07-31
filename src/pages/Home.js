import React from "react";
import FeaturedProducts from "../components/FeaturedProducts";

function Home() {
  return (
    <div className="container">
      <section className="banner">
        <h1 className="text-center mt-5">Welcome to Our Store</h1>
        <p className="text-center mb-5">
          Discover the freshest and finest products available online.
        </p>
      </section>
      <FeaturedProducts />
    </div>
  );
}

export default Home;
