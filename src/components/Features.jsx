const feature = { icon: '⚡', text: "Lightning fast" };
const feature2 = { icon: '🛡️', text: "Secure by default" };
const feature3 = { icon: '📊', text: "Smart analytics" };


function Features() {
    return(
        <section className="bg-white-50 shadow-sm py-10">
           <div className="font-serif ">
                <h3 className="flex justify-center text-2xl">
                    Everything you need
                </h3>
                <p className="text-center text-md">
                    Packed with powerful tools to superchange your workflow
                </p>
           </div>
           <div className="flex justify-center py-5">
                <div>
                    <span className="px-2">{feature.icon}</span>
                    <span className="text-md px-2 font-serif grid">Lightning fast</span>
                    <p className="text-sm px-2 tracking-tight">Optimized for speed so your users never wait around.</p>
                </div>
                <div>
                    <span className="px-2">{feature2.icon}</span>
                    <span className="text-md px-2 font-serif grid">Secure by default</span>
                    <p className="text-sm px-2 tracking-tight">Enterprise-grade security baked in from day one.</p>
                </div>
                <div>
                    <span className="px-2">{feature3.icon}</span>
                    <span className="text-md px-2 font-serif grid">Smart analytics</span>
                    <p className="text-sm px-2 tracking-tight">Understand your users with real-time dashboards.</p>
                </div>
           </div> 
        </section>
    )
}

export default Features