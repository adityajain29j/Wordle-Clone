import React, { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Board from "./components/Board/Board";
import ProductCard from "./components/ProductCard";
import ProductCard2 from "./components/ProductCard2";
import ProductCard3 from "./components/ProductCard3";
import ProductCard4 from "./components/ProductCard4";
import ProductCard5 from "./components/ProductCard5";
import ProductCard6 from "./components/ProductCard6";
import ProductCard7 from "./components/ProductCard7";

function App() {
  const [option, setOption] = useState(1);

  return (
    <div className="App">
      {/* <Navbar />
      <Board /> */}
      {/* <div className="flex flex-row gap-8 justify-center border">
        <div
          className="cursor-pointer hover:bg-black hover:text-white"
          onClick={() => setOption(1)}
        >
          Option 1
        </div>
        <div
          className="cursor-pointer hover:bg-black hover:text-white"
          onClick={() => setOption(2)}
        >
          Option 2
        </div>
        <div
          className="cursor-pointer hover:bg-black hover:text-white"
          onClick={() => setOption(3)}
        >
          Option 3
        </div>
        <div
          className="cursor-pointer hover:bg-black hover:text-white"
          onClick={() => setOption(4)}
        >
          Option 4
        </div>
      </div> */}
      {/* {(() => {
        switch (option) {
          case 1:
            return <ProductCard />;
          case 2:
            return <ProductCard2 />;
          case 3:
            return <ProductCard3 />;
          case 4:
            return <ProductCard4 />;
        }
      })()} */}
      {/* <ProductCard />;
      <ProductCard2 />;
      <ProductCard3 />;
      <ProductCard4 />; */}
      {/* <ProductCard5/> */}
      {/* <ProductCard6/> */}
      <ProductCard6/>
    </div>
  );
}

export default App;
