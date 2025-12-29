"use client";

import "./tailwind.css";

export default function TailwindPage() {
  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 shadow-md">
        <div className="flex-shrink-0">
          <div className="relative inline-block text-left group">
            <button
              type="button"
              tabIndex={0}
              className="inline-flex items-center justify-center rounded-full p-2 text-gray-300 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h7"
                />
              </svg>
            </button>
            <ul
              tabIndex={-1}
              className="absolute left-0 mt-2 w-52 origin-top-left rounded-xl bg-gray-800 p-2 shadow-lg ring-1 ring-black ring-opacity-5 z-10 opacity-0 invisible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150"
            >
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 rounded-lg"
                >
                  Homepage
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 rounded-lg"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 rounded-lg"
                >
                  About
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex-1 text-center">
          <a className="inline-flex items-center px-3 py-2 text-xl font-medium text-gray-100 hover:bg-gray-700 rounded-lg">
            Tailwind Demo
          </a>
        </div>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center justify-center rounded-full p-2 text-gray-300 hover:bg-gray-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
          <button className="inline-flex items-center justify-center rounded-full p-2 text-gray-300 hover:bg-gray-700 relative">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-blue-500 ring-2 ring-gray-800"></span>
          </button>
          <div className="relative group">
            <button
              type="button"
              tabIndex={0}
              className="inline-flex items-center justify-center rounded-full p-1 text-gray-300 hover:bg-gray-700"
            >
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <img
                  alt="User avatar"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                  className="w-full h-full object-cover"
                />
              </div>
            </button>
            <ul
              tabIndex={-1}
              className="absolute right-0 mt-2 w-52 origin-top-right rounded-xl bg-gray-800 p-2 shadow-lg ring-1 ring-black ring-opacity-5 z-10 opacity-0 invisible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-150"
            >
              <li>
                <a
                  href="#"
                  className="flex items-center justify-between px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 rounded-lg"
                >
                  Profile
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-600 text-blue-100">
                    New
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 rounded-lg"
                >
                  Settings
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 rounded-lg"
                >
                  Logout
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="flex items-center justify-center py-12 bg-gray-900">
        <div className="text-center max-w-md px-4">
          <h1 className="text-5xl font-bold text-white mb-4">
            Performance Test
          </h1>
          <p className="text-gray-300 py-6">
            This page demonstrates pure Tailwind CSS utility classes. Compare
            loading performance with the daisyUI version.
          </p>
          <button className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900">
            Get Started
          </button>
        </div>
      </div>

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <nav className="text-sm">
          <ol className="flex items-center space-x-2 text-gray-400">
            <li>
              <a href="#" className="hover:text-white">
                Home
              </a>
            </li>
            <li className="flex items-center">
              <span className="mx-2">/</span>
              <a href="#" className="hover:text-white">
                Documents
              </a>
            </li>
            <li className="flex items-center">
              <span className="mx-2">/</span>
              <span className="text-gray-200">Performance Test</span>
            </li>
          </ol>
        </nav>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 flex flex-col">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400 text-sm">Total Likes</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="h-8 w-8 stroke-blue-500"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                ></path>
              </svg>
            </div>
            <div className="text-3xl font-bold text-blue-500">25.6K</div>
            <div className="text-gray-500 text-sm mt-1">
              21% more than last month
            </div>
          </div>
          <div className="p-6 flex flex-col border-l border-gray-700">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400 text-sm">Page Views</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="h-8 w-8 stroke-purple-500"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                ></path>
              </svg>
            </div>
            <div className="text-3xl font-bold text-purple-500">2.6M</div>
            <div className="text-gray-500 text-sm mt-1">
              21% more than last month
            </div>
          </div>
          <div className="p-6 flex flex-col border-l border-gray-700">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400 text-sm">Tasks done</span>
              <div className="relative w-16 h-16 rounded-full overflow-hidden ring-4 ring-green-500">
                <img
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="text-3xl font-bold text-white">86%</div>
            <div className="text-purple-400 text-sm mt-1">
              31 tasks remaining
            </div>
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
        <div className="flex items-center gap-3 p-4 rounded-lg bg-blue-900/50 border border-blue-700 text-blue-200">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            className="h-6 w-6 shrink-0 stroke-current"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
          <span>New software update available.</span>
        </div>
        <div className="flex items-center gap-3 p-4 rounded-lg bg-green-900/50 border border-green-700 text-green-200">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 shrink-0 stroke-current"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>Your purchase has been confirmed!</span>
        </div>
        <div className="flex items-center gap-3 p-4 rounded-lg bg-yellow-900/50 border border-yellow-700 text-yellow-200">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 shrink-0 stroke-current"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <span>Warning: Invalid email address!</span>
        </div>
        <div className="flex items-center gap-3 p-4 rounded-lg bg-red-900/50 border border-red-700 text-red-200">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 shrink-0 stroke-current"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>Error! Task failed successfully.</span>
        </div>
      </div>

      {/* Cards Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gray-800 rounded-xl shadow-xl overflow-hidden">
            <figure>
              <img
                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                alt="Shoes"
                className="w-full h-48 object-cover"
              />
            </figure>
            <div className="p-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                Premium Shoes
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-600 text-purple-100">
                  NEW
                </span>
              </h2>
              <p className="text-gray-400 mt-2">
                High-quality shoes for everyday wear with premium comfort.
              </p>
              <div className="flex gap-2 mt-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border border-gray-600 text-gray-300">
                  Fashion
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border border-gray-600 text-gray-300">
                  Products
                </span>
              </div>
            </div>
          </div>
          <div className="bg-gray-800 rounded-xl shadow-xl overflow-hidden">
            <figure>
              <img
                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                alt="Shoes"
                className="w-full h-48 object-cover"
              />
            </figure>
            <div className="p-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                Sport Shoes
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-600 text-blue-100">
                  SALE
                </span>
              </h2>
              <p className="text-gray-400 mt-2">
                Athletic shoes designed for maximum performance.
              </p>
              <div className="flex gap-2 mt-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border border-gray-600 text-gray-300">
                  Sports
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border border-gray-600 text-gray-300">
                  Running
                </span>
              </div>
            </div>
          </div>
          <div className="bg-gray-800 rounded-xl shadow-xl overflow-hidden">
            <figure>
              <img
                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                alt="Shoes"
                className="w-full h-48 object-cover"
              />
            </figure>
            <div className="p-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                Classic Shoes
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-600 text-teal-100">
                  HOT
                </span>
              </h2>
              <p className="text-gray-400 mt-2">
                Timeless design that never goes out of style.
              </p>
              <div className="flex gap-2 mt-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border border-gray-600 text-gray-300">
                  Classic
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border border-gray-600 text-gray-300">
                  Formal
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">Product Details</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden">
          <div className="flex border-b border-gray-700">
            <button className="px-6 py-3 text-sm font-medium text-blue-400 border-b-2 border-blue-400 bg-gray-750">
              Description
            </button>
            <button className="px-6 py-3 text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-700">
              Reviews
            </button>
            <button className="px-6 py-3 text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-700">
              Shipping
            </button>
          </div>
          <div className="p-6 text-gray-300">
            <p>
              This is the product description tab content. It contains detailed
              information about the product specifications and features.
            </p>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">Team Members</h2>
        <div className="overflow-x-auto rounded-xl shadow-lg">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              <tr className="hover:bg-gray-700">
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500"
                  />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-lg overflow-hidden">
                      <img
                        src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                        alt="Avatar"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-bold text-white">Hart Hagerty</div>
                      <div className="text-sm text-gray-500">United States</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-white">Developer</div>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-700 text-gray-300">
                    Full Stack
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-900 text-green-200">
                    Active
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-sm text-gray-400 hover:text-white">
                    details
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-gray-700 bg-gray-850">
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500"
                  />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-lg overflow-hidden">
                      <img
                        src="https://img.daisyui.com/images/profile/demo/3@94.webp"
                        alt="Avatar"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-bold text-white">Brice Swyre</div>
                      <div className="text-sm text-gray-500">China</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-white">Designer</div>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-700 text-gray-300">
                    UI/UX
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-900 text-yellow-200">
                    Away
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-sm text-gray-400 hover:text-white">
                    details
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-gray-700">
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500"
                  />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-lg overflow-hidden">
                      <img
                        src="https://img.daisyui.com/images/profile/demo/4@94.webp"
                        alt="Avatar"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-bold text-white">Marjy Ferencz</div>
                      <div className="text-sm text-gray-500">Russia</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-white">Manager</div>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-700 text-gray-300">
                    Product
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-900 text-red-200">
                    Offline
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-sm text-gray-400 hover:text-white">
                    details
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Form Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">Contact Form</h2>
        <div className="bg-gray-800 rounded-xl shadow-xl p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                First Name
              </label>
              <input
                type="text"
                placeholder="John"
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Last Name
              </label>
              <input
                type="text"
                placeholder="Doe"
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full px-4 py-2 bg-gray-700 border border-blue-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Phone
              </label>
              <input
                type="tel"
                placeholder="+1 234 567 890"
                className="w-full px-4 py-2 bg-gray-700 border border-purple-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Subject
              </label>
              <select className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option disabled selected>
                  Select a topic
                </option>
                <option>General Inquiry</option>
                <option>Technical Support</option>
                <option>Sales</option>
                <option>Partnership</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Message
              </label>
              <textarea
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent h-24"
                placeholder="Your message here..."
              ></textarea>
            </div>
            <div>
              <label className="inline-flex items-center cursor-pointer gap-2">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-300 text-sm">
                  Subscribe to newsletter
                </span>
              </label>
            </div>
            <div>
              <label className="inline-flex items-center cursor-pointer gap-2">
                <div className="relative">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-checked:bg-blue-600 peer-focus:ring-4 peer-focus:ring-blue-800"></div>
                  <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition peer-checked:translate-x-5"></div>
                </div>
                <span className="text-gray-300 text-sm">
                  Enable notifications
                </span>
              </label>
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Priority
            </label>
            <div className="flex gap-4">
              <label className="inline-flex items-center cursor-pointer gap-2">
                <input
                  type="radio"
                  name="priority"
                  className="h-4 w-4 border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500"
                  defaultChecked
                />
                <span className="text-gray-300 text-sm">Low</span>
              </label>
              <label className="inline-flex items-center cursor-pointer gap-2">
                <input
                  type="radio"
                  name="priority"
                  className="h-4 w-4 border-gray-600 bg-gray-700 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-gray-300 text-sm">Medium</span>
              </label>
              <label className="inline-flex items-center cursor-pointer gap-2">
                <input
                  type="radio"
                  name="priority"
                  className="h-4 w-4 border-gray-600 bg-gray-700 text-teal-600 focus:ring-teal-500"
                />
                <span className="text-gray-300 text-sm">High</span>
              </label>
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Budget Range
            </label>
            <input
              type="range"
              min="0"
              max="100"
              defaultValue="40"
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
              step="25"
            />
            <div className="flex w-full justify-between px-2 text-xs text-gray-500 mt-1">
              <span>$0</span>
              <span>$250</span>
              <span>$500</span>
              <span>$750</span>
              <span>$1000</span>
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Upload File
            </label>
            <input
              type="file"
              className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
            />
          </div>
          <div className="flex justify-end gap-4 mt-6">
            <button className="px-6 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 font-medium">
              Cancel
            </button>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
              Submit
            </button>
          </div>
        </div>
      </div>

      {/* Progress and Loading Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">
          Progress Indicators
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white">Progress Bars</h3>
            <div className="w-full bg-gray-700 rounded-full h-2.5">
              <div
                className="bg-blue-600 h-2.5 rounded-full"
                style={{ width: "10%" }}
              ></div>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2.5">
              <div
                className="bg-purple-600 h-2.5 rounded-full"
                style={{ width: "40%" }}
              ></div>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2.5">
              <div
                className="bg-teal-600 h-2.5 rounded-full"
                style={{ width: "70%" }}
              ></div>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2.5">
              <div
                className="bg-green-600 h-2.5 rounded-full"
                style={{ width: "100%" }}
              ></div>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white">
              Radial Progress
            </h3>
            <div className="flex gap-4 flex-wrap">
              <div className="relative w-20 h-20">
                <svg className="w-20 h-20 transform -rotate-90">
                  <circle
                    cx="40"
                    cy="40"
                    r="36"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-gray-700"
                  ></circle>
                  <circle
                    cx="40"
                    cy="40"
                    r="36"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray="226.2"
                    strokeDashoffset="67.86"
                    className="text-blue-500"
                  ></circle>
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-sm font-medium text-blue-500">
                  70%
                </span>
              </div>
              <div className="relative w-20 h-20">
                <svg className="w-20 h-20 transform -rotate-90">
                  <circle
                    cx="40"
                    cy="40"
                    r="36"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-gray-700"
                  ></circle>
                  <circle
                    cx="40"
                    cy="40"
                    r="36"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray="226.2"
                    strokeDashoffset="33.93"
                    className="text-purple-500"
                  ></circle>
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-sm font-medium text-purple-500">
                  85%
                </span>
              </div>
              <div className="relative w-20 h-20">
                <svg className="w-20 h-20 transform -rotate-90">
                  <circle
                    cx="40"
                    cy="40"
                    r="36"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-gray-700"
                  ></circle>
                  <circle
                    cx="40"
                    cy="40"
                    r="36"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray="226.2"
                    strokeDashoffset="11.31"
                    className="text-teal-500"
                  ></circle>
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-sm font-medium text-teal-500">
                  95%
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-white mb-4">
            Loading Spinners
          </h3>
          <div className="flex gap-4 flex-wrap">
            <div className="w-4 h-4 border-2 border-gray-600 border-t-blue-500 rounded-full animate-spin"></div>
            <div className="w-6 h-6 border-2 border-gray-600 border-t-blue-500 rounded-full animate-spin"></div>
            <div className="w-8 h-8 border-2 border-gray-600 border-t-blue-500 rounded-full animate-spin"></div>
            <div className="w-10 h-10 border-2 border-gray-600 border-t-blue-500 rounded-full animate-spin"></div>
            <div className="flex gap-1 items-center">
              <div
                className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                style={{ animationDelay: "0ms" }}
              ></div>
              <div
                className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                style={{ animationDelay: "150ms" }}
              ></div>
              <div
                className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                style={{ animationDelay: "300ms" }}
              ></div>
            </div>
            <div className="flex gap-1 items-center">
              <div
                className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"
                style={{ animationDelay: "0ms" }}
              ></div>
              <div
                className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"
                style={{ animationDelay: "150ms" }}
              ></div>
              <div
                className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"
                style={{ animationDelay: "300ms" }}
              ></div>
            </div>
            <div className="w-8 h-8 border-4 border-gray-600 border-t-transparent rounded-full animate-spin"></div>
            <div className="w-10 h-10 border-4 border-gray-600 border-t-transparent rounded-full animate-spin"></div>
            <div className="flex gap-1">
              <div
                className="w-1 h-6 bg-gray-400 animate-pulse"
                style={{ animationDelay: "0ms" }}
              ></div>
              <div
                className="w-1 h-6 bg-gray-400 animate-pulse"
                style={{ animationDelay: "150ms" }}
              ></div>
              <div
                className="w-1 h-6 bg-gray-400 animate-pulse"
                style={{ animationDelay: "300ms" }}
              ></div>
              <div
                className="w-1 h-6 bg-gray-400 animate-pulse"
                style={{ animationDelay: "450ms" }}
              ></div>
            </div>
            <div className="flex gap-1">
              <div
                className="w-2 h-8 bg-gray-400 animate-pulse"
                style={{ animationDelay: "0ms" }}
              ></div>
              <div
                className="w-2 h-8 bg-gray-400 animate-pulse"
                style={{ animationDelay: "150ms" }}
              ></div>
              <div
                className="w-2 h-8 bg-gray-400 animate-pulse"
                style={{ animationDelay: "300ms" }}
              ></div>
              <div
                className="w-2 h-8 bg-gray-400 animate-pulse"
                style={{ animationDelay: "450ms" }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Steps Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">Order Progress</h2>
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between w-full">
          <div className="flex flex-col lg:flex-row items-center">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white font-bold">
              1
            </div>
            <span className="mt-2 lg:mt-0 lg:ml-2 text-blue-400 font-medium">
              Register
            </span>
          </div>
          <div className="hidden lg:block flex-1 h-0.5 bg-blue-600 mx-4"></div>
          <div className="flex flex-col lg:flex-row items-center">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white font-bold">
              2
            </div>
            <span className="mt-2 lg:mt-0 lg:ml-2 text-blue-400 font-medium">
              Choose plan
            </span>
          </div>
          <div className="hidden lg:block flex-1 h-0.5 bg-blue-600 mx-4"></div>
          <div className="flex flex-col lg:flex-row items-center">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-600 text-white font-bold">
              3
            </div>
            <span className="mt-2 lg:mt-0 lg:ml-2 text-blue-400 font-medium">
              Purchase
            </span>
          </div>
          <div className="hidden lg:block flex-1 h-0.5 bg-gray-600 mx-4"></div>
          <div className="flex flex-col lg:flex-row items-center">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-600 text-gray-400 font-bold">
              4
            </div>
            <span className="mt-2 lg:mt-0 lg:ml-2 text-gray-400 font-medium">
              Receive Product
            </span>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">Project Timeline</h2>
        <div className="relative border-l-2 border-blue-500 ml-4">
          <div className="mb-10 ml-6">
            <span className="absolute flex items-center justify-center w-6 h-6 bg-blue-600 rounded-full -left-3 ring-4 ring-gray-900">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-3 w-3 text-white"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <time className="text-sm font-mono italic text-gray-400">2023</time>
            <h3 className="text-lg font-bold text-white">Project Kickoff</h3>
            <p className="text-gray-400">
              Initial planning and requirements gathering phase completed.
            </p>
          </div>
          <div className="mb-10 ml-6">
            <span className="absolute flex items-center justify-center w-6 h-6 bg-blue-600 rounded-full -left-3 ring-4 ring-gray-900">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-3 w-3 text-white"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <time className="text-sm font-mono italic text-gray-400">
              2024 Q1
            </time>
            <h3 className="text-lg font-bold text-white">Development Phase</h3>
            <p className="text-gray-400">
              Core features implemented and tested.
            </p>
          </div>
          <div className="mb-10 ml-6">
            <span className="absolute flex items-center justify-center w-6 h-6 bg-gray-600 rounded-full -left-3 ring-4 ring-gray-900">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-3 w-3 text-gray-400"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <time className="text-sm font-mono italic text-gray-400">
              2024 Q2
            </time>
            <h3 className="text-lg font-bold text-white">Beta Release</h3>
            <p className="text-gray-400">
              Public beta testing and feedback collection.
            </p>
          </div>
          <div className="ml-6">
            <span className="absolute flex items-center justify-center w-6 h-6 bg-gray-600 rounded-full -left-3 ring-4 ring-gray-900">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-3 w-3 text-gray-400"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <time className="text-sm font-mono italic text-gray-400">
              2024 Q3
            </time>
            <h3 className="text-lg font-bold text-white">Official Launch</h3>
            <p className="text-gray-400">Product available for all users.</p>
          </div>
        </div>
      </div>

      {/* Collapse/Accordion Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">FAQ</h2>
        <div className="space-y-2">
          <details
            className="bg-gray-800 rounded-lg border border-gray-700 group"
            open
          >
            <summary className="flex justify-between items-center cursor-pointer p-4 text-xl font-medium text-white">
              What is Tailwind CSS?
              <svg
                className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </summary>
            <div className="p-4 pt-0 text-gray-400">
              <p>
                Tailwind CSS is a utility-first CSS framework that provides
                low-level utility classes to build custom designs without
                writing custom CSS.
              </p>
            </div>
          </details>
          <details className="bg-gray-800 rounded-lg border border-gray-700 group">
            <summary className="flex justify-between items-center cursor-pointer p-4 text-xl font-medium text-white">
              How does it compare to daisyUI?
              <svg
                className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </summary>
            <div className="p-4 pt-0 text-gray-400">
              <p>
                daisyUI adds semantic class names on top of Tailwind, while pure
                Tailwind uses utility classes directly. This results in larger
                HTML but smaller CSS files.
              </p>
            </div>
          </details>
          <details className="bg-gray-800 rounded-lg border border-gray-700 group">
            <summary className="flex justify-between items-center cursor-pointer p-4 text-xl font-medium text-white">
              Is it free to use?
              <svg
                className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </summary>
            <div className="p-4 pt-0 text-gray-400">
              <p>
                Yes! Tailwind CSS is completely free and open source. You can
                use it in any project, commercial or personal.
              </p>
            </div>
          </details>
        </div>
      </div>

      {/* Chat Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">Chat Interface</h2>
        <div className="bg-gray-800 rounded-xl shadow-xl p-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
              <img
                alt="Chat avatar"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-white">Obi-Wan Kenobi</span>
                <time className="text-xs text-gray-500">12:45</time>
              </div>
              <div className="inline-block bg-gray-700 rounded-2xl rounded-tl-none px-4 py-2 text-gray-200">
                You were the Chosen One!
              </div>
              <div className="text-xs text-gray-500 mt-1">Delivered</div>
            </div>
          </div>
          <div className="flex items-start gap-3 flex-row-reverse">
            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
              <img
                alt="Chat avatar"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 mb-1 justify-end">
                <span className="font-semibold text-white">Anakin</span>
                <time className="text-xs text-gray-500">12:46</time>
              </div>
              <div className="inline-block bg-blue-600 rounded-2xl rounded-tr-none px-4 py-2 text-white">
                I hate you!
              </div>
              <div className="text-xs text-gray-500 mt-1">Seen at 12:46</div>
            </div>
          </div>
        </div>
      </div>

      {/* Rating Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">Ratings</h2>
        <div className="flex flex-wrap gap-8">
          <div>
            <p className="text-gray-300 mb-2">Product Rating</p>
            <div className="flex gap-1">
              <button className="text-gray-600 hover:text-yellow-400 text-2xl">
                ★
              </button>
              <button className="text-yellow-400 text-2xl">★</button>
              <button className="text-gray-600 hover:text-yellow-400 text-2xl">
                ★
              </button>
              <button className="text-gray-600 hover:text-yellow-400 text-2xl">
                ★
              </button>
              <button className="text-gray-600 hover:text-yellow-400 text-2xl">
                ★
              </button>
            </div>
          </div>
          <div>
            <p className="text-gray-300 mb-2">Service Rating</p>
            <div className="flex gap-0.5">
              <button className="text-green-500 text-3xl">★</button>
              <button className="text-green-500 text-3xl">★</button>
              <button className="text-green-500 text-3xl">★</button>
              <button className="text-green-500 text-3xl">★</button>
              <button className="text-gray-600 text-3xl">★</button>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">Image Carousel</h2>
        <div className="flex gap-4 overflow-x-auto p-4 scrollbar-hide snap-x snap-mandatory">
          <div className="flex-shrink-0 snap-center">
            <img
              src="https://img.daisyui.com/images/stock/photo-1559703248-dcaaec9fab78.webp"
              className="rounded-xl h-64 object-cover"
              alt="Carousel image 1"
            />
          </div>
          <div className="flex-shrink-0 snap-center">
            <img
              src="https://img.daisyui.com/images/stock/photo-1565098772267-60af42b81ef2.webp"
              className="rounded-xl h-64 object-cover"
              alt="Carousel image 2"
            />
          </div>
          <div className="flex-shrink-0 snap-center">
            <img
              src="https://img.daisyui.com/images/stock/photo-1572635148818-ef6fd45eb394.webp"
              className="rounded-xl h-64 object-cover"
              alt="Carousel image 3"
            />
          </div>
          <div className="flex-shrink-0 snap-center">
            <img
              src="https://img.daisyui.com/images/stock/photo-1494253109108-2e30c049369b.webp"
              className="rounded-xl h-64 object-cover"
              alt="Carousel image 4"
            />
          </div>
          <div className="flex-shrink-0 snap-center">
            <img
              src="https://img.daisyui.com/images/stock/photo-1550258987-190a2d41a8ba.webp"
              className="rounded-xl h-64 object-cover"
              alt="Carousel image 5"
            />
          </div>
          <div className="flex-shrink-0 snap-center">
            <img
              src="https://img.daisyui.com/images/stock/photo-1559181567-c3190ca9959b.webp"
              className="rounded-xl h-64 object-cover"
              alt="Carousel image 6"
            />
          </div>
          <div className="flex-shrink-0 snap-center">
            <img
              src="https://img.daisyui.com/images/stock/photo-1601004890684-d8cbf643f5f2.webp"
              className="rounded-xl h-64 object-cover"
              alt="Carousel image 7"
            />
          </div>
        </div>
      </div>

      {/* Tooltip Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">Tooltips</h2>
        <div className="flex flex-wrap gap-4">
          <div className="relative group">
            <button className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600">
              Hover me (top)
            </button>
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Hello!
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
            </div>
          </div>
          <div className="relative group">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Hover me (bottom)
            </button>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-1 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Hello!
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-b-gray-900"></div>
            </div>
          </div>
          <div className="relative group">
            <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
              Hover me (left)
            </button>
            <div className="absolute right-full top-1/2 transform -translate-y-1/2 mr-2 px-3 py-1 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Hello!
              <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
            </div>
          </div>
          <div className="relative group">
            <button className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700">
              Hover me (right)
            </button>
            <div className="absolute left-full top-1/2 transform -translate-y-1/2 ml-2 px-3 py-1 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Hello!
              <div className="absolute right-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-r-gray-900"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Skeleton Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">
          Loading Skeletons
        </h2>
        <div className="flex flex-col gap-4 w-full max-w-md">
          <div className="h-32 w-full bg-gray-700 rounded-lg animate-pulse"></div>
          <div className="h-4 w-28 bg-gray-700 rounded animate-pulse"></div>
          <div className="h-4 w-full bg-gray-700 rounded animate-pulse"></div>
          <div className="h-4 w-full bg-gray-700 rounded animate-pulse"></div>
        </div>
      </div>

      {/* Avatars Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">Avatar Gallery</h2>
        <div className="flex flex-wrap gap-4">
          <div className="w-24 h-24 rounded-lg overflow-hidden">
            <img
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-24 h-24 rounded-full overflow-hidden">
            <img
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div
            className="w-24 h-24 rounded-2xl overflow-hidden"
            style={{ borderRadius: "30%" }}
          >
            <img
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div
            className="w-24 h-24 overflow-hidden"
            style={{
              clipPath:
                "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            }}
          >
            <img
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div
            className="w-24 h-24 overflow-hidden"
            style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
          >
            <img
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative w-24 h-24 rounded-full overflow-hidden">
            <img
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              alt="Avatar"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-1 right-1 block h-4 w-4 rounded-full bg-green-500 ring-2 ring-gray-900"></span>
          </div>
          <div className="relative w-24 h-24 rounded-full overflow-hidden">
            <img
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              alt="Avatar"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-1 right-1 block h-4 w-4 rounded-full bg-gray-500 ring-2 ring-gray-900"></span>
          </div>
          <div className="w-24 h-24 rounded-full bg-gray-700 flex items-center justify-center">
            <span className="text-3xl text-gray-300">D</span>
          </div>
        </div>
        <div className="flex -space-x-4 mt-4">
          <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-gray-900">
            <img
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-gray-900">
            <img
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-gray-900">
            <img
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center ring-2 ring-gray-900">
            <span className="text-sm text-gray-300">+99</span>
          </div>
        </div>
      </div>

      {/* Button Variations Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">Button Styles</h2>
        <div className="flex flex-wrap gap-4 mb-4">
          <button className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 font-medium">
            Button
          </button>
          <button className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 font-medium">
            Neutral
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
            Primary
          </button>
          <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium">
            Secondary
          </button>
          <button className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 font-medium">
            Accent
          </button>
          <button className="px-4 py-2 text-gray-300 hover:bg-gray-700 rounded-lg font-medium">
            Ghost
          </button>
          <button className="px-4 py-2 text-blue-400 hover:text-blue-300 underline font-medium">
            Link
          </button>
        </div>
        <div className="flex flex-wrap gap-4 mb-4">
          <button className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 font-medium">
            Info
          </button>
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium">
            Success
          </button>
          <button className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 font-medium">
            Warning
          </button>
          <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium">
            Error
          </button>
        </div>
        <div className="flex flex-wrap gap-4 mb-4">
          <button className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 font-medium">
            Outline
          </button>
          <button className="px-4 py-2 border border-blue-600 text-blue-400 rounded-lg hover:bg-blue-600 hover:text-white font-medium">
            Primary
          </button>
          <button className="px-4 py-2 border border-purple-600 text-purple-400 rounded-lg hover:bg-purple-600 hover:text-white font-medium">
            Secondary
          </button>
          <button className="px-4 py-2 border border-teal-600 text-teal-400 rounded-lg hover:bg-teal-600 hover:text-white font-medium">
            Accent
          </button>
        </div>
        <div className="flex flex-wrap gap-4 mb-4">
          <button className="px-2 py-1 text-xs bg-gray-700 text-white rounded hover:bg-gray-600 font-medium">
            Tiny
          </button>
          <button className="px-3 py-1.5 text-sm bg-gray-700 text-white rounded-md hover:bg-gray-600 font-medium">
            Small
          </button>
          <button className="px-4 py-2 text-base bg-gray-700 text-white rounded-lg hover:bg-gray-600 font-medium">
            Medium
          </button>
          <button className="px-6 py-3 text-lg bg-gray-700 text-white rounded-xl hover:bg-gray-600 font-medium">
            Large
          </button>
        </div>
        <div className="flex flex-wrap gap-4 mb-4">
          <button className="px-16 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 font-medium">
            Wide
          </button>
          <button className="w-12 h-12 rounded-full bg-gray-700 text-white hover:bg-gray-600 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
          <button className="w-12 h-12 rounded-lg bg-gray-700 text-white hover:bg-gray-600 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <div className="flex flex-wrap gap-4">
          <button
            className="px-4 py-2 bg-gray-700 text-gray-500 rounded-lg cursor-not-allowed opacity-50 font-medium"
            disabled
          >
            Disabled
          </button>
          <button className="w-12 h-12 rounded-lg bg-gray-700 text-white flex items-center justify-center">
            <div className="w-5 h-5 border-2 border-gray-600 border-t-white rounded-full animate-spin"></div>
          </button>
          <button className="px-4 py-2 bg-gray-700 text-white rounded-lg font-medium flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-gray-600 border-t-white rounded-full animate-spin"></div>
            Loading
          </button>
        </div>
      </div>

      {/* Badges Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">Badges</h2>
        <div className="flex flex-wrap gap-4">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-700 text-gray-200">
            default
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-900 text-gray-200">
            neutral
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-600 text-blue-100">
            primary
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-600 text-purple-100">
            secondary
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-600 text-teal-100">
            accent
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-transparent text-gray-300 border border-gray-600">
            ghost
          </span>
        </div>
        <div className="flex flex-wrap gap-4 mt-4">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-cyan-600 text-cyan-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              className="inline-block h-4 w-4 stroke-current"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
            info
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-600 text-green-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              className="inline-block h-4 w-4 stroke-current"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
            success
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-600 text-yellow-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              className="inline-block h-4 w-4 stroke-current"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
            warning
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-600 text-red-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              className="inline-block h-4 w-4 stroke-current"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
            error
          </span>
        </div>
        <div className="flex flex-wrap gap-4 mt-4">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border border-gray-600 text-gray-300">
            outline
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border border-blue-600 text-blue-400">
            primary
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border border-purple-600 text-purple-400">
            secondary
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border border-teal-600 text-teal-400">
            accent
          </span>
        </div>
        <div className="flex flex-wrap gap-4 mt-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-700 text-gray-200">
            Large
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-700 text-gray-200">
            Medium
          </span>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-gray-700 text-gray-200">
            Small
          </span>
          <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[8px] font-medium bg-gray-700 text-gray-200">
            Tiny
          </span>
        </div>
      </div>

      {/* Divider Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">Dividers</h2>
        <div className="flex flex-col w-full">
          <div className="bg-gray-700 rounded-xl h-20 flex items-center justify-center text-gray-300">
            content
          </div>
          <div className="flex items-center my-4">
            <div className="flex-1 h-px bg-gray-600"></div>
            <span className="px-4 text-gray-400">OR</span>
            <div className="flex-1 h-px bg-gray-600"></div>
          </div>
          <div className="bg-gray-700 rounded-xl h-20 flex items-center justify-center text-gray-300">
            content
          </div>
          <div className="flex items-center my-4">
            <div className="flex-1 h-px bg-blue-600"></div>
            <span className="px-4 text-blue-400">Primary Divider</span>
            <div className="flex-1 h-px bg-blue-600"></div>
          </div>
          <div className="bg-gray-700 rounded-xl h-20 flex items-center justify-center text-gray-300">
            content
          </div>
          <div className="flex items-center my-4">
            <div className="flex-1 h-px bg-purple-600"></div>
            <span className="px-4 text-purple-400">Secondary Divider</span>
            <div className="flex-1 h-px bg-purple-600"></div>
          </div>
          <div className="bg-gray-700 rounded-xl h-20 flex items-center justify-center text-gray-300">
            content
          </div>
        </div>
      </div>

      {/* Kbd Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">Keyboard Keys</h2>
        <div className="flex flex-wrap gap-4">
          <kbd className="px-4 py-2 text-lg font-mono bg-gray-700 border border-gray-600 rounded-lg shadow-md text-gray-200">
            A
          </kbd>
          <kbd className="px-4 py-2 text-lg font-mono bg-gray-700 border border-gray-600 rounded-lg shadow-md text-gray-200">
            B
          </kbd>
          <kbd className="px-4 py-2 text-lg font-mono bg-gray-700 border border-gray-600 rounded-lg shadow-md text-gray-200">
            C
          </kbd>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          <kbd className="px-3 py-1 font-mono bg-gray-700 border border-gray-600 rounded shadow text-gray-200">
            ⌘
          </kbd>
          <kbd className="px-3 py-1 font-mono bg-gray-700 border border-gray-600 rounded shadow text-gray-200">
            ⌥
          </kbd>
          <kbd className="px-3 py-1 font-mono bg-gray-700 border border-gray-600 rounded shadow text-gray-200">
            ⇧
          </kbd>
          <kbd className="px-3 py-1 font-mono bg-gray-700 border border-gray-600 rounded shadow text-gray-200">
            ⌃
          </kbd>
        </div>
        <div className="flex flex-wrap items-center gap-2 mt-4">
          <kbd className="px-2 py-0.5 text-sm font-mono bg-gray-700 border border-gray-600 rounded shadow text-gray-200">
            Shift
          </kbd>
          <span className="text-gray-400">+</span>
          <kbd className="px-2 py-0.5 text-sm font-mono bg-gray-700 border border-gray-600 rounded shadow text-gray-200">
            S
          </kbd>
        </div>
      </div>

      {/* Join Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">Grouped Elements</h2>
        <div className="flex flex-wrap gap-8">
          <div className="inline-flex rounded-lg shadow-sm">
            <button className="px-4 py-2 bg-gray-700 text-white rounded-l-lg hover:bg-gray-600 border-r border-gray-600">
              Button
            </button>
            <button className="px-4 py-2 bg-gray-700 text-white hover:bg-gray-600 border-r border-gray-600">
              Button
            </button>
            <button className="px-4 py-2 bg-gray-700 text-white rounded-r-lg hover:bg-gray-600">
              Button
            </button>
          </div>
          <div className="inline-flex rounded-lg shadow-sm">
            <input
              className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Email"
            />
            <button className="px-4 py-2 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700">
              Subscribe
            </button>
          </div>
          <div className="inline-flex rounded-lg shadow-sm">
            <button className="px-4 py-2 border border-gray-600 text-gray-300 rounded-l-lg hover:bg-gray-700">
              Previous
            </button>
            <button className="px-4 py-2 border-y border-gray-600 text-gray-300 hover:bg-gray-700">
              1
            </button>
            <button className="px-4 py-2 border border-gray-600 bg-gray-700 text-white">
              2
            </button>
            <button className="px-4 py-2 border-y border-gray-600 text-gray-300 hover:bg-gray-700">
              3
            </button>
            <button className="px-4 py-2 border border-gray-600 text-gray-300 rounded-r-lg hover:bg-gray-700">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Modal Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">Modal Dialog</h2>
        <button
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          onClick={() => document.getElementById("tailwind_modal").showModal()}
        >
          Open Modal
        </button>
        <dialog
          id="tailwind_modal"
          className="fixed inset-0 z-50 bg-transparent"
        >
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-gray-800 rounded-xl p-6 max-w-sm w-full shadow-xl">
              <h3 className="font-bold text-lg text-white">Hello!</h3>
              <p className="py-4 text-gray-300">
                Press ESC key or click the button below to close
              </p>
              <div className="flex justify-end">
                <form method="dialog">
                  <button className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600">
                    Close
                  </button>
                </form>
              </div>
            </div>
          </div>
        </dialog>
      </div>

      {/* Countdown Section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-white mb-6">Countdown Timer</h2>
        <div className="flex gap-5 text-center">
          <div className="flex flex-col p-4 bg-gray-900 rounded-xl text-gray-100">
            <span className="font-mono text-5xl font-bold">15</span>
            <span className="text-gray-400 text-sm mt-1">days</span>
          </div>
          <div className="flex flex-col p-4 bg-gray-900 rounded-xl text-gray-100">
            <span className="font-mono text-5xl font-bold">10</span>
            <span className="text-gray-400 text-sm mt-1">hours</span>
          </div>
          <div className="flex flex-col p-4 bg-gray-900 rounded-xl text-gray-100">
            <span className="font-mono text-5xl font-bold">24</span>
            <span className="text-gray-400 text-sm mt-1">min</span>
          </div>
          <div className="flex flex-col p-4 bg-gray-900 rounded-xl text-gray-100">
            <span className="font-mono text-5xl font-bold">59</span>
            <span className="text-gray-400 text-sm mt-1">sec</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 p-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <nav>
            <h6 className="text-white font-semibold mb-4">Services</h6>
            <a className="block hover:text-white mb-2" href="#">
              Branding
            </a>
            <a className="block hover:text-white mb-2" href="#">
              Design
            </a>
            <a className="block hover:text-white mb-2" href="#">
              Marketing
            </a>
            <a className="block hover:text-white mb-2" href="#">
              Advertisement
            </a>
          </nav>
          <nav>
            <h6 className="text-white font-semibold mb-4">Company</h6>
            <a className="block hover:text-white mb-2" href="#">
              About us
            </a>
            <a className="block hover:text-white mb-2" href="#">
              Contact
            </a>
            <a className="block hover:text-white mb-2" href="#">
              Jobs
            </a>
            <a className="block hover:text-white mb-2" href="#">
              Press kit
            </a>
          </nav>
          <nav>
            <h6 className="text-white font-semibold mb-4">Legal</h6>
            <a className="block hover:text-white mb-2" href="#">
              Terms of use
            </a>
            <a className="block hover:text-white mb-2" href="#">
              Privacy policy
            </a>
            <a className="block hover:text-white mb-2" href="#">
              Cookie policy
            </a>
          </nav>
          <div>
            <h6 className="text-white font-semibold mb-4">Newsletter</h6>
            <p className="text-sm mb-2">Enter your email address</p>
            <div className="flex">
              <input
                type="text"
                placeholder="username@site.com"
                className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
              />
              <button className="px-4 py-2 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </footer>
      <footer className="bg-gray-800 text-gray-400 text-center p-4">
        <p>
          Copyright © 2024 - All right reserved by Tailwind CSS Performance Test
        </p>
      </footer>
    </div>
  );
}
