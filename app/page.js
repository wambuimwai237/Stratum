'use client';

import { useEffect, useState, useRef } from 'react';
import { User, Link, ArrowUpRight, CheckCircle2, Zap, Layout } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ContactUs from '../components/ContactUs';
import { HeroSection } from '@/components/HeroSection';
import StackedCards from '@/components/StackedCards';

const projects = [
    {
        title: 'Enwealth Self-Service Portal',
        tag: 'Product Management',
        description:
            'A sophisticated financial portal designed for seamless investment tracking and management.',
        image: '/assets/enwealth.png',
        bg: 'bg-[#1A1410]',
    },
    {
        title: 'Ark Real Estates',
        tag: 'Operations & Strategy',
        description:
            'Operational strategy and digital infrastructure for premium real estate management.',
        image: '/assets/ark.png',
        bg: 'bg-[#2A1A0E]',
    },
];

export default function Home() {
    const [scrollDir, setScrollDir] = useState('up');
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isContactOpen, setIsContactOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY;
            setScrollDir(y > lastScrollY && y > 100 ? 'down' : 'up');
            setLastScrollY(y);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    return (
        <main className="bg-bg text-cream min-h-screen overflow-x-hidden relative">

            {/* ── Playful Background Overlay (Noise + Grid) ── */}
            <div
                className="fixed inset-0 pointer-events-none opacity-[0.035] mix-blend-screen z-50"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
            />
            <div className="fixed inset-0 pointer-events-none opacity-5 -z-10" style={{ backgroundImage: 'radial-gradient(circle at center, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            {/* ── Header ── */}
            <header
                className={`fixed top-0 inset-x-0 h-20 flex items-center justify-between px-6 md:px-12 lg:px-16 z-50
          backdrop-blur-xl bg-black/50 border-b border-white/5
          transition-transform duration-500 ease-in-out
          ${scrollDir === 'down' ? '-translate-y-full' : 'translate-y-0'}`}
            >
                <span className="font-serif text-xl font-bold tracking-tight">Caroline W. Mwai</span>
                <nav className="hidden md:flex gap-10">
                    {['Work', 'Experience', 'Services'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-xs uppercase tracking-widest text-cream/50 hover:text-cream transition-colors"
                        >
                            {item}
                        </a>
                    ))}
                </nav>
                <button
                    onClick={() => setIsContactOpen(true)}
                    className="bg-terracotta text-white text-sm font-semibold px-6 py-2 md:py-2.5 rounded-full
            hover:-translate-y-0.5 hover:shadow-lg hover:shadow-terracotta/30 active:scale-95 transition-all"
                >
                    Contact Me
                </button>
            </header>

            {/* ── Hero ── */}
            <HeroSection />

            {/* ── Work — Stacked Sticky Cards ── */}
            <div id="work" className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 ">
                <h2 className="font-serif text-[clamp(2rem,5vw,4rem)] font-bold">Recent Work</h2>
            </div>
            <StackedCards projects={projects} useWindowScroll={true} />

            {/* ── Experience ── */}
            <section id="experience" className="py-16 mt-40 md:py-32 relative">
                <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 relative">

                        {/* Sticky "2024" Section */}
                        <div className="lg:w-1/3 relative">
                            <div className="sticky top-32 h-fit mb-12 lg:mb-0">
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.8 }}
                                >
                                    <h2 className="font-serif text-[clamp(2.5rem,5vw,4rem)] font-bold mb-4 text-cream">The Journey</h2>
                                    <p className="text-cream/50 leading-relaxed max-w-sm">A strategic climb focusing on operations, management, and leading teams to successful delivery.</p>
                                    <div className="mt-8 font-serif text-[8rem] xl:text-[10rem] font-black tracking-tighter leading-none bg-clip-text text-transparent bg-gradient-to-b from-nude/40 to-bg">
                                        2024
                                    </div>
                                </motion.div>
                            </div>
                        </div>

                        {/* Timeline UI */}
                        <div className="lg:w-2/3 relative">
                            <div className="absolute left-4 md:left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-terracotta via-white/10 to-transparent" />

                            <div className="flex flex-col gap-12 md:gap-16">
                                {[
                                    {
                                        year: 'Present', role: 'Founder & CEO', company: 'Stratum Solutions', highlight: true,
                                        desc: 'Leading the charge in operational systems and execution delivery for growth-focused businesses.'
                                    },
                                    { year: '2024', role: 'Project Manager', company: 'Enwealth & Ark Real Estates' },
                                    { year: '2024', role: 'Admin & IT Associate', company: 'Deveint Ltd' },
                                    { year: '2024', role: 'Intern', company: 'Deveint Ltd' },
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        transition={{ duration: 0.6, delay: i * 0.1 }}
                                        className="relative pl-12 md:pl-20 group"
                                    >
                                        {/* Dots on Timeline */}
                                        <div className={`absolute left-2.5 md:left-6 -translate-x-1/2 top-1 w-3 h-3 md:w-3.5 md:h-3.5 rounded-full border-2 
                      ${item.highlight ? 'bg-terracotta border-bg ring-4 ring-terracotta/20 scale-125' : 'bg-bg border-cream/30 group-hover:border-terracotta'} 
                      transition-all duration-300`}
                                        />

                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-8 mb-2 md:mb-1">
                                            <h3 className="font-serif text-2xl md:text-3xl font-bold group-hover:text-terracotta transition-colors">{item.role}</h3>
                                            <span className={`text-xs uppercase tracking-widest font-semibold px-3 py-1 rounded-full w-fit ${item.highlight ? 'bg-terracotta/20 text-terracotta' : 'bg-white/5 text-cream/50'}`}>
                                                {item.year}
                                            </span>
                                        </div>
                                        <p className="text-cream/50 mb-3 text-lg">{item.company}</p>
                                        {item.desc && <p className="text-cream/60 leading-relaxed max-w-xl">{item.desc}</p>}
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ── Services ── */}
            <section id="services" className="py-16 md:py-32 relative">
                <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
                    <div className="text-center md:text-left mb-16 md:mb-20">
                        <h2 className="font-serif text-[clamp(2.5rem,5vw,4rem)] font-bold mb-4">Core Services</h2>
                        <p className="text-cream/50 max-w-lg mx-auto md:mx-0">Delivering structural integrity and reliable execution for complex business operations.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                        {/* Service 1 */}
                        <motion.div
                            whileHover={{ y: -8 }}
                            transition={{ type: "spring", bounce: 0.4 }}
                            className="group relative p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-[#141210] border border-white/5 hover:border-terracotta/30 transition-colors"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-nude/10 rounded-full blur-[80px] group-hover:opacity-100 opacity-0 transition-opacity duration-700" />
                            <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-nude mb-8 group-hover:scale-110 group-hover:bg-nude/20 transition-all duration-500">
                                <Layout size={24} />
                            </div>
                            <h3 className="font-serif text-3xl font-bold mb-4 group-hover:text-cream transition-colors text-cream/90">Operational Systems</h3>
                            <p className="text-cream/50 leading-relaxed text-lg">
                                Implementing intelligent, structured workflows that scale with your business while maintaining a frictionless and premium feel.
                            </p>
                        </motion.div>

                        {/* Service 2 */}
                        <motion.div
                            whileHover={{ y: -8 }}
                            transition={{ type: "spring", bounce: 0.4 }}
                            className="group relative p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-gradient-to-br from-terracotta/10 to-[#141210] border border-terracotta/20 hover:border-terracotta/50 transition-colors"
                        >
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-terracotta/20 rounded-full blur-[80px] group-hover:opacity-100 opacity-50 transition-opacity duration-700" />
                            <div className="w-14 h-14 rounded-full bg-terracotta/20 flex items-center justify-center text-terracotta mb-8 group-hover:scale-110 group-hover:bg-terracotta group-hover:text-white transition-all duration-500">
                                <Zap size={24} strokeWidth={2.5} />
                            </div>
                            <h3 className="font-serif text-3xl font-bold mb-4 text-white">Execution & Delivery</h3>
                            <p className="text-white/70 leading-relaxed text-lg">
                                Ensuring complex projects are delivered strictly on time, within scope, and constantly exceeding quality expectations.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── Footer / Contact Card ── */}
            <footer className="pt-8 pb-4 md:pt-16 px-4 md:px-8 max-w-[1500px] mx-auto z-10 relative">
                <div className="bg-[#1E1916] border border-white/8 rounded-[2.5rem] md:rounded-[4rem] px-8 py-20 md:px-16 md:py-32 relative overflow-hidden flex flex-col items-center text-center">

                    {/* Footer BG Effects */}
                    <div className="absolute -top-[50%] left-[50%] -translate-x-[50%] w-[600px] h-[600px] bg-terracotta/5 rounded-full blur-[120px] pointer-events-none" />

                    <h2 className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-[1.1] mb-12 max-w-4xl relative z-10 text-white">
                        Let's build something premium.
                    </h2>

                    <button
                        onClick={() => setIsContactOpen(true)}
                        className="relative z-10 group bg-terracotta text-white font-semibold text-lg px-12 py-5 rounded-full
              hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(196,132,90,0.3)] active:scale-95 transition-all flex items-center gap-3"
                    >
                        Talk to me <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>

                    <div className="w-full mt-32 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 opacity-40 text-sm relative z-10">
                        <span>© 2024 Caroline Wambui Mwai. All rights reserved.</span>
                        <div className="flex gap-6">
                            <span className="hover:text-white cursor-pointer transition-colors flex items-center gap-2"><User size={16} /> LinkedIn</span>
                            <span className="hover:text-white cursor-pointer transition-colors flex items-center gap-2"><Link size={16} /> Twitter</span>
                        </div>
                    </div>
                </div>
            </footer>

            {/* ── Contact Us Modal ── */}
            <ContactUs isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

        </main>
    );
}

