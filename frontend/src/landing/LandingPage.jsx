import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Features from "./Features";
import Product from "./Product";
import Ai from "./Ai";
import Careers from "./Careers";
import Footer from "./Footer";

export default function LandingPage() {
    return (
        <>
            <Navbar />
            <Hero />
            <About />
            <Features />
            {/* <Product /> */}
            <Ai />
            <Careers />
            <Footer />
        </>
    )
}