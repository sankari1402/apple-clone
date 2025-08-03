import one from "../assets/image/apple.png";
import two from "../assets/image/search.png";
import three from "../assets/image/parcel.png";

const navLinks = [
  { label: <img src={one} className="h-5 w-5" />, href: "#" },
  { label: "Store", href: "#" },
  { label: "Mac", href: "#" },
  { label: "iPad", href: "#" },
  { label: "iPhone", href: "#" },
  { label: "Watch", href: "#" },
  { label: "AirPods", href: "#" },
  { label: "TV & Home", href: "#" },
  { label: "Entertainment", href: "#" },
  { label: "Accessories", href: "#" },
  { label: "Support", href: "#" },
  { label: <img src={two} className="h-5 w-5" />, href: "#" },
  { label: <img src={three} className="h-5 w-5" />, href: "#" },
];

function Navbar() {
  return (
    
    <nav  className=" sticky top-0 z-50 bg-white shadow ">
      <div>
        <ul className="flex justify-center p-5 text-sm sm:flex gap-2 md:gap-10  ">
          {navLinks.map((item, index) => (
            <li key={index}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </div>
      
    
    </nav>


    
  );
}

export default Navbar;