/* ── Stacked Project Card Component ── */
function ProjectCard({ project, index, total }) {
    const container = useRef(null);

    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start start', 'end start'],
    });

    const scale = useTransform(scrollYProgress, [0, 1], [1, 0.87]);
    const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0]);

    // For responsive margins: on mobile use 15vh gap, on desktop use 35vh gap
    return (
        <div
            ref={container}
            className={`sticky top-20 md:top-24 h-[85vh] md:h-screen flex items-center justify-center px-4 md:px-8`}
            style={{
                marginBottom: index < total - 1 ? '15vh' : 0,
                zIndex: index + 10
            }}
        >
            <motion.div
                className={`relative w-full max-w-7xl h-[75vh] md:h-[80vh] rounded-[2rem] md:rounded-[3rem] overflow-hidden
          flex flex-col justify-end p-8 md:p-16 text-white
          shadow-[0_20px_50px_rgba(0,0,0,0.4)] md:shadow-[0_30px_100px_rgba(0,0,0,0.5)] ${project.bg}`}
                style={{ scale, opacity }}
            >
                {/* Background image */}
                <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-40 md:opacity-50"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                {/* Content */}
                <div className="relative z-10">
                    <span className="text-[0.6rem] md:text-xs uppercase tracking-[0.25em] text-terracotta font-semibold block mb-3 md:mb-4">
                        {project.tag}
                    </span>
                    <h3 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">{project.title}</h3>
                    <p className="text-white/70 max-w-lg mb-6 md:mb-8 text-base md:text-lg leading-relaxed">{project.description}</p>
                    <a
                        href="#"
                        className="inline-flex items-center gap-2 text-xs md:text-sm uppercase tracking-widest
              bg-white/10 hover:bg-white border border-white/20 hover:border-white text-white hover:text-black
              px-6 py-3 rounded-full transition-all duration-300"
                    >
                        View Project <ArrowUpRight size={16} />
                    </a>
                </div>
            </motion.div>
        </div>
    );
}
