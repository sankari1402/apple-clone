import Navbar from "./components/Navbar"
import Herosection from "./components/Herosection"
import Section from "./components/Section"
import Sliderimage from "./components/Sliderimage"
import Footer from "./components/Footer"

function App(){
  return(
    <div>
      <Navbar></Navbar>
      <Herosection></Herosection>
      <Section></Section>
      <Sliderimage></Sliderimage>
      <Footer></Footer>
    </div>
  )
}
export default App