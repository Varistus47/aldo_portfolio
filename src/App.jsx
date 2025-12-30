
import { Routes, Route } from "react-router-dom"
import Home from "../pages/home";
import Projects from "../pages/projects";
import Navbar from "../pages/navbar";

function App() {

  return (

    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </>


  )


}


export default App;