import React from 'react';
import Bg from "../../assets/bg-shadow.png"
import bgmain from "../../assets/banner-main.png"

const Banner = () => {
 
    return (
        <div style={{
                backgroundImage: `url(${Bg})`,
                backgroundSize: '100% 100%',
            }} className="p-3 w-full min-h-[50vh]  rounded-2xl flex flex-col justify-center  items-center container mx-auto ">
                <img className='' src={bgmain} alt="" />
                <h2 className='font-bold text-2xl mt-2'
                 >Assemble Your Ultimate Dream 11 Cricket Team</h2>
                 <h3>Beyond Boundaries Beyond Limits</h3>
                 <br />
                 <button className="btn bg-[#E7FE29]
                  mb-2">Claim Free Credit</button>
           
        </div>
    );
};


export default Banner;