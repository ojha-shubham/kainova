export default function Ai() {
    const items = [
        "Machine Learning",
        "Natural Language Processing",
        "Computer Vision",
        "Predictive Analytics",
        "AI Automation",
        "Generative AI",
    ];

    return (
        <section id="ai" className="py-12 bg-light">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center">
                    <h2 className="mt-4 text-5xl md:text-5xl font-black text-dark">
                        AI Solutions
                    </h2>

                    <p className="mt-6 max-w-2xl mx-auto text-gray-600 text-lg">
                        Intelligent systems designed to automate,
                        analyze, and accelerate business growth.
                    </p>
                </div>

                <div className="mt-20 border-t border-gray-200">
                    {items.map((item, index) => (
                        <div
                            key={index}
                            className="flex justify-between items-center py-8 border-b border-gray-200 group cursor-pointer"
                        >
                            <h3 className="text-2xl md:text-4xl font-bold text-dark group-hover:text-primary transition">
                                {item}
                            </h3>

                            <span className="text-primary text-3xl">
                                →
                            </span>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}