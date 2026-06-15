export default function Features() {
    return (
        <section id="features" className="py-12 bg-light">
            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}
                <div className="text-center mb-16">
                    <h2 className="mt-4 text-4xl md:text-5xl font-black text-dark">
                        Intelligent Solutions
                    </h2>

                    <p className="mt-6 max-w-2xl mx-auto text-gray-600 text-lg">
                        Combining AI, Robotics, Automation, and Software
                        Engineering to create future-ready technology.
                    </p>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

                    {/* Large */}
                    <div className="md:col-span-2 md:row-span-2 bg-dark rounded-3xl p-8 text-white relative overflow-hidden">

                        <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 blur-3xl rounded-full"></div>

                        <span className="text-accent uppercase text-xs tracking-widest">
                            Artificial Intelligence
                        </span>

                        <h3 className="mt-4 text-3xl font-black">
                            Smarter Systems.
                            <br />
                            Better Decisions.
                        </h3>

                        <p className="mt-6 text-gray-300 leading-7">
                            AI-powered automation, predictive analytics,
                            machine learning models, and intelligent business
                            solutions designed for growth.
                        </p>

                    </div>

                    {/* Card 2 */}
                    <div className="bg-white border border-gray-200 rounded-3xl p-6">
                        <h3 className="text-xl font-bold text-dark">
                            Robotics
                        </h3>

                        <p className="mt-3 text-gray-600">
                            Intelligent robotic systems and automation solutions.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-accent text-white rounded-3xl p-6">
                        <h3 className="text-xl font-bold">
                            Automation
                        </h3>

                        <p className="mt-3 text-white/80">
                            Reduce manual work and improve efficiency.
                        </p>
                    </div>

                    {/* Card 4 */}
                    <div className="bg-white border border-gray-200 rounded-3xl p-6">
                        <h3 className="text-xl font-bold text-dark">
                            Mobile Apps
                        </h3>

                        <p className="mt-3 text-gray-600">
                            Android & iOS applications built for scale.
                        </p>
                    </div>

                    {/* Wide */}
                    <div className="md:col-span-2 bg-white border border-gray-200 rounded-3xl p-8">
                        <h3 className="text-2xl font-bold text-dark">
                            Modern Software Engineering
                        </h3>

                        <p className="mt-4 text-gray-600 leading-7">
                            Enterprise platforms, APIs, cloud infrastructure,
                            web applications, and scalable digital products
                            engineered for long-term success.
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
}