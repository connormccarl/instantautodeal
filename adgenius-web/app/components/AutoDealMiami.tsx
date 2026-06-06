'use client';

import { useState, useEffect } from "react";


export default function AutoDealMiami() {
    const [search, setSearch] = useState("");
    const [car, setCar] = useState({});
    const [carImages, setCarImages] = useState([
        "/202604-b0ffac33380b452c87dc9dbbf9c66180.jpg",
        "202604-aaefb73f22bb42468a7e008c9e7274eb.jpg",
    ]);

    // get current CAR from search params
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const car = {
            make: params.get("make") || "BMW",
            model: params.get("model") || "4 Series",
            year: params.get("year") || "2014",
        };

        setCar(car);
    }, []);

  return (
    <div className="">
        <img src="/autodeal_miami_logo.png" alt="AutoDeal Miami" className="w-100 h-auto mx-auto px-14 py-4" />
        <h1 className="text-3xl mb-4 px-4 font-medium">{car.year} {car.make} {car.model}</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1 overflow-scrolling-auto bg-red-200">
            {carImages.map((src, index) => (
                <img key={index} src={src} alt={`{car.year} ${car.make} ${car.model}`} className="w-100 h-auto object-cover" />
            ))}
        </div>
        <div className="h-24 text-2xl bg-[#0ef652b] flex items-center justify-center">
            load more...
        </div>

    </div>
  );
}