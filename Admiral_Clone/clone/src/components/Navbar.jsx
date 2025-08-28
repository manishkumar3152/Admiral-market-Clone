import React, { useState } from "react";

function Navbar() {
    const [openMenu, setOpenMenu] = useState(null);

    return (
        <header className="fixed top-0 left-0 w-full z-50">
            {/* Top black strip */}
            <div className="  bg-black text-gray-400 text-center text-lg py-2">
                CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage.
            </div>

            {/* Navbar */}
            <nav className="flex items-center justify-between px-8 py-4 bg-white shadow">
                {/* Logo */}
                <div className="text-2xl font-bold text-blue-900 cursor-pointer">admirals</div>

                {/* Menu Links */}
                <ul className="hidden md:flex space-x-6 text-gray-800 font-medium">
                    {/* Open Account */}
                    <li
                        className="relative"
                        onMouseEnter={() => setOpenMenu("account")}
                        onMouseLeave={() => setOpenMenu(null)}
                    >
                        <a
                            href="/open-account"
                            className="text-black hover:text-blue-600 hover:underline underline-offset-4 font-medium"
                        >
                            Open account
                        </a>

                        {/* Open Account Dropdown */}
                        {openMenu === "account" && (
                            <div className="absolute left-0 top-full mt-2 w-[600px] bg-white shadow-lg rounded-lg p-6 grid grid-cols-[1fr_auto_1fr] gap-6 z-50">
                                {/* Left */}
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-400 mb-2">Accounts</h4>
                                    <ul className="space-y-2">
                                        <li><a href="/trading-account" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Trading account</a></li>
                                        <li><a href="/investment-account" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Investment Account</a></li>
                                        <li><a href="/islamic-account" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Islamic account</a></li>
                                        <li><a href="/demo-account" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Demo account</a></li>
                                        <li><a href="/account-types" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Account Types</a></li>
                                    </ul>
                                </div>

                                {/* Divider */}
                                <div className="w-px bg-gray-200"></div>

                                {/* Right */}
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-400 mb-2">Conditions</h4>
                                    <ul className="space-y-2">
                                        <li><a href="/documents-policies" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Documents & Policies</a></li>
                                        <li><a href="/regulation" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Regulation</a></li>
                                        <li><a href="/deposits-withdrawals" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Deposits & Withdrawals</a></li>
                                    </ul>

                                    <h4 className="text-sm font-semibold text-gray-400 mt-4 mb-2">Personal Finance</h4>
                                    <ul className="space-y-2">
                                        <li><a href="/cashback" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Cashback</a></li>
                                        <li><a href="/welcome-bonus" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Welcome Bonus</a></li>
                                        <li><a href="/wallet" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Admirals Wallet</a></li>
                                    </ul>
                                </div>
                            </div>
                        )}

                    </li>

                    {/* Platforms */}
                    <li
                        className="relative"
                        onMouseEnter={() => setOpenMenu("platforms")}
                        onMouseLeave={() => setOpenMenu(null)}
                    >
                        <a
                            href="/platforms"
                            className="text-black hover:text-blue-600 hover:underline underline-offset-4 font-medium"
                        >
                            Platforms
                        </a>

                        {/* Platforms Dropdown */}
                        {openMenu === "platforms" && (
                            <div className="absolute left-0 top-full mt-2 w-[700px] bg-white shadow-lg rounded-lg p-6 grid grid-cols-[1fr_auto_1fr] gap-6 z-50">
                                {/* Left */}
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-400 mb-2">Trading platforms & tools</h4>
                                    <ul className="space-y-2">
                                        <li><a href="/admirals-platform" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Admirals Platform</a></li>
                                        <li><a href="/metatrader-web" className="text-black hover:text-blue-600 hover:underline underline-offset-4">MetaTrader WebTrader</a></li>
                                    </ul>

                                    <h4 className="text-sm font-semibold text-gray-400 mt-4 mb-2">Mobile</h4>
                                    <ul className="space-y-2">
                                        <li><a href="/mobile-app" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Admirals Mobile App</a></li>
                                    </ul>

                                    <h4 className="text-sm font-semibold text-gray-400 mt-4 mb-2">Tools</h4>
                                    <ul className="space-y-2">
                                        <li><a href="/supreme-edition" className="text-black hover:text-blue-600 hover:underline underline-offset-4">MetaTrader Supreme Edition</a></li>
                                        <li><a href="/stereotrader" className="text-black hover:text-blue-600 hover:underline underline-offset-4">StereoTrader</a></li>
                                        <li><a href="/vps" className="text-black hover:text-blue-600 hover:underline underline-offset-4">VPS</a></li>
                                        <li><a href="/parallels-mac" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Parallels for MAC</a></li>
                                    </ul>
                                </div>

                                {/* Divider */}
                                <div className="w-px bg-gray-200"></div>

                                {/* Right */}
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-400 mb-2">Desktop</h4>
                                    <ul className="space-y-2">
                                        <li><a href="/mt4" className="text-black hover:text-blue-600 hover:underline underline-offset-4">MetaTrader 4</a></li>
                                        <li><a href="/mt5" className="text-black hover:text-blue-600 hover:underline underline-offset-4">MetaTrader 5</a></li>
                                        <li><a href="/asset-management" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Asset Management</a></li>
                                    </ul>
                                </div>
                            </div>
                        )}

                    </li>

                    {/* Products */}
                    <li
                        className="relative"
                        onMouseEnter={() => setOpenMenu("products")}
                        onMouseLeave={() => setOpenMenu(null)}
                    >
                        <a
                            href="/products"
                            className="text-black hover:text-blue-600 hover:underline underline-offset-4 font-medium"
                        >
                            Products
                        </a>

                        {/* Products Dropdown */}
                        {openMenu === "products" && (
                            <div className="absolute left-0 top-full mt-2 w-[700px] bg-white shadow-lg rounded-lg p-6 grid grid-cols-[1fr_auto_1fr] gap-6 z-50">

                                {/* Left Section */}
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-400 mb-2">Popular Markets</h4>
                                    <ul className="space-y-2">
                                        <li><a href="/forex" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Forex</a></li>
                                        <li><a href="/indices" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Indices</a></li>
                                        <li><a href="/commodities" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Commodities</a></li>
                                    </ul>

                                    <h4 className="text-sm font-semibold text-gray-400 mt-4 mb-2">Digital Assets</h4>
                                    <ul className="space-y-2">
                                        <li><a href="/crypto" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Cryptocurrencies</a></li>
                                    </ul>
                                </div>

                                {/* Divider */}
                                <div className="w-px bg-gray-200"></div>

                                {/* Right Section */}
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-400 mb-2">Other Instruments</h4>
                                    <ul className="space-y-2">
                                        <li><a href="/stocks" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Stocks</a></li>
                                        <li><a href="/etfs" className="text-black hover:text-blue-600 hover:underline underline-offset-4">ETFs</a></li>
                                        <li><a href="/bonds" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Bonds</a></li>
                                    </ul>
                                </div>
                            </div>
                        )}
                    </li>

                    {/* Education */}
                    <li className="relative" onMouseEnter={() => setOpenMenu("education")} onMouseLeave={() => setOpenMenu(null)}>
                        <a href="/education" className="text-black hover:text-blue-600 hover:underline underline-offset-4 font-medium">Education</a>
                        {openMenu === "education" && (
                            <div className="absolute left-0 top-full mt-2 w-64 bg-white shadow-lg rounded-lg p-4 z-50">
                                <ul className="space-y-3">
                                    <li><a href="/our-academy" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Our academy</a></li>
                                    <li><a href="/forex-cfd-webinars" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Forex & CFD Webinars</a></li>
                                    <li><a href="/articles-tutorials" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Articles & Tutorials</a></li>
                                    <li><a href="/trading-videos" className="flex items-center gap-2 text-black hover:text-blue-600 hover:underline underline-offset-4">Trading Videos<svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M10 6h8m0 0v8m0-8L6 18" /></svg></a></li>
                                    <li><a href="/faq" className="text-black hover:text-blue-600 hover:underline underline-offset-4">FAQ</a></li>
                                    <li><a href="/ebooks" className="text-black hover:text-blue-600 hover:underline underline-offset-4">E-books</a></li>
                                </ul>
                            </div>
                        )}
                    </li>
                    {/* Analytics */}
                    <li className="relative" onMouseEnter={() => setOpenMenu("analytics")} onMouseLeave={() => setOpenMenu(null)}>
                        <a href="/analytics" className="text-black hover:text-blue-600 hover:underline underline-offset-4 font-medium">Analytics</a>
                        {openMenu === "analytics" && (
                            <div className="absolute left-0 top-full mt-2 w-64 bg-white shadow-lg rounded-lg p-4 z-50">
                                <ul className="space-y-3">
                                    <li><a href="/analytics-tools" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Analytics & Tools</a></li>
                                    <li><a href="/macroscope" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Macroscope</a></li>
                                    <li><a href="/trading-news" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Trading News</a></li>
                                    <li><a href="/research-terminal" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Research Terminal</a></li>
                                    <li><a href="/forex-calendar" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Forex Calendar</a></li>
                                </ul>
                            </div>
                        )}
                    </li>
                    {/* About us */}
                    <li className="relative" onMouseEnter={() => setOpenMenu("about")} onMouseLeave={() => setOpenMenu(null)}>
                        <a href="/about" className="text-black hover:text-blue-600 hover:underline underline-offset-4 font-medium">About us</a>
                        {openMenu === "about" && (
                            <div className="absolute left-0 top-full mt-2 w-64 bg-white shadow-lg rounded-lg p-4 z-50">
                                <ul className="space-y-3">
                                    <li><a href="/who-we-are" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Who we are</a></li>
                                    <li><a href="/leadership" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Leadership & Experts</a></li>
                                    <li><a href="/financial-security" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Financial Security</a></li>
                                    <li><a href="/secure-account" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Secure your trading account</a></li>
                                    <li><a href="/careers" className="text-black hover:text-blue-600 hover:underline underline-offset-4 flex items-center">Careers <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 3h7v7m0-7L10 14" /></svg></a></li>
                                </ul>
                            </div>
                        )}
                    </li>
                    {/* Contact us */}
                    <li><a href="/contact" className="text-black hover:text-blue-600 hover:underline underline-offset-4">Contact us</a></li>
                </ul>

                {/* Right Side */}
                <div className="flex items-center space-x-4">
                    {/* Browser Icon with cursor */}
                    <span className="text-xl cursor-pointer">🌐</span>

                    {/* Divider Line */}
                    <div className="w-px h-6 bg-gray-300"></div>

                    {/* Login with hover light blue */}
                    <a href="/login" className="text-black font-medium px-3 py-1 rounded-md cursor-pointer hover:bg-blue-100"> Login</a>

                    {/* Register Button */}
                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">Register</button>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
