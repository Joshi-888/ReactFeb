// functional component
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Homeclass from "./Classcomponents/Homeclass";
import Aboutclass from "./Classcomponents/Aboutclass";
import Greeting from "./Greeting";


function App() {
  let name = "Vadiraj";
  let age = 22;
  return(
    <>
      <h1>Hello Everyone welcome to react</h1>
      <h5>Bye, Thank you for Today</h5>
      <p>i got it BITCH!!!!</p>
      <Home/>
      <Homeclass />
      <About/>
      <Aboutclass />
      <Contact />
      <Greeting fn = {name} age = {age} favcolor="Crimson"/>
    </>
  );
}

export default App;