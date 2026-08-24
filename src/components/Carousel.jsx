import React from "react";
import { DataProvider } from "../context/DataContext"
import {getData} from "../context/DataContext"
import { useEffect } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SliderImport from "react-slick"
import {AiOutlineArrowLeft} from 'react-icons/ai'
import {AiOutlineArrowRight} from 'react-icons/ai'
import Category from "./Category";

const Slider = SliderImport.default ?? SliderImport
console.log("SLIDER=", Slider)
console.log("SLIDER TYPE=",typeof Slider)



const Carousel = () => {
  const { data, fetchAllProducts } = getData()
  console.log(data);

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const SamplePrevArrow = (props) => {
    const {className, style, onClick} = props;
    return (
      <div 
      onClick={onClick} 
      className={`arrow ${className}`} style={{zIndex:3}}>
        <AiOutlineArrowLeft className='arrows' 
        style={{...style, display: "block", borderRadius:"50px", background:"#f53347", color:"white", position:"absolute", padding:"2px", left:"50px"}} onMouseOver={(e) =>{
          e.this.style.backgroundColor='#555';
        }} />
      </div>
    )
  }

  const SampleNextArrow = (props) => {
    const {className, style, onClick} = props;
    return (
      <div 
      onClick={onClick} 
      className={`arrow ${className}`}>
        <AiOutlineArrowRight className="arrows" 
        style={{...style, display: "block", borderRadius:"50px", background:"#f53347", color:"white", position:"absolute", padding:"2px", right:"50px"}} />
      </div>
    )
  }


  var settings = {
    dots: false,
    autoplay: true,
    autoplaySpeed: 2000,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: false,
    nextArrow: <SampleNextArrow to="next" />,
    prevArrow: <SamplePrevArrow to="prev" />,
  };

  return ( 
    <div>
      <Slider {...settings}>
        {
          data?.slice(0,7).map((item, index) => (
            <div key={index} className="bg-linear-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] -z-10">
              <div className="flex gap-10 justify-center h-150 items-center px-4">
                <div className="space-y-6">
                  <h3 className="text-red-500 font-semibold font-sans text-sm">Powering Your World with the Best</h3>
                  <h1 className="text-4xl font-bold uppercase line-clamp-3 md:w-125 text-white">{item.title}</h1>
                  <p className="md:w-125 line-clamp-3 text-gray-400 pr-7">{item.description}</p>
                  <button className="bg-linear-to-r from-red-500 to-purple-500 text-white px-3 py-2rounded-md cursor-pointer mt-2">Shop Now</button>
                </div>
                <div>
                  <img src={item.image} alt={item.title} className="rounded w-137.5 hover:scale-105 transition-all shadow-2xl lg:size-2/3 shadow-red-400" />
                </div>
              </div>
            </div>
          ))
        }
      </Slider>
      <Category />
    </div>
  );
};

export default Carousel;
