import React from 'react';
import { motion } from 'framer-motion';
import { Play, Aperture, Tv, Mic, Camera, MapPin } from 'lucide-react';

export default function PetsetTisicStudio() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-neutral-800 selection:text-white">
      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black z-10" />
          <img 
            src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop" 
            alt="Pětset tisíc Studio Background" 
            className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow"
          />
        </div>
        
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-20"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-500 drop-shadow-2xl">
              Pětset tisíc
            </h1>
          </motion.div>
          <p className="text-xl md:text-3xl text-neutral-400 font-light tracking-wide mb-10">
            Rozhovory z Liberce.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="group relative px-8 py-4 bg-white text-black rounded-full font-medium tracking-wide overflow-hidden transition-transform hover:scale-105">
              <span className="relative z-10 flex items-center gap-2">
                <Play className="w-5 h-5 fill-black" /> Poslední epizoda
              </span>
            </button>
            <button className="px-8 py-4 bg-neutral-900/50 backdrop-blur-md border border-neutral-800 text-white rounded-full font-medium tracking-wide hover:bg-neutral-800 transition-colors flex items-center gap-2">
              <Tv className="w-5 h-5" /> Náš YouTube
            </button>
          </div>
        </motion.div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section className="py-32 px-6 bg-gradient-to-b from-black to-neutral-950">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="max-w-3xl mx-auto text-center"
        >
          <Mic className="w-12 h-12 mx-auto text-neutral-600 mb-8" />
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-8">
            Nejen podcast. <br/><span className="text-neutral-500">Filmový zážitek.</span>
          </h2>
          <p className="text-lg md:text-xl text-neutral-400 leading-relaxed font-light">
            Jsme liberecké studio, které dává prostor fascinujícím příběhům, tvůrcům a osobnostem. 
            Naším cílem není jen zaznamenat zvuk, ale zachytit surovou emoci a vizuální estetiku. 
            Vytvořili jsme prostředí, kde se design potkává s intimitou hlubokého rozhovoru. 
            Místo, kde chceš sdílet svůj příběh.
          </p>
        </motion.div>
      </section>

      {/* 3. FEATURED EPISODES SECTION */}
      <section className="py-24 px-6 bg-neutral-950">
        <div className="max-w-7xl mx-auto">
          <motion.h3 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="text-2xl md:text-4xl font-semibold mb-16 tracking-tight flex items-center gap-4"
          >
            Vybrané epizody
            <div className="h-[1px] flex-1 bg-gradient-to-r from-neutral-800 to-transparent"></div>
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Video 1 */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="group relative rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800/50 hover:border-neutral-600 transition-colors">
              <div className="aspect-video relative overflow-hidden">
                <iframe 
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/EBKQwJ1Q6Pg?controls=1&rel=0&modestbranding=1" 
                  title="Pětset tisíc - Epizoda 1"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-medium mb-2 group-hover:text-neutral-300 transition-colors">První video</h4>
                <p className="text-sm text-neutral-500">Fascinující náhled do mysli hosta přímo z našeho libereckého studia.</p>
              </div>
            </motion.div>

            {/* Video 2 */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.2 }} className="group relative rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800/50 hover:border-neutral-600 transition-colors">
              <div className="aspect-video relative overflow-hidden">
                <iframe 
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/MLPdHcNQV0E?controls=1&rel=0&modestbranding=1" 
                  title="Pětset tisíc - Epizoda 2"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-medium mb-2 group-hover:text-neutral-300 transition-colors">Rozhovory z Liberecka</h4>
                <p className="text-sm text-neutral-500">Estetika, hloubka a prostor pro nefiltrované myšlenky.</p>
              </div>
            </motion.div>

            {/* Video 3 (zatím duplikát 1. videa) */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.4 }} className="group relative rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800/50 hover:border-neutral-600 transition-colors">
              <div className="aspect-video relative overflow-hidden">
                <iframe 
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/EBKQwJ1Q6Pg?controls=1&rel=0&modestbranding=1" 
                  title="Pětset tisíc - Epizoda 3"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-medium mb-2 group-hover:text-neutral-300 transition-colors">Nejnovější epizoda</h4>
                <p className="text-sm text-neutral-500">Ponořte se do atmosféry Pětset tisíc. Vizuální i zvukový masterpiece.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. GALLERY & INSTAGRAM */}
      <section className="py-24 px-6 bg-black relative">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          <div className="flex-1">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-10 flex items-center gap-3 text-neutral-400">
              <Camera className="w-6 h-6" />
              <span className="text-sm uppercase tracking-[0.2em]">Prostor k tvorbě</span>
            </motion.div>
            <div className="grid grid-cols-2 gap-4">
              <motion.div whileHover={{ scale: 1.02 }} className="rounded-xl overflow-hidden aspect-[4/5]">
                <img src="https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=1000&auto=format&fit=crop" alt="Studio Detail" className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700" />
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} className="rounded-xl overflow-hidden aspect-[4/5] mt-8">
                <img src="https://images.unsplash.com/photo-1516280440502-95b6c0e0b3c6?q=80&w=1000&auto=format&fit=crop" alt="Podcast Mics" className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700" />
              </motion.div>
            </div>
          </div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="w-full lg:w-[400px] flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-8">
              <Aperture className="w-8 h-8" />
              <div>
                <h4 className="text-xl font-medium">Ze zákulisí</h4>
                <p className="text-sm text-neutral-500">@petsettisic</p>
              </div>
            </div>
            <div className="bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800 p-2">
              <iframe 
                src="https://www.instagram.com/p/DYZ-0UKtJrl/embed" 
                width="100%" height="480" frameBorder="0" scrolling="no" allowTransparency={true} className="bg-black rounded-xl">
              </iframe>
            </div>
            <a href="https://www.instagram.com/p/DYZ-0UKtJrl/" target="_blank" rel="noreferrer" className="mt-6 w-full py-4 bg-neutral-900 hover:bg-neutral-800 text-center rounded-xl font-medium tracking-wide transition-colors border border-neutral-800">
              Sledovat na Instagramu
            </a>
          </motion.div>
        </div>
      </section>

      {/* 5. FOOTER */}
      <footer className="py-12 px-6 border-t border-neutral-900 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-bold tracking-tighter text-white">
            Pětset<span className="text-neutral-600">tisíc</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-neutral-500 hover:text-white transition-colors"><Tv className="w-5 h-5" /></a>
            <a href="#" className="text-neutral-500 hover:text-white transition-colors"><Aperture className="w-5 h-5" /></a>
          </div>
          <div className="flex items-center gap-2 text-neutral-600 text-sm font-light tracking-wide">
            <MapPin className="w-4 h-4" /> Liberec, Czech Republic
          </div>
        </div>
      </footer>
    </div>
  );
}