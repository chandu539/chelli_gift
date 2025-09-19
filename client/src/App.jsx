// App.js
import React, { useState, useEffect } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import "./index.css"; // keep your tailwind + custom styles here

function App() {
  // ----- EVENT / COUNTDOWN -----
  // This countdown is set to the "Maturity Function" (as you requested).
  // Replace the date below if needed.
  const eventDate = new Date("2025-10-05T18:30:00");

  const [timeRemaining, setTimeRemaining] = useState(
    calculateTimeRemaining(eventDate)
  );
  const [daysRemaining, setDaysRemaining] = useState(
    calculateDaysRemaining(eventDate)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(calculateTimeRemaining(eventDate));
      setDaysRemaining(calculateDaysRemaining(eventDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [eventDate]);

  function calculateTimeRemaining(targetDate) {
    const now = new Date();
    const timeDiff = targetDate - now;
    if (timeDiff <= 0) return { hours: 0, minutes: 0, seconds: 0 };

    const hours = Math.floor(timeDiff / (1000 * 60 * 60));
    const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

    return { hours, minutes, seconds };
  }

  function calculateDaysRemaining(targetDate) {
    const now = new Date();
    const timeDiff = targetDate - now;
    return Math.max(0, Math.ceil(timeDiff / (1000 * 60 * 60 * 24)));
  }

  // ----- GOOGLE CALENDAR LINK (example) -----
  const googleCalendarURL = `https://www.google.com/calendar/render?action=TEMPLATE&text=Maturity%20Function%20of%20Nagamani&dates=20251005T183000Z/20251005T230000Z&details=Join%20us%20to%20celebrate!&location=Venue%20TBD`;

  // ----- SLIDER SETTINGS -----
  const sliderSettings = {
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    dots: true,
    arrows: true,
    adaptiveHeight: true,
  };

  // ----- DATA: Replace image paths and text with real content / Cloudinary URLs -----
  const birthdaySlides = [
    { year: 2010, img: "/images/bday-2010.jpg", caption: "2010 – The Cutest Cake Smash" },
    { year: 2013, img: "/images/bday-2013.jpg", caption: "2013 – The Princess Dress" },
    { year: 2020, img: "/images/bday-2020.jpg", caption: "2020 – Pandemic Birthday at Home" },
    // add more...
  ];

  const schoolSlides = {
    primary: [
      { img: "/images/school-primary-1.jpg", caption: "First day at school" },
      { img: "/images/school-primary-2.jpg", caption: "Classroom fun" },
    ],
    highschool: [
      { img: "/images/school-high-1.jpg", caption: "Annual Day Award" },
      { img: "/images/school-high-2.jpg", caption: "Friends for life" },
    ],
  };

  const achievements = [
    { title: "First prize in Dance Competition", year: 2017, img: "/images/ach-dance-2017.jpg" },
    { title: "Science Fair - 2nd Prize", year: 2018, img: "/images/ach-science-2018.jpg" },
    // add more...
  ];

  const trips = [
    { caption: "Goa 2018 – Beach Vibes", img: "/images/goa-2018.jpg" },
    { caption: "Ooty Picnic – Fun with Friends", img: "/images/ooty-2019.jpg" },
    // add more...
  ];

  const familyPhotos = [
    { caption: "With Mom & Dad", img: "/images/family-1.jpg" },
    { caption: "Sibling love", img: "/images/family-2.jpg" },
    { caption: "Grandparents' hug", img: "/images/family-3.jpg" },
  ];

  const festivals = [
    { caption: "Diwali 2021", img: "/images/diwali-2021.jpg" },
    { caption: "Pongal Celebration", img: "/images/pongal.jpg" },
    { caption: "Wedding Ceremony", img: "/images/wedding.jpg" },
  ];

  // Family members details (placeholder data: update with actual details)
  const familyMembers = [
    {
      role: "Father",
      name: "Rambabu",
      profession: "Senior Manager - ABC Corp",
      qualification: "MBA",
      dob: "1978-03-15",
      marriageDate: "2000-06-20",
      img: "/images/father.png",
    },
    {
      role: "Mother",
      name: "Ramana",
      profession: "School Teacher",
      qualification: "B.Ed",
      dob: "1980-11-02",
      marriageDate: "2000-06-20",
      img: "/images/mother.jpg",
    },
    {
      role: "Brother",
      name: "Chandu",
      profession: "Software Developer",
      qualification: "B.Tech (CSE)",
      dob: "2001-08-10",
      marriageDate: "—",
      img: "/images/brother.jpg",
    },
  ];

  // Wishes to display (can be extended or loaded dynamically)
  const wishes = [
    { from: "Mom", text: "My sunshine — I am so proud of you!" },
    { from: "Dad", text: "Keep shining and stay humble." },
    { from: "Bestie", text: "To more adventures together!" },
    { from: "Sister-in-law", text: "Love you forever." },
  ];

  // All gallery items (for filterable gallery)
  const galleryItems = [
    ...birthdaySlides.map((s) => ({ type: "Birthdays", img: s.img, caption: s.caption })),
    ...schoolSlides.primary.map((s) => ({ type: "School", img: s.img, caption: s.caption })),
    ...schoolSlides.highschool.map((s) => ({ type: "School", img: s.img, caption: s.caption })),
    ...achievements.map((a) => ({ type: "Achievements", img: a.img, caption: `${a.title} – ${a.year}` })),
    ...trips.map((t) => ({ type: "Picnics", img: t.img, caption: t.caption })),
    ...familyPhotos.map((f) => ({ type: "Family", img: f.img, caption: f.caption })),
    ...festivals.map((f) => ({ type: "Functions", img: f.img, caption: f.caption })),
  ];

  // ----- Gallery filter & modal preview state -----
  const [activeFilter, setActiveFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState(null);
  function openModal(item) {
    setModalImage(item);
    setModalOpen(true);
  }
  function closeModal() {
    setModalOpen(false);
    setModalImage(null);
  }

  const filters = ["All", "Birthdays", "School", "Achievements", "Picnics", "Family", "Functions"];

  // ----- Helper: format dates (simple) -----
  function formatDate(dateStr) {
    if (!dateStr || dateStr === "—") return "—";
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    return d.toLocaleDateString();
  }

  return (
    <div className="bg-gradient-to-b from-purple-50 to-white min-h-screen text-gray-800 font-sans">
      {/* Header / Welcome */}
      <header >
       {/* Welcome / Opening Hero Section */}
      <section className="bg-white py-16 rounded-lg shadow-sm max-w-5xl mx-auto mb-12 border border-gray-200">
        <div className="text-center px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
            ✨ The Beautiful Story of <span className="text-pink-600">Chinthalli</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-600 italic font-medium leading-relaxed">
            "From childhood giggles to today’s celebrations, every memory shines brighter than ever."
          </p>
          <p className="mt-4 text-md md:text-lg text-gray-500">
            Welcome to a treasure of love, laughter, and unforgettable memories ❤️
          </p>
        </div>
      </section>
      </header>

     


      <main className="space-y-12 px-4 md:px-8 lg:px-20 pb-16">
        {/* Video Montage (top) */}
        <section className="max-w-4xl mx-auto rounded-lg overflow-hidden shadow-lg">
          <iframe
            className="w-full h-64 md:h-96"
            src="https://www.youtube.com/embed/VvUWaxC6hgc?autoplay=1&mute=0&controls=0&rel=0&modestbranding=1&playsinline=1&loop=1&playlist=VvUWaxC6hgc
"
            title="Video Montage"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        </section>

        {/* Countdown & Save the Date */}
        <section className="max-w-3xl mx-auto text-center">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h2 className="text-2xl font-bold mb-2">Countdown — Maturity Function</h2>
            <p className="text-sm text-gray-600 mb-4">Celebration Date: <strong>05 October 2025 • 6:30 PM</strong></p>

            <div className="flex justify-center gap-4 mb-3">
              <div className="bg-purple-50 rounded-lg px-6 py-3">
                <span className="block text-3xl font-bold">{timeRemaining.hours}</span>
                <span className="text-sm text-gray-500">Hours</span>
              </div>
              <div className="bg-purple-50 rounded-lg px-6 py-3">
                <span className="block text-3xl font-bold">{timeRemaining.minutes}</span>
                <span className="text-sm text-gray-500">Minutes</span>
              </div>
              <div className="bg-purple-50 rounded-lg px-6 py-3">
                <span className="block text-3xl font-bold">{timeRemaining.seconds}</span>
                <span className="text-sm text-gray-500">Seconds</span>
              </div>
            </div>

            <p className="text-gray-600 mb-4">Only <strong>{daysRemaining}</strong> days left — save the date!</p>

            <a
              href={googleCalendarURL}
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-semibold shadow animate-pulse"
            >
              Add to Google Calendar
            </a>
          </div>
        </section>

        {/* Birthday Memories (Year-by-year slider) */}
        
        <section className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 animate-bounce">🎂 Birthday Memories (Year by Year)</h2>
          
          {/* Fixed Birthday Date */}
          <div className="text-center mb-6">
            <p className="text-lg font-semibold text-pink-700">
              🎉 Chinthalli’s Birthday: <span className="text-purple-600">06 June</span>
            </p>
          </div>

          <Slider {...sliderSettings}>
            {birthdaySlides.map((s, idx) => (
              <div key={idx} className="px-4">
                <div className="rounded-xl overflow-hidden shadow-lg bg-white p-3">
                  <img
                    src={s.img}
                    alt={`bday-${s.year}`}
                    className="w-full h-72 md:h-96 object-cover rounded-md"
                  />
                  <div className="mt-3 text-center">
                    <p className="text-lg font-medium text-pink-600">{s.caption}</p>
                    <p className="text-sm text-gray-500 mt-1">Year: {s.year}</p>
                    
                    {/* Relevant Birthday Highlight */}
                    <div className="mt-3 text-left max-w-xl mx-auto bg-pink-50 p-3 rounded-md shadow-sm">
                      <p className="text-gray-700">
                        <strong>Highlight:</strong> {s.highlight || "A special birthday celebration"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </section>


        {/* School Memories */}
        <section className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 animate-bounce">🏫 School Memories</h2>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">Primary School</h3>
            <Slider {...sliderSettings}>
              {schoolSlides.primary.map((s, i) => (
                <div key={`p-${i}`} className="px-3">
                  <img src={s.img} alt={`primary-${i}`} className="w-full h-64 object-cover rounded-lg shadow" />
                  <p className="mt-2 text-sm text-gray-700">{s.caption}</p>
                </div>
              ))}
            </Slider>
          </div>

          <div>
            <h3 className="font-semibold mb-2 ">High School</h3>
            <Slider {...sliderSettings}>
              {schoolSlides.highschool.map((s, i) => (
                <div key={`h-${i}`} className="px-3">
                  <img src={s.img} alt={`high-${i}`} className="w-full h-64 object-cover rounded-lg shadow" />
                  <p className="mt-2 text-sm text-gray-700">{s.caption}</p>
                </div>
              ))}
            </Slider>
          </div>
        </section>

        {/* Achievements */}
        <section className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 animate-bounce">🏆 Achievements</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {achievements.map((a, i) => (
              <div key={i} className="bg-white rounded-lg shadow p-3">
                <img src={a.img} alt={a.title} className="w-full h-44 object-cover rounded-md" />
                <div className="mt-3">
                  <p className="font-semibold">{a.title}</p>
                  <p className="text-sm text-gray-500">Year: {a.year}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Picnics & Trips */}
        <section className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 animate-bounce">🧳 Picnics & Trips</h2>
          <Slider {...sliderSettings}>
            {trips.map((t, i) => (
              <div key={i} className="px-3">
                <img src={t.img} alt={`trip-${i}`} className="w-full h-72 md:h-96 object-cover rounded-lg shadow" />
                <p className="mt-2 text-center font-medium">{t.caption}</p>
              </div>
            ))}
          </Slider>
        </section>

        {/* Family Memories + Family Details */}
        <section className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 animate-bounce">👪 Family Memories</h2>

          <Slider {...sliderSettings}>
            {familyPhotos.map((f, i) => (
              <div key={i} className="px-3">
                <img src={f.img} alt={`family-${i}`} className="w-full h-72 md:h-96 object-cover rounded-lg shadow" />
                <p className="mt-2 text-center">{f.caption}</p>
              </div>
            ))}
          </Slider>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {familyMembers.map((m, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow p-4 text-left">
                <img src={m.img} alt={m.name} className="w-full h-70 object-cover rounded-md mb-3" />
                <h4 className="text-lg font-semibold">{m.role}: {m.name}</h4>
                <p className="text-sm text-gray-600">{m.profession}</p>
                <p className="text-sm mt-2"><strong>Qualification:</strong> {m.qualification}</p>
                <p className="text-sm"><strong>DOB:</strong> {formatDate(m.dob)}</p>
                
              </div>
            ))}
          </div>
        </section>

        {/* Functions & Festivals */}
        <section className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 animate-bounce">🎉 Functions & Festivals</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {festivals.map((f, i) => (
              <div key={i} className="bg-white rounded-lg shadow overflow-hidden">
                <img src={f.img} alt={`fest-${i}`} className="w-full h-48 object-cover" />
                <div className="p-3">
                  <p className="font-medium">{f.caption}</p>
                  <div className="mt-2 flex gap-2">
                    <span className="text-sm px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">Festival</span>
                    <span className="text-sm px-2 py-1 rounded-full bg-pink-100 text-pink-800">Cultural</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Wishes Section (ticker/cards) */}
        <section className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 animate-bounce">💌 Wishes from Friends & Family</h2>
          <div className="bg-white rounded-lg p-4 shadow">
            {/* simple horizontal ticker */}
            <div className="overflow-x-auto whitespace-nowrap py-2 animate-none">
              {wishes.map((w, i) => (
                <div key={i} className="inline-block bg-pink-300 border border-pink-100 rounded-lg px-5 py-3 mr-4">
                  <p className="font-semibold">{w.from}</p>
                  <p className="text-sm text-gray-600">{w.text}</p>
                </div>
              ))}
            </div>
            {/* also show as vertical list for accessibility */}
            <ul className="mt-4 space-y-2">
              {wishes.map((w, i) => (
                <li key={`w-${i}`} className="text-gray-700"><strong>{w.from}:</strong> {w.text}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* All Memories Gallery with Filters */}
        <section className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 animate-bounce">🖼️ All Memories Gallery</h2>

          <div className="flex flex-wrap gap-3 mb-4 animate-none">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-full font-medium shadow-sm ${activeFilter === f ? "bg-purple-600 text-white" : "bg-white text-gray-700 border"}`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {galleryItems
              .filter((g) => activeFilter === "All" ? true : g.type === activeFilter)
              .map((g, i) => (
                <div key={`g-${i}`} className="bg-white rounded-lg overflow-hidden shadow hover:scale-105 transition-transform">
                  <img
                    src={g.img}
                    alt={g.caption}
                    className="w-full h-48 object-cover cursor-pointer"
                    onClick={() => openModal(g)}
                  />
                  <div className="p-3">
                    <p className="text-sm font-medium">{g.caption}</p>
                    <p className="text-xs text-gray-500 mt-1">{g.type}</p>
                  </div>
                </div>
              ))}
          </div>
        </section>

        {/* Modal Image Preview */}
        {modalOpen && modalImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={closeModal}
          >
            <div className="bg-white rounded-lg overflow-hidden shadow-lg max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
              <img src={modalImage.img} alt={modalImage.caption} className="w-full h-96 object-cover" />
              <div className="p-4">
                <p className="font-semibold">{modalImage.caption}</p>
                <p className="text-xs text-gray-500 mt-1">{modalImage.type}</p>
                <div className="mt-3 text-right">
                  <button onClick={closeModal} className="px-4 py-2 bg-gray-200 rounded">Close</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Special Ending Message */}
        <section className="max-w-3xl mx-auto text-center bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-8 shadow">
          <h3 className="text-2xl font-bold mb-3">🌟 A Special Message</h3>
          <p className="text-gray-700 leading-relaxed">
            Dear Chinthalli, this website is not just about photos — it’s a collection of moments,
            laughter, and the love we hold for you. May you keep shining always. ❤
          </p>
        </section>
      </main>

      {/* Footer */}
     <footer className="py-8 text-center bg-gray-50 border-t border-gray-200">
  <p className="text-gray-700 font-medium">
    Crafted with ❤️ by <span className="text-pink-600 font-semibold">Chintha Chandu</span>
  </p>
  <p className="text-sm text-gray-500 mt-2">
    Software Developer • SAP ABAP Developer
  </p>
</footer>

    </div>
  );
}

export default App;
