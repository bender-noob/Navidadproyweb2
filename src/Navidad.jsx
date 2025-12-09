import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";
import Content from "./Content.jsx";

function Navidad() {
    return (
        <div className="cuerpo">
            <div className="navegacion"><Navbar></Navbar></div>
            <div className="menuizq"><Sidebar></Sidebar></div>
            <div className="contenido"><Content></Content>
            </div>
            <div className="footpag">
                <h3>2025 Proyecto Navideño — Con espíritu festivo 🎅✨</h3>
                <h2>JOSUE DANIEL QUIROGA MENDOZA</h2>
            </div>
        </div>
    );
}
export default Navidad;