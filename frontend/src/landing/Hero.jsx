export default function Hero() {
    return (
        <section className="min-h-screen flex items-center bg-dark text-light overflow-hidden">

            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

                <div>

                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-accent text-[11px] uppercase tracking-widest mb-6">
                        AI • Robotics • Software • Automation
                    </div>

                    <h1 className="text-4xl md:text-6xl font-black leading-tight">
                        Building Intelligent Systems for the{" "}
                        <span className="text-accent">Future</span>
                    </h1>

                    <p className="mt-6 text-light/70 text-sm md:text-base leading-relaxed max-w-xl">
                        We design AI solutions, robotics systems, and scalable software that help businesses
                        automate processes, improve efficiency, and innovate faster.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-8">
                        <a
                            href="#services"
                            className="px-6 py-3 rounded-xl bg-accent text-light text-xs font-bold uppercase tracking-widest hover:bg-primary transition"
                        >
                            Explore Services
                        </a>

                        <a
                            href="#contact"
                            className="px-6 py-3 rounded-xl border border-accent text-accent text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-light transition"
                        >
                            Contact Us
                        </a>
                    </div>

                    <div className="grid grid-cols-3 gap-6 mt-10 text-center">
                        <div>
                            <h3 className="text-2xl font-bold text-accent">50+</h3>
                            <p className="text-xs uppercase text-light/60">Projects</p>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold text-accent">20+</h3>
                            <p className="text-xs uppercase text-light/60">AI Models</p>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold text-accent">100%</h3>
                            <p className="text-xs uppercase text-light/60">Success</p>
                        </div>
                    </div>
                </div>

                <div className="hidden md:flex justify-center items-center relative">

                    <div className="relative w-[340px] h-[340px]">

                        <div className="absolute inset-0 rounded-full bg-accent/20 blur-3xl"></div>

                        <div className="relative w-full h-full rounded-full border border-accent/30 bg-primary/5 backdrop-blur-xl flex items-center justify-center">

                            <div className="w-[180px] h-[180px] rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center">

                                <div className="w-6 h-6 rounded-full bg-accent animate-pulse"></div>

                            </div>
                        </div>

                        <div className="absolute top-10 left-0 w-24 h-[2px] bg-accent/40"></div>
                        <div className="absolute bottom-14 right-0 w-32 h-[2px] bg-accent/40"></div>
                        <div className="absolute top-1/2 -right-6 w-20 h-[2px] bg-light/30"></div>

                    </div>

                    <div className="absolute bottom-0 text-center">
                        <p className="text-xs uppercase tracking-widest text-light/60">
                            Neural AI System • Active Processing
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
}