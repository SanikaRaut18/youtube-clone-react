import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import MainBox from "./components/MainBox";
import PlayVideo from "./components/PlayVideo";


function HomePage(){

  return(
    <>
      <Navbar />
      <Sidebar />
      <MainBox />
    </>
  )

}


function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route 
          path="/" 
          element={<HomePage />} 
        />


        <Route 
          path="/watch/:id" 
          element={<PlayVideo />} 
        />

      </Routes>

    </BrowserRouter>

  );

}


export default App;