export default function Footer() {
    return (
        <footer className="bg-dark text-white pt-20 pb-8">

            <div className="max-w-7xl mx-auto px-6">

                {/* Top */}
                <div className="flex flex-col md:flex-row justify-between gap-12 pb-12 border-b border-white/10">

                    {/* Brand */}
                    <div className="max-w-md">
                        <h2 className="text-3xl font-black">
                            Kainova
                        </h2>

                        <p className="mt-4 text-gray-400 leading-7">
                            Building intelligent solutions through Artificial
                            Intelligence, Robotics, Automation, and Modern
                            Software Engineering.
                        </p>
                    </div>

                    {/* Links */}
                    <div className="flex gap-16">

                        <div>
                            <h3 className="text-white font-semibold mb-4">
                                Company
                            </h3>

                            <ul className="space-y-3 text-gray-400">
                                <li>
                                    <a href="#about" className="hover:text-primary transition">
                                        About
                                    </a>
                                </li>

                                <li>
                                    <a href="#services" className="hover:text-primary transition">
                                        Services
                                    </a>
                                </li>

                                <li>
                                    <a href="#careers" className="hover:text-primary transition">
                                        Careers
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-white font-semibold mb-4">
                                Contact
                            </h3>

                            <ul className="space-y-3 text-gray-400">
                                <li>info@kainova.in</li>
                                {/* <li>+91 9288049645</li> */}
                                <li>India</li>
                            </ul>
                        </div>

                    </div>

                </div>

                {/* Middle Marquee */}
                <div className="py-10 overflow-hidden border-b border-white/10">

                    <div className="flex flex-wrap justify-center gap-6 text-white/20 font-black text-xl md:text-3xl">
                        <span>•</span>
                        <span>SOFTWARE</span>

                        <span>•</span>
                        <span>AI</span>

                        <span>•</span>
                        <span>ROBOTICS</span>

                        <span>•</span>
                        <span>AUTOMATION</span>

                        <span>•</span>
                        <span>MACHINE LEARNING</span>




                    </div>

                </div>

                {/* Bottom */}
                <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

                    <p className="text-gray-500 text-sm">
                        Copyright © {new Date().getFullYear()} Kainova Robotics & AI Solutions Private Limited.
                        All Rights Reserved.
                    </p>

                    <div className="flex gap-6 text-gray-500 text-sm">
                        <a href="#" className="hover:text-primary transition">
                            Privacy Policy
                        </a>

                        <a href="#" className="hover:text-primary transition">
                            Terms of Service
                        </a>
                    </div>

                </div>

            </div>

        </footer>
    );
}