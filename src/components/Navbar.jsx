import MenuResponsivo from "./MenuResponsivo";
import { useState } from "react";
import { MdMenu } from "react-icons/md";
import { FaBreadSlice } from "react-icons/fa";
import { FiSearch, FiShoppingCart } from "react-icons/fi";

function Navbar() {

const [abierto, setAbierto] = useState(false);

  return (
  <>
    <nav className="bg-yellow-200">
      <div className="container flex justify-between items-center py-6 mx-auto px-4">

        {/* Logo + titulo */}
        <div className="flex items-center gap-2 font-bold">
          <FaBreadSlice className="text-orange-600 text-2xl"/>
          <h1 className="text-xl md:text-2xl">La Casa del Baguette</h1>
        </div>

        {/* Menu desktop */}
        <ul className="hidden md:flex gap-8 font-bold">
          <li>Inicio</li>
          <li>Pedidos</li>
          <li>Acerca de</li>
        </ul>

        {/* Iconos desktop */}
        <div className="hidden md:flex items-center gap-6">

          <FiSearch className="text-xl cursor-pointer"/>

          <FiShoppingCart className="text-xl cursor-pointer"/>

          <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition">
            Ingresar
          </button>

        </div>

        {/* Menu movil */}
        <div className="flex md:hidden items-center gap-4">

          <FiShoppingCart className="text-xl"/>

          <MdMenu
            onClick={() => setAbierto(!abierto)}
            className="text-4xl cursor-pointer"
          />

        </div>

      </div>
    </nav>

    <MenuResponsivo abierto={abierto} />
  </>
);
}

export default Navbar;