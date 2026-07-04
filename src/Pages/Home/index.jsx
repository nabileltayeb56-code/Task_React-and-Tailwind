import React from "react";
import Navbar from "../../components/Navbar";
import heroImg from "../../assets/landing.jpeg";
import cardImg1 from "../../assets/2858f3748a025304669419b5dbd89dd3.jpeg";
import cardImg2 from "../../assets/9eaf6a4d06c28cd9596d0b792f4780b5.jpeg";
import cardImg3 from "../../assets/2fc963db2b8f554519a2b21cc60d75a3.jpeg";
import cardImg4 from "../../assets/ef2a13068362a84ceee3efa5eaab583b.jpeg";
import cardImg5 from "../../assets/298d0a5cd8893ec3a947289a7347c9f0.jpeg";
import cardImg6 from "../../assets/6e8c81f6a006352a225d163d742b148c.jpeg";

const Home = () => {
  return (
    <div className="Home-Page min-h-screen">
      <section
        className="w-full h-screen bg-cover bg-center relative text-white"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="container flex flex-col relative h-full w-full mx-auto px-4 sm:max-w-xl md:max-w-2xl lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl">
          <div className="w-full">
            <Navbar />
          </div>
          <div className="h-full flex flex-col justify-center ">
            <h1 className=" text-8xl">Travel</h1>
            <p className="mt-8 mr-185.5 text-[20px] ">
              Here are my favorite travel and adventure quotes, paired with
              images from my journeys around the world.
            </p>
            <a className="btn block mt-10 w-fit mb-16 pt-3.5 pr-8 pb-3.75 pl-8 rounded-[10px] cursor-pointer hover:text-[#e6e6e6]">
              read more
            </a>
          </div>
        </div>
      </section>
      <section className="bg-[#e9f2fa] pb-20">
        <div className="container relative h-full w-full mx-auto px-4  lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl">
          <div className="text-center">
            <h2 className="pt-15 mb-6 text-4xl text-[#478ac9]">
              Start Your Journey
            </h2>
            <p className="text-lg mb-25 text-[#4c7397]">
              The most searched countries in March
            </p>
          </div>
          <div className="content grid grid-cols-3 gap-7">
            <div className="card">
              <div>
                <img
                  className="h-74.5 w-full object-cover"
                  src={cardImg1}
                  alt="not found"
                />
              </div>
              <div className="flex items-center bg-white p-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="2em"
                  height="2em"
                  viewBox="0 0 24 24"
                  className="text-mist-400"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path
                    fill="currentColor"
                    d="M12 11.5A2.5 2.5 0 0 1 9.5 9A2.5 2.5 0 0 1 12 6.5A2.5 2.5 0 0 1 14.5 9a2.5 2.5 0 0 1-2.5 2.5M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7"
                  />
                </svg>
                <span className="italic ml-2 text-[20px]">
                  Santorini, Greece
                </span>
              </div>
            </div>
            <div className="card">
              <div>
                <img
                  className="h-74.5 w-full object-cover"
                  src={cardImg2}
                  alt="not found"
                />
              </div>
              <div className="flex items-center bg-white p-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="2em"
                  height="2em"
                  viewBox="0 0 24 24"
                  className="text-mist-400"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path
                    fill="currentColor"
                    d="M12 11.5A2.5 2.5 0 0 1 9.5 9A2.5 2.5 0 0 1 12 6.5A2.5 2.5 0 0 1 14.5 9a2.5 2.5 0 0 1-2.5 2.5M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7"
                  />
                </svg>
                <span className="italic ml-2 text-[20px]">Vernazza, Italy</span>
              </div>
            </div>
            <div className="card">
              <div>
                <img
                  className="h-74.5 w-full object-cover"
                  src={cardImg3}
                  alt="not found"
                />
              </div>
              <div className="flex items-center bg-white p-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="2em"
                  height="2em"
                  viewBox="0 0 24 24"
                  className="text-mist-400"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path
                    fill="currentColor"
                    d="M12 11.5A2.5 2.5 0 0 1 9.5 9A2.5 2.5 0 0 1 12 6.5A2.5 2.5 0 0 1 14.5 9a2.5 2.5 0 0 1-2.5 2.5M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7"
                  />
                </svg>
                <span className="italic ml-2 text-[20px]">San Francisco</span>
              </div>
            </div>
            <div className="card">
              <div>
                <img
                  className="h-74.5 w-full object-cover"
                  src={cardImg4}
                  alt="not found"
                />
              </div>
              <div className="flex items-center bg-white p-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="2em"
                  height="2em"
                  viewBox="0 0 24 24"
                  className="text-mist-400"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path
                    fill="currentColor"
                    d="M12 11.5A2.5 2.5 0 0 1 9.5 9A2.5 2.5 0 0 1 12 6.5A2.5 2.5 0 0 1 14.5 9a2.5 2.5 0 0 1-2.5 2.5M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7"
                  />
                </svg>
                <span className="italic ml-2 text-[20px]">Navagio, Greece</span>
              </div>
            </div>
            <div className="card">
              <div>
                <img
                  className="h-74.5 w-full object-cover"
                  src={cardImg5}
                  alt="not found"
                />
              </div>
              <div className="flex items-center bg-white p-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="2em"
                  height="2em"
                  viewBox="0 0 24 24"
                  className="text-mist-400"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path
                    fill="currentColor"
                    d="M12 11.5A2.5 2.5 0 0 1 9.5 9A2.5 2.5 0 0 1 12 6.5A2.5 2.5 0 0 1 14.5 9a2.5 2.5 0 0 1-2.5 2.5M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7"
                  />
                </svg>
                <span className="italic ml-2 text-[20px]">
                  Ao Nang, Thailand
                </span>
              </div>
            </div>
            <div className="card">
              <div>
                <img
                  className="h-74.5 w-full object-cover"
                  src={cardImg6}
                  alt="not found"
                />
              </div>
              <div className="flex items-center bg-white p-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="2em"
                  height="2em"
                  viewBox="0 0 24 24"
                  className="text-mist-400"
                >
                  <path d="M0 0h24v24H0z" fill="none" />
                  <path
                    fill="currentColor"
                    d="M12 11.5A2.5 2.5 0 0 1 9.5 9A2.5 2.5 0 0 1 12 6.5A2.5 2.5 0 0 1 14.5 9a2.5 2.5 0 0 1-2.5 2.5M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7"
                  />
                </svg>
                <span className="italic ml-2 text-[20px]">
                  Phi Phi Islands, Thailand
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
