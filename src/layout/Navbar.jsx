import { Link } from "react-router";

function Navbar(){
    return(
        <nav className="bg-slate-200">
            <ul className="flex gap-2">
                <li><Link to="/pulseiras">Pulseiras</Link></li>
                <li><Link to="/brincos">Brincos</Link></li>
                <li><Link to="/correntes">Correntes</Link></li>
                <li><Link to="/pingentes">Pingentes</Link></li>
                <li><Link to="/aneis">Anéis</Link></li>
            </ul>
        </nav>
    );
}
export default Navbar;