import React, { useState, useEffect } from 'react';
// Fix: Import Variants from framer-motion to correctly type the animation variants object.
import { motion, Variants } from 'framer-motion';
import { GoogleGenAI, Modality } from '@google/genai';

import { Card, CardContent } from './components/ui/Card';
import { Carousel } from './components/ui/Carousel';
import { MapPin, Music, Sparkles, ExternalLink } from './components/icons';

// Use the more accurate map image provided by the user
const mapImage = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAQlBMVEXt7e7////29vb5+fny8vL8/Pzu7u7z8/P6+vr09PTt7e3w8PD39/f+/v79/f3u7u7x8fH4+Pj6+vr19fX5+fn09PTy8vL39/eC0h9MAAACFElEQVR4nO3b2XKCMBQFUN8QEaL3f9u0lIq+Wc32zY6a+8M4J0lMpjQBAAAAAAAAAAAAAADgP0ttrVY7z/O6r+vF7q/X6+l8Pl88T+rGTaN9T+vGvE4zW+ezf8Y8z/M67y00959f6+V6vU5/l5p3jTHuFw6D9z+deXxpL/f1j4f/Nea53y/W+rV6f/f7/Ty+vPZ4+d0W87z+r5/f6/U6e/1b6/V6Hn/a+7zP56etnSfrreafX1/3fV/3L9f/GvM8v58f6/V6vV72L/1dTuPz58fn+f18Xt/3/b5f+N+a2D/W+b7v+/58Xl82f6/b55/GvPA/z/M8z/O8vj/v/xrzPC+b54/X63X+Uf+vMddvPx/g7z/3+S42958fH+fxeHz7mu/z+Tx+GvP8Lz88z+v1uiz/24Xn/Tr/p/n/S+v/GeZ5fn+e55/2/23j+z0/P8/z/D/3hXn+1z9fP8/z/J7n+f21j+f5/b4/n+f5/a/X6/V6/T7n+f21/w3z/P614X3+b833+b+h/619fV/3/f5e3/f9+fx/c//39vXz+Tz/1/T3X9f3/f54nh+f53l+3/f9vn9d3/f9+Xz+2vR39fO8h/18nuc/z/M8/6/p/2v9AnwDAAAAAAAAAAAAAAD/4hM1t219rA/vJgAAAABJRU5ErkJggg==';

const musicTimelineData = [
  { year: 'Pre-1900s', phase: 'Nyatiti Traditions', desc: 'Spiritual praise poetry and storytelling around Lake Victoria.', prompt: 'An evocative, painterly image of an ancient Luo musician playing a traditional Nyatiti lyre by the shores of Lake Victoria at sunset. The style should be rich with warm, earthy tones and a sense of history and spirituality.' },
  { year: '1960s–1980s', phase: 'Benga Revolution', desc: 'Electric guitars meet Luo rhythm — icons like George Ramogi and Okatch Biggy define a generation.', prompt: 'A vibrant, dynamic photograph-style image of a 1970s Benga band from Kenya performing on stage. Electric guitars, colorful patterned shirts, energetic dancing, and a lively crowd. The mood is celebratory and revolutionary. Retro film grain effect.' },
  { year: '2000s–Today', phase: 'Afro-Fusion & Diaspora', desc: 'Suzanna Owiyo, Prince Indah, and Emma Jalamo modernize Luo sound globally.', prompt: 'A sleek, modern, and globally-influenced image of a contemporary female Luo artist performing on an international stage. She is singing into a microphone, backed by a band that blends traditional and modern instruments. The lighting is dramatic and stylish, reflecting an Afro-fusion aesthetic.' },
];

