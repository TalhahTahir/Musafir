import React, {useEffect}from "react";
import "./main.css";
import hunza from "../../assets/hunzaImg.jpg";
import skardu from "../../assets/skarduImg.jpg";
import cappadocia from "../../assets/cappadocia.jpg";
import marrakesh from "../../assets/marrakesh.jpg";
import bali from "../../assets/bali.jpg";
import petra from "../../assets/petra.jpg";
import isfahan from "../../assets/isfahan.jpg";
import cairo from "../../assets/cairo.jpg";
import maldives from "../../assets/maldives.jpg";
import { HiOutlineClipboardCheck, HiOutlineLocationMarker } from "react-icons/hi";
import AOS from 'aos';
import 'aos/dist/aos.css';

const Data = [
  {
    id: 1,
    imgSrc: hunza,
    destTitle: "Hunza Valley",
    location: "Gilgit-Baltistan, Pakistan",
    grade: "NATURE CULTURE ADVENTURE",
    fees: "$450",
    description:
      "Renowned for its breathtaking mountain landscapes, historic forts, and crystal-clear lakes. Nestled within the Karakoram range, it features iconic highlights like the Passu Cones, Attabad Lake, and the historic Baltit Fort.",
  },
  {
    id: 2,
    imgSrc: skardu,
    destTitle: "Skardu Valley",
    location: "Gilgit-Baltistan, Pakistan",
    grade: "ADVENTURE MOUNTAIN TREK",
    fees: "$550",
    description:
      "The gateway to some of the worlds highest peaks, including K2. Known for its stark cold deserts, serene alpine lakes like Shangrila Resort and Sheosar, and the vast, high-altitude meadows of Deosai National Park.",
  },
    {
    id: 3,
    imgSrc: cappadocia,
    destTitle: "Cappadocia",
    location: "Central Anatolia, Turkey",
    grade: "HISTORY NATURE ADVENTURE",
    fees: "$600",
    description:
      "Famed for its surreal fairy chimneys, ancient underground cities, and cave dwellings. A majestic destination renowned for its iconic sunrise hot air balloon rides over otherworldly volcanic landscapes.",
  },
  {
    id: 4,
    imgSrc: marrakesh,
    destTitle: "Marrakesh",
    location: "Marrakesh-Safi, Morocco",
    grade: "CULTURE HISTORY SHOPPING",
    fees: "$400",
    description:
      "A vibrant former imperial city filled with bustling souks, stunning palaces like Bahia, and ornate mosques. Features the lively Jemaa el-Fnaa square and beautiful botanical oases like the Majorelle Garden.",
  },
  {
    id: 5,
    imgSrc: bali,
    destTitle: "Ubud",
    location: "Bali, Indonesia",
    grade: "CULTURE NATURE RELAXATION",
    fees: "$350",
    description:
      "Located in the worlds most populous Muslim-majority nation, this tropical paradise features iconic tiered rice paddies, dense rainforests, historic Hindu shrines, and vibrant traditional arts workshops.",
  },
  {
    id: 6,
    imgSrc: petra,
    destTitle: "Petra",
    location: "Ma'an Governorate, Jordan",
    grade: "ARCHAEOLOGY HISTORY TREK",
    fees: "$500",
    description:
      "The legendary Rose City carved directly into vibrant red sandstone cliffs by the Nabataeans. Visitors enter through the dramatic Siq canyon to witness the iconic Treasury and sprawling mountain tombs.",
  },
  {
    id: 7,
    imgSrc: isfahan,
    destTitle: "Isfahan",
    location: "Isfahan Province, Iran",
    grade: "ARCHITECTURE HISTORY CULTURE",
    fees: "$300",
    description:
      "Celebrated for its breathtaking Islamic architecture, grand covered bazaars, and historic tiled bridges. Centered around the massive Naqsh-e Jahan Square, a UNESCO World Heritage site flanked by majestic mosques.",
  },
  {
    id: 8,
    imgSrc: cairo,
    destTitle: "Cairo",
    location: "Cairo Governorate, Egypt",
    grade: "HISTORY ARCHAEOLOGY CULTURE",
    fees: "$450",
    description:
      "A sprawling capital on the Nile River, blending historic Islamic architecture with ancient wonders. Home to the iconic Giza Pyramid Complex, the Great Sphinx, and the treasures of the Grand Egyptian Museum.",
  },
  {
    id: 9,
    imgSrc: maldives,
    destTitle: "Maafushi Island",
    location: "Kaafu Atoll, Maldives",
    grade: "BEACH WATER-SPORTS RELAXATION",
    fees: "$700",
    description:
      "A pristine tropical getaway in a vibrant South Asian Muslim nation. Known for its crystal-clear turquoise lagoons, white sandy beaches, incredible coral reef snorkeling, and overwater bungalow experiences.",
  }
];


const Main = () => {

    useEffect(() =>{
      AOS.init({duration: 1500})
    }, [])


  return (
    <section className="main container section">
      <div className="secTitle">
        <h3 data-aos="fade-right" className="title">Most visited destinations</h3>
      </div>

      <div className="secContent grid">
        {Data.map(
          ({ id, imgSrc, destTitle, location, grade, fees, description }) => {
            return (
              <div key={id} data-aos="fade-up" className="singleDestination">
                <div className="imageDiv">
                  <img src={imgSrc} alt={destTitle} />
                </div>

                <div className="cardInfo">
                  <h4 className="destTitle">{destTitle}</h4>
                  <span className="continent flex">
                    <HiOutlineLocationMarker className="icon" />
                    <span className="name">{location}</span>
                  </span>

                  <div className="fees flex">
                    <div className="grade">
                      <span>
                        {grade}
                        &nbsp;
                        <small>+1</small>
                      </span>
                    </div>
                    <div className="price">
                      <h5>{fees}</h5>
                    </div>
                  </div>

                  <div className="desc">
                    <p>{description}</p>
                  </div>

                  <button className="btn flex">
                    DETAILS
                    <HiOutlineClipboardCheck className="icon" />
                  </button>
                </div>
              </div>
            );
          },
        )}
      </div>
    </section>
  );
};

export default Main;
