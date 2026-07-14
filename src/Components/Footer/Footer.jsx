import React, {useEffect} from 'react'
import './footer.css'
import video2 from '../../assets/fvideo.mp4'
import { FiSend } from "react-icons/fi";
import { MdOutlineTravelExplore } from 'react-icons/md';
import { FiFacebook, FiInstagram } from "react-icons/fi";
import { FaTripadvisor } from "react-icons/fa";
import { FiChevronRight } from "react-icons/fi";
import AOS from 'aos';
import 'aos/dist/aos.css';

const Footer = () => {

  useEffect(() =>{
    AOS.init({duration: 1500})
  }, [])
  return (
    <section className='footer'>
      <div className="videoDiv">
        <video src={video2} muted autoPlay loop type="video/mp4"></video>
      </div>

      <div className="secContent container">
        <div className="contactDiv flex">
          <div data-aos="fade-up" className="text">
            <small>KEEP IN TOUCH</small>
            <h2>Travel with us</h2>
          </div>

          <div data-aos="fade-up" className="inputDiv flex">
            <input type="text" placeholder='Enter Email Address' />
            <button className="btn flex" type="submit">SEND <FiSend className="icon" /></button>
            </div>
        </div>

        <div className="footerCard flex">
          <div className="footerIntro flex">
            <div className="logoDiv">
              <a href="#" className="logo flex">
                <MdOutlineTravelExplore className="icon" />Musafir.</a>
            </div>

            <div data-aos="fade-up" className="footerParagraph">
              Discover the world's most breathtaking cultural and natural wonders with our curated travel packages. From majestic mountain valleys to historic ancient cities, we are dedicated to crafting unforgettable journeys tailored to your sense of adventure. Stay connected with us for exclusive travel guides, expert booking support, and special holiday offers. Wherever your wanderlust takes you, we provide the seamless planning you need to explore with absolute confidence.
            </div>
            <div data-aos="fade-up" className="footerSocials flex">
              <FiFacebook className="icon" />
              <FiInstagram className="icon" />
              <FaTripadvisor className="icon" />
            </div>
          </div>
          <div className="footerLinks grid">

            <div data-aos="fade-up" data-aos-duration="1500" className="linkGroup">
              <span className="groupTitle">
                OUR AGENCY
              </span>

              <li className="footerList flex">
                <FiChevronRight className="icon" />
                Services
              </li>

              <li className="footerList flex">
                <FiChevronRight className="icon" />
                Agency
              </li>

              <li className="footerList flex">
                <FiChevronRight className="icon" />
                Tourism
              </li>

              <li className="footerList flex">
                <FiChevronRight className="icon" />
                Payment
              </li>
            </div>

            <div data-aos="fade-up" data-aos-duration="2000" className="linkGroup">
              <span className="groupTitle">
                PARTNERS
              </span>

              <li className="footerList flex">
                <FiChevronRight className="icon" />
                Bookings
              </li>

              <li className="footerList flex">
                <FiChevronRight className="icon" />
                Rentcars
              </li>

              <li className="footerList flex">
                <FiChevronRight className="icon" />
                HostelWorld
              </li>

              <li className="footerList flex">
                <FiChevronRight className="icon" />
                Trivago
              </li>
            </div>

            <div data-aos="fade-up" data-aos-duration="2500" className="linkGroup">
              <span className="groupTitle">
                LAST MINUTE
              </span>

              <li className="footerList flex">
                <FiChevronRight className="icon" />
                Kashmir
              </li>

              <li className="footerList flex">
                <FiChevronRight className="icon" />
                Morroco
              </li>

              <li className="footerList flex">
                <FiChevronRight className="icon" />
                Indonesia
              </li>

              <li className="footerList flex">
                <FiChevronRight className="icon" />
                cairo
              </li>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-offset="0" className="footerDiv flex">
            <small>BEST TRAVEL WEBSITE THEME</small>
            <small>COPYRIGHTS RESERVED - TALHA TAHIR 2026</small>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Footer