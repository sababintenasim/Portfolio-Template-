import { Routes, Route } from "react-router-dom";
import HomeComponents from "./components/HomeComponents/HomeComponents.jsx";
import AboutComponents from "./components/AboutComponents/AboutComponents.jsx";
import GraphicComponents from "./components/GraphicComponents/GraphicComponents.jsx";
import WebComponents from "./components/WebComponents/WebComponents.jsx";
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeComponents />} />
      <Route path="/about" element={<AboutComponents />} />
      <Route path="/graphic" element={<GraphicComponents/>}/>
      <Route path="/web" element={<WebComponents/>}/>

    </Routes>
  );
}

export default App;
