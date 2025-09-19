import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const BirthdayGift = () => {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
  };

  const images = [
    "/nag-1-1.jpg",
    "/nag-1-2.jpg",
    "/nag-1-3.jpg",
    "/nag-2-1.jpg",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-100 via-pink-200 to-pink-100 p-4 text-center font-sans">
      <h1 className="text-4xl md:text-5xl font-bold text-pink-700 mb-6 animate-pulse">
        Happy Birthday Nagamani 💖
      </h1>

      <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mb-6">
        Dear Nagamani, on this special day, I want to let you know how incredibly
        special you are to me. Your presence lights up every moment, and your
        smile brings joy to everyone around you.
      </p>

      <div className="flex justify-center mb-8">
        <iframe
          width="360"
          height="215"
          src="https://www.youtube.com/embed/SnA5p-qEjLk?autoplay=1&mute=1&loop=1&playlist=SnA5p-qEjLk"
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded-xl shadow-lg"
        ></iframe>
      </div>

      <div className="max-w-xl mx-auto mb-10">
        <Slider {...sliderSettings}>
          {images.map((src, index) => (
            <div key={index}>
              <img
                src={src}
                alt={`memory-${index}`}
                className="rounded-xl w-full h-64 object-cover shadow-md"
              />
            </div>
          ))}
        </Slider>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-xl max-w-2xl mx-auto mb-10">
        <img
          src="/nagamani.jpg"
          alt="Nagamani"
          className="w-40 h-40 object-cover rounded-full mx-auto border-4 border-pink-400 mb-4"
        />
        <h2 className="text-2xl font-semibold text-pink-600 mb-2">About Nagamani</h2>
        <p className="text-gray-700">
          Nagamani is a beautiful soul with a heart full of love and a smile that
          can brighten even the darkest days. Her laughter is contagious, her
          kindness is boundless, and she brings comfort and joy wherever she goes.
        </p>
      </div>

      <div className="bg-pink-50 p-6 rounded-xl shadow-lg max-w-2xl mx-auto">
        <h3 className="text-xl font-semibold text-pink-700 mb-2">From UshaRani:</h3>
        <p className="text-gray-700">
          Thank you for being in my life, Nagamani. Wishing you happiness,
          health, and endless love on your birthday and always. This little web
          page is just a token of the huge love I feel for you.
        </p>
      </div>
    </div>
  );
};

export default BirthdayGift;