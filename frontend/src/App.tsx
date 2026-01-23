import { Routes, Route } from "react-router-dom";
import "./App.css";

import HomePage from "./pages/HomePage.tsx";
import RecipePage from "./pages/RecipePage.tsx";


function App() {
  return (
    <>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/recipes/:id" element={<RecipePage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
