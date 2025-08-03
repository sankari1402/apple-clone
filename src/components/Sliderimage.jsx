import one from "../assets/image/sliderimage1.webp"
import two from "../assets/image/sliderimage2.webp"
import three from "../assets/image/sliderimage3.webp"
import four from "../assets/image/tv.png"
function Sliderimage(){
    return(
        <div>
            <div className="overflow-x-auto scroll-smooth whitespace-nowrap " style={{scrollbarWidth:"none"}}>
      <div className="flex gap-5 px-5 py-8 w-max">
        {/* Movie 1 */}
        <div className="relative min-w-[500px]">
          <img src={one} alt="The Instigators" className="rounded-xl" />
          <div className="absolute bottom-44 ml-96">
            <h1 className="text-8xl">SHRINIKiNG</h1>
            <button className="bg-black text-white text-xl px-3 py-1 rounded-full ">Stream now</button>
            <p className="text-4xl"><span className="font-bold">Action</span>.Comedy.Getting together</p>
          </div>
          <img src={four} className="absolute bottom-4 right-4  h-14 rounded-2xl" alt="Apple TV+" />
        </div>
     
        
        <div className="relative min-w-[500px]">
          <img src={two} alt="Fountain of Youth" className="rounded-xl" />
          <div className="absolute bottom-64">
            <h1 className="text-8xl ml-10 ">SILO</h1>
            <p className="text-4xl mt-4 ml-10">Sci-Fi The truth will surface</p>
        <button className="bg-black text-white text-lg px-3 py-1 rounded-full  top-6 mt-4 ml-10">Stream now</button>
            
          </div>
          <img src={four} className="absolute bottom-4 right-4 h-14 rounded-2xl" alt="Apple TV+" />
        </div>
        <div className="relative min-w-[500px]">
          <img src={three} alt="Fountain of Youth" className="rounded-xl" />
          <div className="absolute bottom-64">
            <h1 className="text-5xl ml-10 text-blue-700 ">THE STUDIO</h1>
            <p className="text-4xl mt-4 ml-10">Comedy.Setu <br></br>Rogen into <br></br>the wild</p>
        <button className="bg-black text-white text-lg px-3 py-1 rounded-full  top-6 mt-4 ml-10">Stream now</button>
            
          </div>
          <img src={four} className="absolute bottom-4 right-4 h-14 rounded-2xl" alt="Apple TV+" />
        </div>

        
      </div>
        </div>
        </div>
    )
}
export default Sliderimage