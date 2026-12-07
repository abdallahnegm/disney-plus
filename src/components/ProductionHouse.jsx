import { Link } from "react-router-dom";

import disney from "../assets/Images/disney.png";
import marvel from "../assets/Images/marvel.png";
import nationalG from "../assets/Images/nationalG.png";
import pixar from "../assets/Images/pixar.png";
import starwar from "../assets/Images/starwar.png";

import starwarV from "../assets/Videos/star-wars.mp4";
import disneyV from "../assets/Videos/disney.mp4";
import marvelV from "../assets/Videos/marvel.mp4";
import nationalGeographicV from "../assets/Videos/national-geographic.mp4";
import pixarV from "../assets/Videos/pixar.mp4";

function ProductionHouse() {
  const productionHouseList = [
    {
      id: 1,
      name: "Disney",
      slug: "disney",
      image: disney,
      video: disneyV,
    },
    {
      id: 2,
      name: "Pixar",
      slug: "pixar",
      image: pixar,
      video: pixarV,
    },
    {
      id: 3,
      name: "Marvel",
      slug: "marvel",
      image: marvel,
      video: marvelV,
    },
    {
      id: 4,
      name: "Star Wars",
      slug: "starwars",
      image: starwar,
      video: starwarV,
    },
    {
      id: 5,
      name: "National Geographic",
      slug: "nationalgeographic",
      image: nationalG,
      video: nationalGeographicV,
    },
  ];

  return (
    <section
      id="studios"
      className="relative isolate overflow-hidden bg-[#070B16] px-4 md:px-8 lg:px-12 py-10 md:py-14"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-64 bg-[#02A8E0]/[0.04] blur-[100px] rounded-full" />

        <div className="absolute bottom-0 right-1/4 w-96 h-64 bg-[#02A8E0]/[0.03] blur-[100px] rounded-full" />
      </div>

      {/* Section Heading */}
      <div className="max-w-7xl mx-auto mb-7 relative z-10">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[#02A8E0] text-[10px] md:text-xs font-bold tracking-[0.3em] mb-2">
              EXPLORE THE UNIVERSE
            </p>

            <h2 className="text-white text-2xl md:text-3xl font-bold">
              Explore Studios
            </h2>

            <p className="text-gray-500 text-xs md:text-sm mt-2">
              Discover stories from your favorite studios
            </p>
          </div>

          <span className="hidden sm:block text-gray-500 text-xs tracking-widest">
            05 STUDIOS
          </span>
        </div>
      </div>

      {/* Studio Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5 relative z-10">
        {productionHouseList.map((item) => (
          <Link
            key={item.id}
            to={`/studio/${item.slug}`}
            aria-label={`Explore ${item.name}`}
            className="group relative block aspect-[1.65/1] rounded-2xl overflow-hidden border border-white/10 bg-[#111827] transition-all duration-500 hover:border-[#02A8E0]/60 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(2,168,224,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#02A8E0]"
          >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#02A8E0]/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Studio Image */}
            <img
              src={item.image}
              alt={item.name}
              className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:opacity-0"
            />

            {/* Studio Video */}
            <video
              src={item.video}
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 group-hover:from-black/70 transition-all duration-500" />

            {/* Inner Border */}
            <div className="absolute inset-2 rounded-xl border border-transparent group-hover:border-white/20 transition-all duration-500" />

            {/* Studio Name */}
            <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-3 group-hover:translate-y-0">
              <h3 className="text-white text-xs md:text-sm font-bold tracking-wider text-center">
                {item.name}
              </h3>
            </div>

            {/* Hover Border Glow */}
            <div className="absolute inset-x-8 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#02A8E0] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </Link>
        ))}
      </div>
    </section>
  );
}

export default ProductionHouse;
