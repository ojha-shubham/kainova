export default function Careers() {
    const roles = [
        "AI Engineer",
        "Machine Learning",
        "Robotics",
        "DevOps",
        "Backend",
        "Computer Vision",
        "NLP",
        "Automation",
        "Research",
        "Full Stack",
        "Data Science",
        "Cloud",
    ];

    return (
        <section id="careers" className="py-12 bg-light">

            <div className="max-w-6xl mx-auto px-6 text-center">

                <h2 className="text-5xl md:text-6xl font-black text-dark">
                    Careers
                </h2>

                <p className="mt-5 text-gray-500 max-w-xl mx-auto">
                    Join the minds shaping the future of AI & Robotics.
                </p>

                <div className="mt-16 flex flex-wrap justify-center gap-4">

                    {roles.map((role, index) => (
                        <div
                            key={index}
                            className="px-6 py-3 rounded-full bg-white border border-gray-200 text-dark font-semibold hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 cursor-pointer"
                        >
                            {role}
                        </div>
                    ))}

                </div>

                <div className="mt-20">
                    <h3 className="text-3xl md:text-5xl font-black text-dark leading-tight">
                        Not Looking For Employees.
                        <br />
                        <span className="text-accent">
                            Looking For Builders.
                        </span>
                    </h3>
                </div>

                <button className="mt-12 px-8 py-4 rounded-2xl bg-accent text-white font-semibold hover:bg-orange-600 transition">
                    Join Kainova
                </button>

            </div>

        </section>
    );
}