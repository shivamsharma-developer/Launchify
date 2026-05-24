const r1 = {name: 'Arjun Kumar', role: 'Founder,DevCo',initials: 'AK', color: 'bg-purple-100 text-purple-600'}
const r2 = {name: 'Priya Sharma', role: 'CTO, Buildfast',initials: 'PS', color: 'bg-green-100 text-green-600'}


function Testimonials() {
    return(
        <section className="bg-sky-50">
            <h3 className="text-center text-2xl py-5 font-serif">
                Loved by makers
            </h3>
            <div className="flex justify-center px-10 gap-5 py-5">
                <div className="border-transparant w-fit rounded-xl py-2 bg-white ">
                    <div className="text-yellow-500 font px-2">★★★★★ </div>
                    <p className="italic text-sm tracking-tight px-2">"This tool changed how our team ships prducts. Absolutely love it!"</p>
                    <div className="flex px-2 py-2">
                         <div className={`${r1.color} w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm`}>{r1.initials} </div>
                         <div className=" font-small leading-tight">
                             <p className="px-2 ">{r1.name}</p>
                             <p className="grid px-2 text-sm  ">{r1.role}</p>
                         </div>
                    </div>
                </div>
                <div className="border-transparant w-fit rounded-xl py-2 bg-white ">
                    <div className="text-yellow-500 px-2">★★★★★ </div>
                    <p className="italic text-sm tracking-tight px-2">"Went from idea to launch in 2 weeks. Couldn't have done it without this."</p>
                <div className="flex px-2 py-2">
                         <div className={`${r2.color} w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm`}>{r2.initials} </div>
                         <div className=" font-small leading-tight">
                             <p className="px-2 ">{r2.name}</p>
                             <p className="grid px-2 text-sm  ">{r2.role}</p>
                         </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Testimonials