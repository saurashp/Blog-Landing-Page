import React, { useState } from "react";

// Main App component
const App = () => {
  // State for form input and notification message
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState({
    message: "",
    className: "hidden", // Start hidden
    show: false,
  });

  const showNotification = (message, className) => {
    setNotification({
      message,
      className: `mt-4 text-center p-3 rounded-lg text-sm font-medium bg-gray-700 ${className}`,
      show: true,
    });

    // Auto-hide after 5 seconds
    setTimeout(() => {
      setNotification((prev) => ({ ...prev, show: false }));
    }, 5000);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();

    // Basic validation
    if (!email || !email.includes("@")) {
      showNotification(
        "Please enter a valid email address.",
        "text-red-400 bg-red-800 bg-opacity-30"
      );
      return;
    }

    setIsLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      // Simulate success/failure
      const isSuccessful = Math.random() > 0.1;

      if (isSuccessful) {
        showNotification(
          `Success! Thanks for subscribing, ${email}! Check your inbox soon.`,
          "text-green-400 bg-green-800 bg-opacity-30"
        );
        setEmail(""); // Clear input on success
      } else {
        showNotification(
          "Oops! Something went wrong. Please try again.",
          "text-yellow-400 bg-yellow-800 bg-opacity-30"
        );
      }

      setIsLoading(false);
    }, 1500);
  };

  return (
    <>
      {/* Custom CSS for gradient button and animation, matching the original HTML aesthetics */}
      <style jsx="true">{`
        /* Apply Inter font family */
        @import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
        .font-inter {
          font-family: "Inter", sans-serif;
        }
        /* Custom gradient for the primary CTA button */
        .subscribe-btn {
          background-image: linear-gradient(90deg, #6366f1, #06b6d4);
          transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
        }
        .subscribe-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(99, 102, 241, 0.5);
        }
        /* Custom focus ring color */
        .input-focus:focus {
          border-color: #06b6d4;
          box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.4);
        }
        /* Style for the notification message */
        @keyframes fadeInSlide {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .notification-hide {
          opacity: 0;
          transition: opacity 0.5s, transform 0.5s;
          transform: translateY(10px);
        }
        .notification-show {
          animation: fadeInSlide 0.5s forwards;
        }
      `}</style>

      <div className="font-inter bg-gray-900 text-white min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-2xl bg-gray-800 rounded-xl shadow-2xl p-8 md:p-12 border border-gray-700">
          {/* Header / Logo */}
          <header className="text-center mb-10">
            <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight">
              <span className="text-white">sp3</span>
              <span className="text-indigo-400"> blog</span>
            </h1>
            <p className="mt-4 text-xl text-gray-400">
              Decoding the complex. Simplifying the future.
            </p>
          </header>

          {/* Main Content / Description */}
          <main className="text-center mb-10">
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              Dive deep into thought-provoking articles on technology, design,
              and human potential. The **sp3 blog** delivers weekly insights
              straight to your inbox, cutting through the noise to focus on
              ideas that matter.
            </p>
            <div className="mt-8">
              <span className="inline-block py-1 px-3 bg-cyan-600 bg-opacity-20 text-cyan-400 text-sm font-semibold rounded-full">
                No spam. Pure signal.
              </span>
            </div>
          </main>

          {/* Subscribe Form */}
          <section className="mt-8">
            <h2 className="text-2xl font-semibold mb-4 text-center text-indigo-300">
              Join the Collective.
            </h2>
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col md:flex-row gap-4"
            >
              <input
                type="email"
                id="email-input"
                placeholder="Your best email address"
                required
                aria-label="Email address for subscription"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                className="input-focus flex-grow p-3 rounded-lg border-2 border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition duration-200"
              />
              <button
                type="submit"
                disabled={isLoading}
                className={`subscribe-btn text-white font-bold py-3 px-8 rounded-lg shadow-lg uppercase tracking-wider focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50 ${
                  isLoading ? "opacity-70 cursor-not-allowed" : ""
                }`}
              >
                {isLoading ? "Subscribing..." : "Subscribe Now"}
              </button>
            </form>

            {/* Notification Area */}
            <div
              id="notification"
              role="alert"
              className={`${notification.className} ${
                notification.show ? "notification-show" : "notification-hide"
              }`}
            >
              {notification.message}
            </div>
          </section>

          {/* Footer / Simple Nav */}
          <footer className="mt-12 pt-6 border-t border-gray-700 text-center text-sm text-gray-500">
            <p>&copy; 2025 sp3 blog. All rights reserved.</p>
          </footer>
        </div>
      </div>
    </>
  );
};

export default App;
