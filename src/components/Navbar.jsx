function Navbar() {
    return(
        <nav className="flex justify-between top-0 items-center bg-cyan-400 px-8 py-4 shadow-sm">
            <span className="text-xl text-purple-700 font-bold text-white">⚡ Launchify</span>
            <div className="flex gap-10 ">
                 <a href="#features" className="text-stone-500 hover:text-white transition">Features</a>
                 <a href="#testimonials" className="text-stone-500 hover:text-white transition">Reviews</a>
                 <a href="#pricing" className="text-stone-500 hover:text-white transition">Pricing</a>
             </div>
             <button className="border-2 text-cyan-400 px-4 py-1.5 rounded-md hover:bg-stone-500 text-white">Get Started</button>
        </nav>
    )
}

export default Navbar