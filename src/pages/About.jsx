import { useEffect } from "react";
import Navbar from "../components/Navbar";

function About() {

  useEffect(() => {
    const intervalID = setInterval(() => {
      const randomNumber = Math.floor(Math.random()* 100);
      console.log(randomNumber);
    }, 1000);

  return () =>{
    clearInterval(intervalID);
  };
}, []);


  return (
    <>
      <Navbar />
      <h1 className="text-3xl font-bold">
        Pagina About ✏️
      </h1>
    </>
  );
}

export default About;