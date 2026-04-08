import React from "react";
import bookimg from "../../assets/pngwing 1.png";

const Banner = () => {
  return (
    <nav className="bg-base-200 shadow-sm">
      <div className="hero  min-h-[70vh] container mx-auto">
      <div className="hero-content flex-col lg:flex-row-reverse w-full">
        <img
          src={bookimg}
          className="max-w-sm rounded-lg shadow-2xl justify-between"
        />
        <div>
          <h1 className="text-5xl font-bold">
            Books to freshen up <br /> your bookshelf{" "}
          </h1>

          <button className="btn btn-success mt-4 ">View the List </button>
        </div>
      </div>
    </div>
    </nav>
  );
};

export default Banner;
