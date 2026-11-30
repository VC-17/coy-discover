import { useState } from "react";
import "./App.css";
import Home from "./pages/Home";
import Discover from "./pages/Discover";
import Matches from "./pages/Matches";

function App() {
    const [activeTab, setActiveTab] = useState("discover");

    return (
        <div className="app">

            {/* Main content */}
            <main>
                {activeTab === "home" && <Home />}
                {activeTab === "discover" && <Discover />}
                {activeTab === "matches" && <Matches />}
            </main>

            {/* Navigation */}
            <nav className="navbar">
    <button
        className={activeTab === "home" ? "active" : ""}
        onClick={() => setActiveTab("home")}
    >
        Home
    </button>

    <button
        className={activeTab === "discover" ? "active" : ""}
        onClick={() => setActiveTab("discover")}
    >
        Discover
    </button>

    <button
        className={activeTab === "matches" ? "active" : ""}
        onClick={() => setActiveTab("matches")}
    >
        Matches
    </button>
</nav>

        </div>
    );
}

export default App;