export default function App() {
  const [musicImages, setMusicImages] = useState<(string | null)[]>(Array(musicTimelineData.length).fill(null));
  const [isLoadingImages, setIsLoadingImages] = useState(true);

  useEffect(() => {
    const generateImages = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const imagePromises = musicTimelineData.map(item =>
          ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: { parts: [{ text: item.prompt }] },
            config: { responseModalities: [Modality.IMAGE] },
          }).then(response => {
            const partWithImageData = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
            if (partWithImageData?.inlineData) {
              return `data:${partWithImageData.inlineData.mimeType};base64,${partWithImageData.inlineData.data}`;
            }
            return null;
          }).catch(err => {
            console.error("Error generating image:", err);
            return null;
          })
        );
        
        const generatedImages = await Promise.all(imagePromises);
        setMusicImages(generatedImages);
      } catch (error) {
        console.error("Failed to initialize Gemini or generate images:", error);
      } finally {
        setIsLoadingImages(false);
      }
    };
    generateImages();
  }, []);

  const proverbs = [
    { text: 'Piny owang’ tek — The world has stubborn eyes.' },
    { text: 'Nyasaye ok inyal bedo kod jo chutho — God cannot please everyone.' },
    { text: 'Goyo piny gi chuny — To rule the world with heart.' },
  ];
  
  // Fix: Explicitly type sectionVariants with the Variants type from framer-motion.
  // This resolves the TypeScript error where the 'ease' property was inferred as a generic 'string'
  // instead of the specific Easing type expected by framer-motion.
  const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    // Centered layout for a more focused presentation
    <div className="min-h-screen text-[#FAF7F0] p-6 sm:p-8 md:p-12 space-y-16 font-['Charm',_serif] max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center border-b border-[#F7B733]/30 pb-4"
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#F7B733] drop-shadow-lg">The Luo Odyssey</h1>
        <p className="text-lg sm:text-xl italic text-[#FAF7F0]/90 mt-2">From the Nile to Nam Lolwe — Migration, Music & Metaphysics</p>
      </motion.div>

      {/* "Glassmorphism" applied to all content sections */}
      <motion.section
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid md:grid-cols-2 gap-8 items-center bg-[#281E19]/40 backdrop-blur-lg p-6 md:p-8 rounded-3xl shadow-2xl border border-[#F7B733]/40"
      >
        <div>
          <h2 className="text-3xl font-semibold flex items-center gap-2 text-[#F7B733]"><MapPin /> Migration Journey</h2>
          <p className="mt-2 text-[#FAF7F0]/80 leading-relaxed">From the Upper Nile (South Sudan) through Uganda to Lake Victoria’s eastern shores — the Luo followed the rivers, carrying their fishing culture and spiritual worldview.</p>
          <ul className="mt-4 list-disc list-inside space-y-1 text-[#F7B733]/90">
            <li>1400s — Origin near Bahr el Ghazal, South Sudan</li>
            <li>1500s — Movement into northern Uganda</li>
            <li>1600s — Settlement around Lake Victoria basin</li>
          </ul>
          <a
            href="https://en.wikipedia.org/wiki/Luo_peoples"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-[#F7B733] underline hover:text-[#FAF7F0] transition-colors"
          >
            Learn more about the Luo people <ExternalLink size={16} />
          </a>
        </div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="rounded-2xl overflow-hidden shadow-2xl border-2 border-[#F7B733]/40 h-80 flex items-center justify-center bg-black/20"
        >
          <img src={mapImage} alt="Map of Africa highlighting the Luo migration path" className="object-contain w-full h-full" />
        </motion.div>
      </motion.section>

      <motion.section 
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="bg-[#281E19]/40 backdrop-blur-lg p-6 md:p-8 rounded-3xl shadow-2xl border border-[#F7B733]/40">
        <h2 className="text-3xl font-semibold flex items-center gap-2 text-[#F7B733]"><Music /> Music Evolution</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {musicTimelineData.map((item, i) => (
             <motion.div
              key={item.phase}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {isLoadingImages ? (
                <Card className="bg-black/20 backdrop-blur-sm h-full border border-[#F7B733]/20 overflow-hidden">
                  <div className="animate-pulse">
                    <div className="bg-white/10 h-40 w-full"></div>
                    <div className="p-5 space-y-3">
                      <div className="h-4 bg-white/10 rounded w-3/4"></div>
                      <div className="h-2 bg-white/10 rounded w-1/4"></div>
                      <div className="space-y-2 pt-2">
                        <div className="h-2 bg-white/10 rounded"></div>
                        <div className="h-2 bg-white/10 rounded w-5/6"></div>
                      </div>
                    </div>
                  </div>
                </Card>
              ) : (
                <Card className="bg-black/20 backdrop-blur-sm h-full border border-[#F7B733]/20 hover:border-[#F7B733]/50 hover:bg-black/30 transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-[#F7B733]/10 overflow-hidden">
                  {musicImages[i] && (
                    <img src={musicImages[i]} alt={item.phase} className="w-full h-40 object-cover" />
                  )}
                  <CardContent className="p-5 space-y-2">
                    <h3 className="text-xl font-semibold text-[#F7B733]">{item.phase}</h3>
                    <p className="text-sm text-[#FAF7F0]/70">{item.year}</p>
                    <p className="text-[#FAF7F0]/90">{item.desc}</p>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section 
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="bg-[#281E19]/40 backdrop-blur-lg p-6 md:p-8 rounded-3xl shadow-2xl border border-[#F7B733]/40">
        <h2 className="text-3xl font-semibold flex items-center gap-2 text-[#F7B733]"><Sparkles /> Luo Philosophy</h2>
        <p className="text-[#FAF7F0]/80 mt-2">Deep wisdom flows through Dholuo expressions — lyrical, layered, and reflective of communal life and destiny.</p>
        <div className="mt-6">
          <Carousel className="w-full max-w-2xl mx-auto">
            {proverbs.map((p) => (
              <div key={p.text} className="p-1">
                {/* Glassy carousel card */}
                <Card className="bg-black/20 backdrop-blur-sm border border-[#F7B733]/20 h-48 flex items-center justify-center">
                  <CardContent className="p-8 text-center text-xl italic text-[#FAF7F0]">“{p.text}”</CardContent>
                </Card>
              </div>
            ))}
          </Carousel>
        </div>
      </motion.section>

      <footer className="text-center text-sm text-[#FAF7F0]/70 mt-12 border-t border-[#F7B733]/30 pt-6">
        <p>© 2025 Luo Odyssey | Designed for Roots Revival Collective — celebrating Nilotic brilliance.</p>
      </footer>
    </div>
  );
}