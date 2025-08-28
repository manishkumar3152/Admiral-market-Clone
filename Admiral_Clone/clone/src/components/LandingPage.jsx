
import { useState } from "react";
import { Youtube, Linkedin, Instagram, Send, Twitter, ChevronDown } from "lucide-react";
import { ArrowUp, HelpCircle } from "lucide-react";

// ---------------------- Section One ----------------------
function SectionOne() {
    return (
        <div
            className="relative min-h-screen flex items-center mt-28 justify-end bg-cover bg-center px-8 md:px-16"
            style={{
                backgroundImage: "url('/wave-bg.jpg')", // place your image in public folder
            }}
        >
            {/* Optional overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-white/30 to-transparent"></div>

            {/* Right side text content with margin from right */}
            <div className="relative z-10 max-w-xl w-full md:w-1/2 text-left mr-12 md:mr-4">
                <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">
                    Commission-Free <br /> Global Stock Markets
                </h1>

                <p className="mb-6 leading-relaxed text-lg md:text-lg text-black">
                    Invest in a diverse range of stocks and ETFs from the US, EU, and UK markets without
                    having to worry about commission fees. This means you can maximise your investment
                    potential while keeping your costs low, allowing you to build a robust portfolio
                    with ease.*
                </p>

                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg px-36 py-5 rounded-xl shadow-lg transition">
                    Start Investing
                </button>
            </div>
        </div>
    );
}

