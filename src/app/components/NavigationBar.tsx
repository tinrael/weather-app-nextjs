import { MdMyLocation, MdOutlineLocationOn } from "react-icons/md";
import SearchBox from "./SearchBox";

export default function NavigationBar() {
  return (
    <nav className="flex justify-around items-center py-4 text-gray-400 bg-white shadow-sm">
      <h2 className="text-5xl">Weather</h2>
      <div className="flex items-center gap-2">
        <MdMyLocation className="text-3xl cursor-pointer hover:opacity-80" />
        <MdOutlineLocationOn className="text-3xl" />
        <p className="text-2xl">Kyiv, Ukraine</p>
        <SearchBox />
      </div>
    </nav>
  );
}
