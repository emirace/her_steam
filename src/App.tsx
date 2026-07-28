import { Routes, Route } from "react-router";
import Home from "./pages/home";
import TheEvolution from "./pages/theEvolution";

function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path="/TheEvolution" element={<TheEvolution />} />
    </Routes>
  );
}

export default App;
