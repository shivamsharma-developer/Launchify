


function Hero() {
    return(
        <section className="py-12 text-center bg-blue-50">
            <span className="inline-block px-5 py-2 border rounded-full text-sm w-fit mb-4 bg-blue-100 text-cyan-600">
                🚀Now in Public Beta
            </span>
            <h1 className="text-3xl font-serif ">
                Build beautiful products <br/>faster than ever
            </h1>
            <p className="text-sm text-gray-500 mb-4">
                The all-in-one platform to design, build, and ship your next big <br></br> iden without the complexity.
            </p>   
            <div className="flex justify-center gap-4">
                <button className="justify-center text-black border-2 px-4 py-1.5 rounded-md hover:bg-blue-500  ">
                Start for free
                 </button>
                 <button className=" justify-center  text-black border-2 px-4 py-1.5 rounded-md hover:bg-blue-500   ">
                See how it works
                </button>
            </div>
        </section>
    )
}

export default Hero