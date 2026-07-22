export default function About() {
    return (
        <section
            id="about"
            className="py-12 bg-gradient-to-b from-light to-white"
        >
            <div className="max-w-7xl mx-auto px-1">

                {/* Heading */}
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="mt-6 text-4xl md:text-5xl font-black text-dark">
                        Innovating the Future with
                        <span className="text-accent"> AI & Robotics</span>
                    </h2>

                    <div className="w-24 h-1 bg-accent mx-auto mt-6 rounded-full"></div>

                    <p className="mt-8 text-gray-600 text-lg leading-relaxed">
                        Kainova Robotics & AI Solutions Private Limited is a Software company dedicated to
                        creating intelligent Software solutions through Artificial Intelligence,
                        Robotics, Automation, and Modern Software Engineering.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 mt-16 items-center">

                    <div>
                        <h3 className="text-3xl font-bold text-dark mb-6">
                            Building Smart Technology For Real-World Problems
                        </h3>

                        <p className="text-gray-600 leading-relaxed mb-5">
                            We help businesses accelerate growth through innovative
                            software solutions, AI-powered systems, intelligent
                            automation, and robotic technologies.
                        </p>

                        <p className="text-gray-600 leading-relaxed mb-5">
                            Our team combines engineering expertise with cutting-edge
                            research to design scalable products that improve efficiency,
                            reduce operational costs, and unlock new opportunities.
                        </p>

                        <p className="text-gray-600 leading-relaxed">
                            From enterprise software and mobile applications to AI
                            integrations and robotics solutions, Kainova transforms
                            ideas into impactful digital experiences.
                        </p>
                    </div>

                    <div className="grid gap-5">

                        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition">
                            <h4 className="text-accent font-bold text-xl mb-2">
                                Artificial Intelligence
                            </h4>
                            <p className="text-gray-600">
                                Smart AI systems, automation workflows, predictive
                                analytics, and intelligent decision-making solutions.
                            </p>
                        </div>

                        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition">
                            <h4 className="text-accent font-bold text-xl mb-2">
                                Robotics & Automation
                            </h4>
                            <p className="text-gray-600">
                                Advanced robotics integration and automation systems
                                designed to streamline operations and increase efficiency.
                            </p>
                        </div>

                        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition">
                            <h4 className="text-accent font-bold text-xl mb-2">
                                Software Engineering
                            </h4>
                            <p className="text-gray-600">
                                Web applications, enterprise platforms, cloud solutions,
                                APIs, and scalable backend architectures.
                            </p>
                        </div>

                    </div>

                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">

                    <div className="text-center">
                        <h3 className="text-4xl font-black text-accent">50+</h3>
                        <p className="text-gray-500 mt-2">Projects Delivered</p>
                    </div>

                    <div className="text-center">
                        <h3 className="text-4xl font-black text-accent">20+</h3>
                        <p className="text-gray-500 mt-2">AI Solutions</p>
                    </div>

                    <div className="text-center">
                        <h3 className="text-4xl font-black text-accent">100%</h3>
                        <p className="text-gray-500 mt-2">Client Satisfaction</p>
                    </div>

                    <div className="text-center">
                        <h3 className="text-4xl font-black text-accent">24/7</h3>
                        <p className="text-gray-500 mt-2">Support & Innovation</p>
                    </div>

                </div>

            </div>
        </section>
    );
}