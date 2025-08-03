import one from "../assets/image/ipad.jpg"
import two from "../assets/image/watch.jpg"
import three from "../assets/image/mac-for student.jpg"
import four from "../assets/image/airpods.jpg"
import five from "../assets/image/mac book.jpg"
import six from  "../assets/image/esstimate.jpg"
function Section(){
    return(
     <div className="  md:grid grid-cols-2 mt-6 sm:flex flex-wrap">
        <section className="bg-black text-center mt-5 p-5 ml-3">
            <h1 className="text-5xl text-white font-bold mt-3">ipad pro</h1>
            <h2 className="text-3xl text-white mt-3">Unbelievably thin.incredibly powerful.</h2>
            <button className="text-white text-xl bg-blue-700 px-4 py-2  mt-3 mr-10 rounded-full">Learn more</button>
            <button className="text-blue-700 px-4 py-2  mt-3 mr-10 rounded-full border border-blue-700">Buy</button>
            <img src={one}></img>
        </section>
        <section className=" text-center mt-5 p-5 ml-3 bg-slate-50">
            <h1 className="text-5xl text-black font-bold mt-2">WATCH</h1>
            <h2 className="text-2xl text-black mt-2">Series 10</h2>
            <p className="text-2xl text-black mt-2">Thinstant clasic</p>
            <button className="text-white text-xl bg-blue-700 px-4 py-2  mt-3 mr-10 rounded-full">Learn more</button>
            <button className="text-blue-700 px-4 py-2  mt-3 mr-10 rounded-full border border-blue-700">Buy</button>
            <img src={two}></img>
        </section>
        <section className="mt-3 ml-3 relative">
            <img src={three}></img>
            <button className="text-black bg-white rounded-full px-3 py-2 absolute bottom-5 right-64">Learn more</button>
        </section>
        <section className="relative">
            <div>
                <div>
                <img className="h-[108vh] mt-3 ml-3 " src={four}></img>
                </div>
                <div className="absolute left-44 bottom-9 ">
                   <h1 className="text-5xl text-white font-bold mt-3">Airpods 4</h1>
            <h2 className="text-3xl text-white mt-3">iconic Now Supersonic</h2>
            <h2 className="text-3xl text-white mt-3">Available with Active Noise collation</h2>
            <button className="text-white text-xl bg-blue-700 px-4 py-2  mt-3 mr-10 rounded-full">Learn more</button>
            <button className="text-blue-700 px-4 py-2  mt-3 mr-10 rounded-full border border-blue-700">Buy</button>
                </div>
            </div>
            
        </section>
        <section className="bg-black ml-3 mt-3 text-center">
            <div>
                <h1 className="text-5xl text-white font-bold mt-3">MacBook Pro</h1>
            <h2 className="text-3xl text-white mt-3">A Work of Smart</h2>
            <button className="text-white text-xl bg-blue-700 px-4 py-2  mt-3 mr-10 rounded-full">Learn more</button>
            <button className="text-blue-700 px-4 py-2  mt-3 mr-10 rounded-full border border-blue-700">Buy</button>
            <img src={five}></img>
            <h2 className="text-3xl text-blue-700 mt-3">Built for apple intelligence</h2>
            </div>
        </section>
        <section className="relative ml-3 mt-3">
            <div>
                <img src={six}></img>
            </div>
            <div className="text-center absolute top-0 ml-40 p-5">
                <h1 className="text-4xl ">Trade In</h1>
                <h2 className="text-3xl mt-2">Upgrade & save It's that easy</h2>
                <button className="text-xl bg-blue-700 px-3 py-1 rounded-full mt-2">Get your estimate</button>
            </div>
        </section>
     </div>
    
    )
}
export default Section 