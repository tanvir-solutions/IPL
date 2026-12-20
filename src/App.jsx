import { Suspense, useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import Navbar from "./componants/Navbar/Navbar";
import Banner from "./componants/Banner/Banner";
import Players from "./componants/players/Players";
import Card from "./componants/ui/card";
const fetchPlayer = async () => {
  const res = await fetch("Data.json");
  return res.json();
};

function App() {
  const playerPromise = fetchPlayer();

  return (
    <>
      <section className="">
        <Navbar />
        <Banner />
        <Suspense
          fallback={
            <div className=" mt-5 flex justify-center items-center">
              <span className="loading loading-ring loading-xl"></span>
            </div>
          }
        >
          <Players playerPromise={playerPromise} />
        </Suspense>
        
      </section>
    </>
  );
}

export default App;
