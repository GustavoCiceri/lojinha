import Navbar from "./Navbar";

function Header() {
    return(
        <div className="bg-slate-400 flex flex-col gap-2 h-[100px]">
            <h1 className="text-3xl text-center m-5 tracking-widest">MaryLuh</h1>
            <Navbar />
        </div>
    )
}
export default Header;