// ---------------------- Section Two ----------------------
function SectionTwo() {
    return (
        <div
            className="relative min-h-screen flex items-center justify-start bg-cover bg-center px-8 md:px-16"
            style={{
                backgroundImage: "url('/wave-bg2.jpg')", // Replace with your 2nd background image
            }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>

            {/* Content with extra left margin */}
            <div className="relative z-10 max-w-xl w-full md:w-1/2 text-left ml-12 md:ml-24">
                <p className="text-lg md:text-lg font-medium text-white mb-4">
                    Great news for traders!
                </p>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                    Trade CFD with 0 <br /> swap fees
                </h1>
                <p className="text-lg md:text-lg text-white mb-8 leading-relaxed">
                    Experience the freedom of trading without swaps on the most
                    sought-after currency pairs, precious metals, and index CFDs! Enjoy a
                    seamless trading experience that allows you to maximise your potential
                    without the burden of overnight fees.*
                </p>
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg px-32 py-6 rounded-xl shadow-lg transition">
                    Start Trading
                </button>
            </div>
        </div>
    );
}

// ---------------------- Section Three ----------------------
function SectionThree() {
    const items = [
        {
            title: "Forex",
            desc: "80 CFDs on currency pairs",
            icon: "💱", // Replace with proper icon if you have SVGs
        },
        {
            title: "Indices",
            desc: "12 Index CFDs, including cash CFDs and Index Futures",
            icon: "📈",
        },
        {
            title: "Commodities",
            desc: "5 CFDs on precious metals and energies",
            icon: "🌱",
        },
        {
            title: "ETFs",
            desc: "25 most prominent ETFs available via CFDs",
            icon: "📊",
        },
        {
            title: "Stocks",
            desc: "500+ CFDs on global blue-chip stocks",
            icon: "📜",
        },
        {
            title: "Cryptocurrencies",
            desc: "CFDs on Bitcoin, Dash, Ether, Litecoin and more",
            icon: "₿",
        },
    ];

    return (
        <div className="py-20 bg-white text-center px-6 md:px-16">
            <h2 className="text-4xl md:text-5xl mb-14">
                Trade 2500+ instruments
            </h2>

            {/* Grid for items */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {items.map((item, index) => (
                    <div
                        key={index}
                        className="flex items-start p-6 bg-white shadow-md rounded-xl cursor-pointer hover:shadow-lg transition"
                    >
                        {/* Icon (you can replace emojis with SVGs/images) */}
                        <div className="text-blue-500 text-4xl mr-4">{item.icon}</div>

                        {/* Text */}
                        <div className="text-left">
                            <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
                            <p className="text-gray-600">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ---------------------- Section Four ----------------------
function SectionFour() {
    const steps = [
        {
            number: "1",
            color: "text-blue-600 border-blue-600",
            title: "Register",
            desc: "Sign up with your name and email address to start trading",
        },
        {
            number: "2",
            color: "text-teal-600 border-teal-600",
            title: "Fund",
            desc: "Start trading from $25",
        },
        {
            number: "3",
            color: "text-green-600 border-green-600",
            title: "Trade",
            desc: "Log in and start trading more than 500 instruments!",
        },
    ];

    return (
        <div className="py-20 bg-white text-center px-6 md:px-16">
            {/* Heading */}
            <h2 className="text-5xl md:text-5xl  mb-16">How it works</h2>

            {/* Steps */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
                {steps.map((step, index) => (
                    <div key={index} className="flex flex-col items-center text-center">
                        {/* Circle Number */}
                        <div
                            className={`w-28 h-28 flex items-center justify-center rounded-full border-2 ${step.color} text-6xl font-bold mb-6`}
                        >
                            {step.number}
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-semibold mb-2">{step.title}</h3>

                        {/* Description */}
                        <p className="text-gray-600 mx-4 px-4 py-2 text-lg">{step.desc}</p>

                    </div>
                ))}
            </div>

            {/* Button */}
            <div className="mt-12">
                <button className="px-8 py-3 bg-green-500 hover:bg-green-700 text-white font-semibold rounded-md shadow-md transition">
                    SIGN UP FOR FREE
                </button>
            </div>
        </div>
    );
}


function SectionFive() {
    return (
        <section
            className="relative bg-cover bg-center min-h-[700px] flex items-center"
            style={{ backgroundImage: "url('/bg-3.jpg')" }} // Replace with your background image
        >
            <div className="max-w-7xl mx-auto px-6 w-full">

                {/* White Box Navigation */}
                <div className="bg-white rounded-md shadow-md flex items-center justify-between px-6 py-2 mb-20 w-full">

                    {/* Left Side - Trading */}
                    <span className="font-semibold text-gray-900 border-l-4 border-blue-500 pl-3 text-lg">
                        Trading
                    </span>

                    {/* Center Tabs */}
                    <div className="flex gap-10 mx-auto">
                        <button className="text-blue-600 font-medium border-b-2 border-blue-600 pb-1">
                            PC
                        </button>
                        <button className="text-gray-600 hover:text-blue-600 transition">
                            WEB TRADER
                        </button>
                    </div>
                </div>

                {/* Content Section */}
                <div className="flex flex-col md:flex-row items-center mb-40 justify-between">

                    {/* Left Content */}
                    <div className="text-left text-white max-w-xl space-y-6">
                        <h1 className="text-5xl ">
                            MetaTrader: The #1 tool for traders and investors worldwide
                        </h1>
                        <p className="text-gray-200 text-lg">
                            Trade in 500+ trading instruments including Forex pairs, CFDs on
                            indices, commodities, shares and ETFs. Available on Windows.
                        </p>

                        {/* Button */}
                        <div className="flex items-center gap-4">
                            <button className="flex items-center bg-green-500 hover:bg-green-600 text-white font-semibold px-12 py-5 rounded-lg shadow-lg transition text-xl">
                                GET METATRADER
                            </button>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="mt-10 md:mt-0">
                        <img
                            src="/devices.png" // replace with your devices image
                            alt="Devices"
                            className="max-w-lg lg:max-w-2xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

function SectionSix() {
    return (
        <section className="bg-white py-16 px-6 md:px-12">
            <div className="max-w-6xl m-auto grid md:grid-cols-2 gap-10 items-start">
                {/* Left Content */}
                <div>
                    <h2 className="text-5xl text-gray-900 mb-8">
                        Top trading conditions
                    </h2>
                    <p className="text-gray-600 mb-6">
                        Trade our best conditions yet, including some of the market`s most
                        competitive spreads!
                    </p>

                    <ul className="space-y-4 text-gray-700">
                        <li className="flex items-start gap-3">
                            <span className="text-blue-500 text-xl">✔</span>
                            <span>
                                Leverage up to: <br />
                                <p className="ml-5">• 1:1000</p>
                            </span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-blue-500 text-xl">✔</span>
                            <span>Forex typical spreads from 0 pips (EURUSD), micro lots and fractional shares</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-blue-500 text-xl">✔</span>
                            <span>Stocks CFDs — commission-free*</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-blue-500 text-xl">✔</span>
                            <span>Free real-time charts, market news and research</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-blue-500 text-xl">✔</span>
                            <span>500+ CFDs on currencies, energies, metals, indices, stocks & ETFs</span>
                        </li>
                    </ul>

                    <button className="mt-8 bg-green-500 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-600">
                        TRY FREE ON DEMO
                    </button>
                </div>

                {/* Right Pricing Card */}
                <div className="bg-gray-50 rounded-lg shadow-xl p-6">

                    {/* Table Heading */}
                    <div className="bg-white shadow p-4 grid grid-cols-3 text-gray-700 font-semibold">
                        <span>Symbol</span>
                        <span className="text-center">Bid</span>
                        <span className="text-center">Ask</span>
                    </div>

                    <div className="divide-y">
                        {/* Row 1 */}
                        <div className="bg-gray-50 p-4 grid grid-cols-3 items-center">
                            <span className="text-red-600 font-semibold">↓ GER40</span>
                            <span className="text-center">24068.59</span>
                            <span className="text-center">24068.59</span>
                        </div>
                        {/* Row 2 */}
                        <div className="bg-white shadow p-4 grid grid-cols-3 items-center">
                            <span className="text-red-600 font-semibold">↓ EURUSD</span>
                            <span className="text-center">1.15920</span>
                            <span className="text-center">1.15926</span>
                        </div>
                        {/* Row 3 */}
                        <div className="bg-gray-50 p-4 grid grid-cols-3 items-center">
                            <span className="text-red-600 font-semibold">↓ USDJPY</span>
                            <span className="text-center">45513.53</span>
                            <span className="text-center">45513.523</span>
                        </div>
                        {/* Row 4 */}
                        <div className="bg-white shadow p-4 grid grid-cols-3 items-center">
                            <span className="text-green-600 font-semibold">↑ GOLD</span>
                            <span className="text-center">45513.53</span>
                            <span className="text-center">45513.325</span>
                        </div>
                        {/* Row 5 */}
                        <div className="bg-gray-50 p-4 grid grid-cols-3 items-center">
                            <span className="text-red-600 font-semibold">↓ [USA30]</span>
                            <span className="text-center">45513.53</span>
                            <span className="text-center">45513.567</span>
                        </div>
                        {/* Row 6 */}
                        <div className="bg-white shadow p-4 grid grid-cols-3 items-center">
                            <span className="text-green-600 font-semibold">↑ BRENT</span>
                            <span className="text-center">66.97</span>
                            <span className="text-center">67.01</span>
                        </div>
                        {/* Row 7 */}
                        <div className="bg-gray-50 p-4 grid grid-cols-3 items-center">
                            <span className="text-red-600 font-semibold">↓ GBPUSD</span>
                            <span className="text-center">1.34504</span>
                            <span className="text-center">1.345045</span>
                        </div>
                    </div>

                    <p className="bg-white shadow p-4 text-sm text-gray-500 mt-4">
                        Prices above are indicative only <br /> Data from Zero.MT5
                    </p>
                </div>
            </div>
        </section>
    )
}


function SectionSeven() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6 text-center">

                {/* Heading */}
                <h2 className="text-6xl  mb-16">
                    Why choose Admirals?
                </h2>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">

                    {/* Card 1 */}
                    <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition">
                        <div className="flex justify-center mb-6">
                            <img src="icon1.png" alt="Support Icon" className="w-15 h-12" />
                        </div>
                        <h3 className="text-xl font-semibold mb-4">Support at Your Fingertips</h3>
                        <p className="text-gray-600">
                            Get personalized support with multilingual assistance via phone,
                            email, and live chat
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition">
                        <div className="flex justify-center mb-6">
                            <img src="/icon2.png" alt="Funds Secured Icon" className="w-15 h-12" />
                        </div>
                        <h3 className="text-xl font-semibold mb-4">Funds are secured</h3>
                        <p className="text-gray-600">
                            All client deposits are kept separate from our own operating funds.
                            Client money is held in designated client bank accounts, ensuring
                            it is protected and segregated from our own funds
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition">
                        <div className="flex justify-center mb-6">
                            <img src="/icon3.png" alt="Start from $25 Icon" className="w-15 h-12" />
                        </div>
                        <h3 className="text-xl font-semibold mb-4">Start from $25</h3>
                        <p className="text-gray-600 mb-4">
                            You can start trading from $25
                        </p>
                        <a
                            href="/signup"
                            className="text-green-600 font-semibold hover:underline inline-flex items-center gap-2"
                        >
                            START NOW →
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ---------------------- Section Eight ----------------------
function SectionEight() {
    return (
        <div
            className="relative min-h-[60vh] flex items-center justify-start bg-cover bg-center px-8 md:px-16"
            style={{
                backgroundImage: "url('/bg-4.jpg')", // Replace with your 2nd background image
            }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>

            {/* Content with extra left margin */}
            <div className="relative z-10 max-w-xl w-full md:w-1/2 text-left ml-12 md:ml-24">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                    Try demo trading
                </h1>
                <p className="text-lg md:text-lg text-white mb-8 leading-relaxed">
                    Not sure how to start? We`ve got you! Start practicing trading with virtual funds on the Admirals demo trading account.
                </p>
                <button className="mt-8 bg-green-500 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-600">
                    TRY FREE ON DEMO
                </button>
            </div>
        </div>
    );
}

// ---------------------- Section nine ----------------------
function SectionNine() {
    return (
        <div
            className="relative min-h-[70vh] flex items-center justify-end bg-cover bg-center px-8 md:px-16"
            style={{
                backgroundImage: "url('/bg-5.png')", // place your image in public folder
            }}
        >
            {/* Optional overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-white/30 to-transparent"></div>

            {/* Right side text content with margin from right */}
            <div className="relative z-10 max-w-xl w-full md:w-1/2 text-left mr-12 md:mr-4">
                <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">
                    Get in touch
                </h1>
                <p className="mb-6 leading-relaxed text-lg md:text-lg text-black">
                    More questions? Contact us today!
                </p>
                <button className="px-8 py-3 bg-green-500 hover:bg-green-700 text-white font-semibold rounded-md shadow-md transition">
                    SIGN UP FOR FREE
                </button>
            </div>
        </div>
    );
}


// ---------------------- Section Ten ----------------------
function SectionTen() {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState("Admirals SC Ltd");

    const companies = [
        "Admiral Markets UK Ltd",
        "Admirals Europe Ltd",
        "Admirals SC Ltd",
        "Admiral Markets AS Jordan Ltd",
        "Admiral Markets AS",
    ];

    return (
        <footer className="bg-white border-t border-gray-200 text-sm text-gray-600">
            <div className="max-w-6xl mx-auto px-6 py-8">
                {/* 🔹 Top Row (Separate Section) */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    {/* Social Icons */}
                    <div className="flex gap-4">
                        <a
                            href="https://youtube.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition"
                        >
                            <Youtube size={20} className="text-gray-800" />
                        </a>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition"
                        >
                            <Linkedin size={20} className="text-gray-800" />
                        </a>
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition"
                        >
                            <Instagram size={20} className="text-gray-800" />
                        </a>
                        <a
                            href="https://t.me"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition"
                        >
                            <Send size={20} className="text-gray-800" />
                        </a>
                        <a
                            href="https://twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition"
                        >
                            <Twitter size={20} className="text-gray-800" />
                        </a>
                    </div>

                    {/* 🔹 Info Box with Dropdown */}
                    <div className="relative inline-block text-left">
                        <button
                            onClick={() => setOpen(!open)}
                            className="flex items-center justify-between bg-gray-100 px-5 py-4 rounded-md text-gray-800 text-sm font-medium w-[380px] hover:bg-gray-200"
                        >
                            <span>
                                This website operates under{" "}
                                <span className="font-semibold">{selected}</span>
                            </span>
                            <ChevronDown
                                className={`ml-2 h-4 w-4 transition-transform ${open ? "rotate-180" : ""
                                    }`}
                            />
                        </button>

                        {/* Dropdown */}
                        {open && (
                            <div className="absolute right-0 mt-2 w-[280px] rounded-md shadow-lg bg-white border border-gray-200 z-50">
                                <ul className="py-1 text-sm text-gray-700">
                                    {companies.map((company) => (
                                        <li key={company}>
                                            <button
                                                onClick={() => {
                                                    setSelected(company);
                                                    setOpen(false);
                                                }}
                                                className={`block w-full text-left px-4 py-2 hover:bg-gray-100 ${selected === company ? "font-semibold text-blue-600" : ""
                                                    }`}
                                            >
                                                {company}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* 🔹 Bottom Section (Links) */}
            <div className="max-w-6xl mx-auto px-6 py-10 border-t border-gray-200">
                <div className="flex flex-col md:flex-row justify-between gap-x-20">

                    {/* LEFT SIDE */}
                    <div className="flex flex-col space-y-8">
                        {/* Platforms */}
                        <div>
                            <h3 className="font-bold text-gray-900 mb-2 cursor-pointer hover:text-black-600">Platforms</h3>
                            <div className="flex flex-wrap gap-x-3 gap-y-1">
                                <a href="/platforms/admirals" className="hover:text-blue-600 transition-colors duration-200">Admirals Platform</a>
                                <a href="/platforms/webtrader" className="hover:text-blue-600 transition-colors duration-200">MetaTrader WebTrader</a>
                                <a href="/platforms/mobile-app" className="hover:text-blue-600 transition-colors duration-200">Admirals Mobile App</a>
                                <a href="/platforms/supreme-edition" className="hover:text-blue-600 transition-colors duration-200">MetaTrader Supreme Edition</a>
                                <a href="/platforms/stereotrader" className="hover:text-blue-600 transition-colors duration-200">StereoTrader</a>
                                <a href="/platforms/vps" className="hover:text-blue-600 transition-colors duration-200">VPS</a>
                                <a href="/platforms/parallels-mac" className="hover:text-blue-600 transition-colors duration-200">Parallels for MAC</a>
                                <a href="/platforms/mt4" className="hover:text-blue-600 transition-colors duration-200">MetaTrader 4</a>
                                <a href="/platforms/mt5" className="hover:text-blue-600 transition-colors duration-200">MetaTrader 5</a>
                                <a href="/platforms/asset-management" className="hover:text-blue-600 transition-colors duration-200">Asset Management</a>
                            </div>
                        </div>

                        {/* Education */}
                        <div>
                            <h3 className="font-bold text-gray-900 cursor-pointer mb-2 hover:text-black-600">Education</h3>
                            <div className="flex flex-wrap gap-x-3 gap-y-1">
                                <a href="/education/webinars" className="hover:text-blue-600 transition-colors duration-200">Forex & CFD Webinars</a>
                                <a href="/education/articles" className="hover:text-blue-600 transition-colors duration-200">Articles & Tutorials</a>
                                <a href="/education/videos" className="hover:text-blue-600 transition-colors duration-200">Trading Videos</a>
                                <a href="/education/faq" className="hover:text-blue-600 transition-colors duration-200">FAQ</a>
                                <a href="/education/ebooks" className="hover:text-blue-600 transition-colors duration-200">E-books</a>
                            </div>
                        </div>

                        {/* About Us */}
                        <div>
                            <h3 className="font-bold text-gray-900 cursor-pointer mb-2 hover:text-black-600">About us</h3>
                            <div className="flex flex-wrap gap-x-3 gap-y-1">
                                <a href="/about/leadership" className="hover:text-blue-600 transition-colors duration-200">Leadership & Experts</a>
                                <a href="/about/security" className="hover:text-blue-600 transition-colors duration-200">Financial Security</a>
                                <a href="/about/account-security" className="hover:text-blue-600 transition-colors duration-200">Secure your trading account</a>
                                <a href="/about/careers" className="hover:text-blue-600 transition-colors duration-200">Careers</a>
                                <a href="/about/help" className="hover:text-blue-600 transition-colors duration-200">Help center</a>
                                <a href="/about/news" className="hover:text-blue-600 transition-colors duration-200">Company News</a>
                            </div>
                        </div>

                        {/* Partnership */}
                        <div>
                            <h3 className="font-bold text-gray-900 cursor-pointer mb-2 hover:text-black-600">Partnership</h3>

                        </div>
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="flex flex-col space-y-8">
                        {/* Products */}
                        <div>
                            <h3 className="font-bold text-gray-900 cursor-pointer mb-2 hover:text-black-600">Products</h3>
                            <div className="flex flex-wrap gap-x-3 gap-y-1 ">
                                <a href="/products/forex" className="hover:text-blue-600 transition-colors duration-200">Forex</a>
                                <a href="/products/commodities" className="hover:text-blue-600 transition-colors duration-200">Commodities</a>
                                <a href="/products/indices" className="hover:text-blue-600 transition-colors duration-200">Indices</a>
                                <a href="/products/stocks" className="hover:text-blue-600 transition-colors duration-200">Stocks</a>
                                <a href="/products/etfs" className="hover:text-blue-600 transition-colors duration-200">ETFs</a>
                                <a href="/products/crypto" className="hover:text-blue-600 transition-colors duration-200">Cryptocurrencies</a>
                                <a href="/products/margin" className="hover:text-blue-600 transition-colors duration-200">Margin Requirements</a>
                                <a href="/products/specs" className="hover:text-blue-600 transition-colors duration-200">Contract Specifications</a>
                                <a href="/products/fractional" className="hover:text-blue-600 transition-colors duration-200">Fractional Investing</a>
                            </div>
                        </div>

                        {/* Analytics */}
                        <div>
                            <h3 className="font-bold text-gray-900 cursor-pointer mb-2 hover:text-black-600">Analytics</h3>
                            <div className="flex flex-wrap gap-x-3 gap-y-1">
                                <a href="/analytics/macroscope" className="hover:text-blue-600 transition-colors duration-200">Macroscope</a>
                                <a href="/analytics/news" className="hover:text-blue-600 transition-colors duration-200">Trading News</a>
                                <a href="/analytics/research" className="hover:text-blue-600 transition-colors duration-200">Research Terminal</a>
                                <a href="/analytics/calendar" className="hover:text-blue-600 transition-colors duration-200">Forex Calendar</a>
                            </div>
                        </div>

                        {/* Contact Us */}
                        <div>
                            <h3 className="font-bold text-gray-900 cursor-pointer mb-2 hover:text-black-600">Contact Us</h3>
                        </div>
                    </div>
                </div>
            </div>
            {/* Horizontal line after button */}
            <hr className="my-6 border-gray-300" />
        </footer>
    );
}

// ---------------------- DisclaimerSection ----------------------
function DisclaimerSection() {
    return (
        <div className="relative bg-white text-gray-500 p-8 md:p-16 leading-relaxed">
            <div className="max-w-6xl mx-auto space-y-6">
                <p>
                    The content of this website is not aimed at individuals residing in Belgium, nor is it intended for dissemination to, or utilization by, any individual in any country or jurisdiction where such dissemination or usage would violate local laws or regulations.
                </p>

                <p>
                    Risk warning: The information on the website is not targeted to any country or jurisdiction where such distribution or use would be contrary to local law or regulation. Admirals SC Ltd (Registration Number 8426894-1 ) has the necessary license and approval to operate under the brand “Admirals”. “Admirals SC Ltd or Admirals" where for the purpose of this website reference to either shall constitute actions of Admirals SC Ltd. Admirals SC Ltd is licensed by the Financial Services Authority of Seychelles (FSA) as a Securities Dealer in Seychelles under license number SD073.
                </p>

                <p>
                    The information contained in this website is general information only and does not take into account your objectives, financial situation or needs. The content of this website must not be construed as personal advice. Before deciding to invest in any products or services offered by Admirals we recommend you seek independent advice and ensure you fully understand the risks involved before trading and carefully consider your objectives, financial situation, needs, and level of experience. Before you decide whether or not to pursue any products or services referred to in this website it`s important for you to read and consider the relevant Terms of Business.
                </p>

                <p>
                    Admirals is not liable for any loss or damage, including without limitation, any loss of profit, which may arise directly or indirectly from the use of or reliance such information.
                </p>

                <p>
                    Trading foreign exchange carries a high level of risk, and may not be suitable for all investors. The high degree of leverage available can magnify profits and as well as losses. You can lose more than your initial deposit. Before trading, please carefully consider the risks and inherent costs and seek independent advice as required. There are also risks associated with online trading including, but not limited to, hardware and/or software failures, and disruptions to communication systems and internet connectivity. Admirals utilises numerous backup systems and procedures to minimise such risks and reduce the duration and severity of any disruptions and failures. Admirals is not liable for any loss or damage, including without limitation, any loss of profit, which may arise directly or indirectly as a result of failures, disruptions or delays.
                </p>

                <p>
                    Address: Suite 202, Second Floor, Waterside Property, Eden Island, Mahé, Seychelles with a right to operate under the name Admirals as Franchisee.
                </p>

                <p>
                    All payments related to the Paysafe Group are facilitated by Pemax Services Ltd, number HE 320715, registered at Dramas 2 Floor, Nicosia, Cyprus acting as a payment agent of Admirals SC Ltd.
                </p>

                <p>
                    Card transactions are processed by our business partner, Pemax Services Ltd (Registration No. HE 320715), whose registered and business office address is situated at Archiepiskopou Makariou III, 88, Floor 1, 1077, Nicosia, Cyprus.
                </p>
            </div>

            {/* Horizontal line before button */}
            <hr className="my-6 border-gray-300" />

            {/* Privacy Button as plain text */}
            <div>
                <p className="text-black hover:text-blue-600 font-bold cursor-pointer text-right mr-6 m-0 p-0">
                    Privacy Policy
                </p>
            </div>
            {/* Horizontal line after button */}
            <hr className="my-6 border-gray-300" />
        </div>
    );
}

// ---------------------- Footer section ----------------------
function Footer() {
    return (
        <footer className="fixed bottom-4 left-0 w-full flex items-center justify-between px-4">
            {/* Left side: Arrow button */}
            <button className="w-12 h-12 flex items-center justify-center rounded-full shadow-md bg-white hover:bg-gray-100 transition">
                <ArrowUp className="text-blue-500" size={20} />
            </button>

            {/* Right side: Live Chat button */}
            <button className="flex items-center gap-2 bg-[#0084ff] text-white text-sm font-semibold px-4 py-2 rounded-l-full rounded-r-2xl shadow-md hover:bg-[#0070e6] transition">
                <HelpCircle size={16} className="text-white" />
                Live chat
            </button>
        </footer>
    );
}
// ---------------------- Main Landing Page ----------------------
function LandingPage() {
    return (
        <div className="w-full">
            <SectionOne />  
            <SectionTwo />   
            <SectionThree /> 
            <SectionFour />   
            <SectionFive />
            <SectionSix />
            <SectionSeven />
            <SectionEight />
            <SectionNine />
            <SectionTen />
            <DisclaimerSection />
            <Footer />
        </div>
    );
}

export default LandingPage;

