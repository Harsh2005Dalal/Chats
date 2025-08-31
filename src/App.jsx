import React from "react";

function App() {
  const months = [
    { name: "October 2024", url: "/October_2024.html" },
    { name: "November 2024", url: "/November_2024.html" },
    { name: "December 2024", url: "/December_2024.html" },
    { name: "January 2025", url: "/January_2025.html" },
    { name: "February 2025", url: "/Feb_2025.html" },
    { name: "March 2025", url: "/March_2025.html" },
    { name: "April 2025", url: "/April_2025.html" },
    { name: "May 2025", url: "/May_2025.html" },
    { name: "June 2025", url: "/June_2025.html" },
    { name: "July 2025", url: "/July_2025.html" },
    { name: "August 2025", url: "/August_2025.html" },
  ];
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-[#075E54] px-6 py-4 shadow-md">
        <h1 className="text-white text-xl font-bold">📅 Select a Month</h1>
      </nav>

      {/* Main content */}
      <main className="max-w-4xl mx-auto p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {months.map((month, index) => (
            <button
              key={index}
              onClick={() => (window.location.href = month.url)}
              className="w-full py-3 px-4 bg-[#25D366] text-white font-medium rounded-lg shadow-md hover:bg-[#20b659] transition-colors"
            >
              {month.name}
            </button>
          ))}
        </div>
      </main>
    </div>
  );

}

export default App;
