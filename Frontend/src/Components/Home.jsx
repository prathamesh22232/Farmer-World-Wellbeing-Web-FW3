// Home.jsx

import React, { useContext } from "react";
import { Link } from "react-router-dom"; // IMPORTANT: Use Link for internal navigation
import "../App.css"; // Assumes this or index.css includes custom CSS for 3D/animations
import logo from "../assets/Images/logo.png";
import { AuthContext } from '../context/AuthContext'; // Import context for auth status

// ---------------- Service Data ----------------
const SERVICE_CARDS_DATA = [
    {
        title: "Soil Testing",
        link: "/soil-testing",
        imgUrl: "https://thumbs.dreamstime.com/b/farmer-s-hands-testing-soil-quality-test-tube-agriculture-soil-analysis-farming-grow-farmer-s-hands-testing-soil-quality-331251482.jpg",
    },
    {
        title: "Government Assistance",
        link: "/gov-assistance",
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbu38TYyyMyjZz_r4mL_WUSf1BfgvwjEuWFQ&s",
    },
    {
        title: "Market Committee",
        link: "/market-commitee",
        imgUrl: "https://img.freepik.com/premium-photo/fresh-fruits-vegetables-sale-market-stall-generated-by-ai_762026-121215.jpg",
    },
    {
        title: "Deal Committee",
        link: "/deal-commitee",
        imgUrl: "https://geopard.tech/wp-content/uploads/2022/05/48-min.jpg",
    },
    {
        title: "Tech Support",
        link: "/tech-support",
        imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPYQXKC0zMu-yjp4j9rqiafhEzfPsYHtq_oQ&s",
    },
];

// ---------------- Header Component ----------------
function Header() {
   // const { isAuthenticated, logout } = useContext(AuthContext);

    const navItems = ["Home", "About", "Contact"];
    
    
    return (
        <header
            className="sticky top-0 z-50 bg-gradient-to-r from-green-900 via-green-800 to-emerald-700 
                       backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.3)] border-b border-green-600"
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6 md:px-10">
                {/* --- Logo & Brand Name --- */}
                <Link to="/" className="flex items-center gap-3">
                    <img
                        src={logo}
                        alt="FW3 Logo"
                        className="h-[70px] w-[70px] rounded-full border-2 border-yellow-400 
                                   hover:shadow-[0_0_20px_rgba(255,255,100,0.6)] transition-transform 
                                   duration-500 hover:scale-110 cursor-pointer"
                    />
                    <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight font-inter text-white">
                        <span className="text-yellow-300 drop-shadow-[0_0_6px_rgba(255,255,100,0.7)]">
                            Farmer World
                        </span>{" "}
                        <span className="text-green-200">Wellbeing Web</span>{" "}
                        <span className="text-yellow-400">FW3</span>
                    </h1>
                </Link>

                {/* --- Navigation Menu --- */}
                <nav className="hidden md:flex items-center gap-8 text-lg font-semibold text-green-50">
                    {navItems.map((item) => (
                        <Link
                            key={item}
                            to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                            className="relative group transition-all duration-300 hover:text-yellow-300"
                        >
                            {item}
                            <span
                                className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-400 rounded-full 
                                           transition-all duration-300 group-hover:w-full"
                            ></span>
                        </Link>
                    ))}
                  
                </nav>

                {/* --- Mobile Menu Icon --- */}
                <div className="md:hidden text-yellow-400 cursor-pointer hover:scale-110 transition-transform duration-300">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-8 w-8"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </div>
            </div>
        </header>
    );
}

// ---------------- ServiceCard Component ----------------
function ServiceCard({ title, link, imgUrl }) {
    // The class names here are dependent on custom CSS below for the flip effect.
    return (
        <div className="group perspective w-80 h-72 mx-auto animate-fadeInUp">
            <div
                className="relative h-full w-full transition-transform duration-[900ms] transform-style-preserve-3d group-hover:rotate-x-180"
            >
                {/* Front Side */}
                <div
                    className="absolute inset-0 flex flex-col items-center justify-center 
                               bg-gradient-to-br from-green-900 via-emerald-800 to-lime-700 
                               text-white rounded-3xl shadow-[0_8px_25px_rgba(0,0,0,0.3)] 
                               border border-green-600 hover:border-yellow-400 
                               hover:shadow-[0_0_40px_rgba(255,255,100,0.2)] 
                               backface-hidden p-6 transition-all duration-500"
                >
                    <h3 className="text-3xl font-extrabold tracking-wide drop-shadow-md">
                        {title}
                    </h3>
                    <div className="mt-3 w-10 h-1 bg-yellow-400 rounded-full"></div>
                </div>

                {/* Back Side */}
                <div
                    className="absolute inset-0 flex flex-col items-center justify-center 
                               bg-gradient-to-b from-white via-green-50 to-green-100 
                               rounded-3xl shadow-[0_8px_25px_rgba(0,0,0,0.2)] 
                               rotate-x-180 backface-hidden p-5 border border-green-300"
                >
                    <img
                        src={imgUrl}
                        alt={title}
                        className="h-32 w-56 rounded-xl object-cover mb-3 shadow-lg transition-transform duration-500 group-hover:scale-105"
                    />
                    <Link // Use Link for navigation
                        to={link} 
                        className="mt-3 rounded-full bg-green-600 px-7 py-2.5 text-white font-semibold 
                                   transition-all duration-300 shadow-md hover:bg-green-700 
                                   hover:shadow-[0_0_20px_rgba(72,187,120,0.5)] hover:scale-110 active:scale-95"
                    >
                        CLICK HERE !
                    </Link>
                </div>
            </div>
        </div>
    );
}

// ---------------- Footer Component ----------------
function Footer() {
    return (
        <footer className="mt-16 bg-green-800 p-6 text-center text-white shadow-inner font-inter">
            <p className="text-sm font-medium">
                &copy; {new Date().getFullYear()} Farmer World Wellbeing Web (FW3). All rights reserved.
            </p>
        </footer>
    );
}

// ---------------- Main Home Component ----------------
function Home() {
    return (
        <div className="flex min-h-screen flex-col font-inter bg-logo-blur">
            <Header />

            {/* --- Hero Section --- */}
            <section className="bg-green-100 py-16 text-center">
                <h2 className="mb-5 text-4xl font-extrabold text-green-800 tracking-tight">
                    Empowering Farmers, Enriching Lives 👨‍🌾
                </h2>
                <p className="mx-auto max-w-3xl text-xl text-gray-700">
                    Welcome to FW3, your digital companion for comprehensive farming solutions — providing insights
                    from soil analysis to government assistance and efficient market access.
                </p>
            </section>

            {/* --- Services Cards Section --- */}
            <main className="container mx-auto flex-1 px-5 py-12">
                <h2 className="mb-10 text-center text-3xl font-bold text-green-900 animate-slideInDown">
                    Our Core Services
                </h2>
                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
                    {SERVICE_CARDS_DATA.map((card, index) => (
                        <ServiceCard key={index} {...card} />
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Home;