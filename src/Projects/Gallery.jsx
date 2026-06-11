import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Notes.css"
function App() {
  const [UserData, setUserData] = useState([]);
  const [Index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${Index}&limit=10`
    );

    setUserData(response.data);
  };

  useEffect(function () {
    getData();
  }, [Index]);

  let printUserData = (
    <h3
      className="
      text-3xl
      font-bold
      tracking-wide
      text-slate-500
      text-center
      mt-20
      w-full
      "
    >
      Loading...
    </h3>
  );

  if (UserData.length > 0) {
    printUserData = UserData.map(function (elem, idx) {
      return (
        <div
          key={idx}
          className="
          group
          w-80
          overflow-hidden
          rounded-4xl
          bg-white/70
          backdrop-blur-2xl
          border
          border-white/50
          shadow-[0_20px_50px_rgba(0,0,0,0.08)]
          hover:shadow-[0_30px_60px_rgba(0,0,0,0.15)]
          hover:-translate-y-3
          transition-all
          duration-500
          "
        >
          <a href={elem.url} target="_blank" rel="noreferrer">
            <div className="overflow-hidden">
              <img
                className="
                h-60
                w-full
                object-cover
                group-hover:scale-110
                transition-all
                duration-700
                "
                src={elem.download_url}
                alt=""
              />
            </div>

            <div
              className="
              p-6
              bg-linear-to-t
              from-white
              to-white/70
              "
            >
              <h2
                className="
                font-bold
                text-xl
                text-center
                text-slate-800
                tracking-wide
                "
              >
                {elem.author}
              </h2>
            </div>
          </a>
        </div>
      );
    });
  }

  return (
    <div
      className="
      min-h-screen
      bg-linear-to-br
      from-[#f5f1ea]
      via-[#ece7df]
      to-[#e3ddd4]
      text-slate-800
      p-10
      "
    >
      {/* Header */}

      <div className="mb-14 text-center">
        <h1
          className="
          text-6xl
          font-black
          tracking-tight
          text-slate-800
          "
        >
          Photo Gallery
        </h1>

        <p
          className="
          text-slate-500
          mt-3
          text-lg
          "
        >
          Explore beautiful images from Picsum
        </p>
      </div>

      {/* Gallery */}

      <div
        className="
        flex
        flex-wrap
        justify-center
        gap-10
        max-w-7xl
        mx-auto
        "
      >
        {printUserData}
      </div>

      {/* Pagination */}

      <div
        className="
        flex
        items-center
        justify-center
        gap-6
        mt-16
        "
      >
        <button
          className="
          px-7
          py-3
          rounded-2xl
          bg-white/80
          backdrop-blur-xl
          border
          border-slate-200
          text-slate-700
          font-semibold
          shadow-lg
          hover:-translate-y-1
          hover:bg-white
          transition-all
          duration-300
          "
          onClick={() => {
            if (Index > 1) {
              setIndex(Index - 1);
              setUserData([]);
            }
          }}
        >
          ← Prev
        </button>

        <h3
          className="
          text-xl
          font-bold
          px-6
          py-3
          rounded-2xl
          bg-white/70
          backdrop-blur-xl
          shadow-md
          text-slate-700
          "
        >
          Page {Index}
        </h3>

        <button
          className="
          px-7
          py-3
          rounded-2xl
          bg-linear-to-r
          from-[#bfa58a]
          to-[#d8c2a8]
          text-white
          font-semibold
          shadow-xl
          hover:scale-105
          hover:shadow-2xl
          transition-all
          duration-300
          "
          onClick={() => {
            setIndex(Index + 1);
            setUserData([]);
          }}
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export default App;