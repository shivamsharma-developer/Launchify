

function Footer() {
    return(
        <footer className="flex justify-between bottom-0 items-center bg-stone-600 px-8 py-4 shadow-sm">
            <span className="text-md text-white ">⚡ Launchify</span>
            <div className="flex gap-10 ">
                 <a href="#Privacy" className="text-stone-400 hover:text-white transition">Privacy</a>
                 <a href="#Terms" className="text-stone-400 hover:text-white transition">Term</a>
                 <a href="#Contact" className="text-stone-400 hover:text-white transition">Contact</a>
            </div>
           <span className="text-sm">© 2026 Launchify</span>

        </footer>
    )
}

export default Footer