import { Suspense, useState } from "react";
import "./App.css";
import Navbar from "./componants/Navbar/Navbar";
import Banner from "./componants/Banner/Banner";
import Players from "./componants/players/Players";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const fetchPlayer = async () => {
  const res = await fetch("Data.json");
  return res.json();
};

function App() {
  const playerPromise = fetchPlayer();
  const [coin, setCoin]=useState(50000)

  return (
    <>
      <section className="">
        <Navbar coin={coin} />
        <Banner />
        <Suspense
          fallback={
            <div className=" mt-5 flex justify-center items-center">
              <span className="loading loading-ring loading-xl"></span>
            </div>
          }
        >
          <Players playerPromise={playerPromise} setCoin={setCoin} coin={coin}/>
        </Suspense>
        {/**react toastify */}
        <ToastContainer position="top-right" autoClose={2000} />
      </section>
    </>
  );
}

export default App;
