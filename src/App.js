import React from 'react';
import './App.css';

export default function App() {
  const publicUrl = process.env.PUBLIC_URL || '';
  const heroUrl = `${publicUrl}/screen.png`;

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-[#111318] dark:text-white font-display">
      <header className="p-6">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-black uppercase">Smilecrafts3d</h1>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Asset Library</div>
          </div>
          <nav className="hidden md:flex gap-6">
            <a href="#" className="font-bold">Library</a>
            <a href="#" className="font-bold">Showcase</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="py-12">
          <div className="max-w-[1200px] mx-auto p-8 rounded-2xl" style={{ backgroundImage: `linear-gradient(rgba(15,23,42,0.4), rgba(15,23,42,0.7)), url(${heroUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
            <h2 className="text-4xl font-extrabold text-white">Your Ultimate 3D <span className="text-teal-accent">Toy &amp; Model</span> Resource</h2>
            <p className="text-white/80 mt-4">A curated vault of high-fidelity 3D assets, custom sculptures, and printable files.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
import React from 'react';
import './App.css';

function App() {
  const publicUrl = process.env.PUBLIC_URL || '';
  const heroBg = `linear-gradient(rgba(15, 23, 42, 0.4), rgba(15, 23, 42, 0.7)), url("${publicUrl}/screen.png")`;

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col items-center">
        <div className="w-full flex justify-center border-b border-solid border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-50">
          <div className="layout-content-container flex flex-col w-full max-w-[1200px]">
            <header className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-3 text-cobalt dark:text-teal-accent">
            <div className="size-8">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path>
              </svg>
            </div>
            <div className="flex flex-col">
              <h2 className="text-xl font-black leading-none tracking-tight uppercase">Smilecrafts3d</h2>
              <span className="text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase">Asset Library</span>
            </div>
          </div>
          <div className="flex flex-1 justify-end gap-10">
            <nav className="hidden lg:flex items-center gap-10">
              <a className="text-sm font-bold hover:text-primary transition-colors uppercase tracking-wider" href="#">Library</a>
              <a className="text-sm font-bold hover:text-primary transition-colors uppercase tracking-wider" href="#">Showcase</a>
              <a className="text-sm font-bold hover:text-primary transition-colors uppercase tracking-wider" href="#">Premium</a>
              <a className="text-sm font-bold hover:text-primary transition-colors uppercase tracking-wider" href="#">Custom Request</a>
            </nav>
            <div className="flex items-center gap-4">
              <button className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                <span className="material-symbols-outlined text-xl">search</span>
              </button>
              <button className="flex min-w-[140px] cursor-pointer items-center justify-center rounded-xl h-12 px-6 bg-primary text-white text-sm font-extrabold shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                <span className="truncate">Library Access</span>
              </button>
            </div>
          </div>
        </div>

        <main className="flex flex-col gap-12 py-12 px-6 w-full max-w-[1440px]">
          <section className="@container">
            <div
              className="flex min-h-[480px] flex-col gap-8 bg-cover bg-center bg-no-repeat rounded-3xl items-center justify-center p-12 relative overflow-hidden shadow-2xl"
              style={{ backgroundImage: heroBg }}
            >
              <div className="flex flex-col gap-6 text-center max-w-3xl z-10">
                <div className="inline-flex self-center px-4 py-1.5 rounded-full bg-teal-accent/20 border border-teal-accent/30 text-teal-accent text-xs font-bold uppercase tracking-widest">
                  Comprehensive 3D Asset Library
                </div>
                <h1 className="text-white text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight">
                  Your Ultimate 3D <span className="text-teal-accent">Toy &amp; Model</span> Resource
                </h1>
                <p className="text-white/80 text-lg md:text-xl font-normal leading-relaxed">
                  A curated vault of high-fidelity 3D assets, custom sculptures, and printable files. Ready to download, print, and bring to life.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-6 z-10 w-full">
                <div className="relative w-full max-w-xl group">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 group-focus-within:text-teal-accent transition-colors">search</span>
                  <input className="w-full h-16 pl-12 pr-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white placeholder:text-white/50 focus:bg-white focus:text-slate-900 focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all text-lg shadow-2xl" placeholder="Search 5,000+ printable assets..." type="text" />
                </div>
              </div>
            </div>
          </section>

          {/* Remaining content omitted for brevity - unchanged from previous layout */}
        </main>
      </div>
    </div>
  );
}

export default App;
import React from 'react';
import './App.css';

function App() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col items-center">
        <header className="flex items-center justify-between whitespace-nowrap px-8 py-4 sticky top-4 z-50 glass-effect w-full max-w-[1440px] rounded-2xl mx-4">
          <div className="flex items-center gap-3 text-cobalt dark:text-teal-accent">
            <div className="size-8">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path>
              </svg>
            </div>
            <div className="flex flex-col">
              <h2 className="text-xl font-black leading-none tracking-tight uppercase">Smilecrafts3d</h2>
              <span className="text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase">Asset Library</span>
            </div>
          </div>
          <div className="flex flex-1 justify-end gap-10">
            <nav className="hidden lg:flex items-center gap-10">
              <a className="text-sm font-bold hover:text-primary transition-colors uppercase tracking-wider" href="#">Library</a>
              <a className="text-sm font-bold hover:text-primary transition-colors uppercase tracking-wider" href="#">Showcase</a>
              <a className="text-sm font-bold hover:text-primary transition-colors uppercase tracking-wider" href="#">Premium</a>
              <a className="text-sm font-bold hover:text-primary transition-colors uppercase tracking-wider" href="#">Custom Request</a>
            </nav>
            <div className="flex items-center gap-4">
              <button className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                <span className="material-symbols-outlined text-xl">search</span>
              </button>
              <button className="flex min-w-[140px] cursor-pointer items-center justify-center rounded-xl h-12 px-6 bg-primary text-white text-sm font-extrabold shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                <span className="truncate">Library Access</span>
              </button>
            </div>
          </div>
        </header>
        <main className="flex flex-col gap-12 py-12 px-6 w-full max-w-[1440px]">
          <section className="@container">
            <div className="flex min-h-[480px] flex-col gap-8 bg-cover bg-center bg-no-repeat rounded-3xl items-center justify-center p-12 relative overflow-hidden shadow-2xl" style={{backgroundImage: "linear-gradient(rgba(15, 23, 42, 0.4), rgba(15, 23, 42, 0.7)), url(\"https://lh3.googleusercontent.com/aida-public/AB6AXuDtQ4l7HKyJvEN1qYh1KeEB5h1Q08mkvqsuQS4sJ0-crk8a_UJduHVSHzilh_-erM3R0a6AUGl6Z6KmvA53JkF5-seGPvK5NEbxcFQpCdvOCuPywGvxfjX47y82kLhMDljIta4Bc3_RIankqowxRFL13xy_fFr30V9zGMzJ_DT5kHkWEgk6ApOZKcnY1_njcJ7o1S33nEDwlKaFfmN_kCfNtexyGiBd9S3dn35UpE8Ac4qmWsK-13d8YaGt2QYxZ_DwiRup7qrrT7o");"}}>
                <div className="inline-flex self-center px-4 py-1.5 rounded-full bg-teal-accent/20 border border-teal-accent/30 text-teal-accent text-xs font-bold uppercase tracking-widest">
                  Comprehensive 3D Asset Library
                </div>
                <h1 className="text-white text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight">
                  Your Ultimate 3D <span className="text-teal-accent">Toy &amp; Model</span> Resource
                </h1>
                <p className="text-white/80 text-lg md:text-xl font-normal leading-relaxed">
                  A curated vault of high-fidelity 3D assets, custom sculptures, and printable files. Ready to download, print, and bring to life.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-6 z-10 w-full">
                <div className="relative w-full max-w-xl group">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 group-focus-within:text-teal-accent transition-colors">search</span>
                  <input className="w-full h-16 pl-12 pr-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white placeholder:text-white/50 focus:bg-white focus:text-slate-900 focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all text-lg shadow-2xl" placeholder="Search 5,000+ printable assets..." type="text"/>
                </div>
              </div>
              </div>
            </section>
            <section className="@container">
              <div
                className="flex min-h-[480px] flex-col gap-8 bg-cover bg-center bg-no-repeat rounded-3xl items-center justify-center p-12 relative overflow-hidden shadow-2xl"
                style={{
                  backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.4), rgba(15, 23, 42, 0.7)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDtQ4l7HKyJvEN1qYh1KeEB5h1Q08mkvqsuQS4sJ0-crk8a_UJduHVSHzilh_-erM3R0a6AUGl6Z6KmvA53JkF5-seGPvK5NEbxcFQpCdvOCuPywGvxfjX47y82kLhMDljIta4Bc3_RIankqowxRFL13xy_fFr30V9zGMzJ_DT5kHkWEgk6ApOZKcnY1_njcJ7o1S33nEDwlKaFfmN_kCfNtexyGiBd9S3dn35UpE8Ac4qmWsK-13d8YaGt2QYxZ_DwiRup7qrrT7o")`,
                }}
              >
                <div className="flex flex-col gap-6 text-center max-w-3xl z-10">
                  <div className="inline-flex self-center px-4 py-1.5 rounded-full bg-teal-accent/20 border border-teal-accent/30 text-teal-accent text-xs font-bold uppercase tracking-widest">
                    Comprehensive 3D Asset Library
                  </div>
                  <h1 className="text-white text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight">
                    Your Ultimate 3D <span className="text-teal-accent">Toy &amp; Model</span> Resource
                  </h1>
                  <p className="text-white/80 text-lg md:text-xl font-normal leading-relaxed">
                    A curated vault of high-fidelity 3D assets, custom sculptures, and printable files. Ready to download, print, and bring to life.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-6 z-10 w-full">
                  <div className="relative w-full max-w-xl group">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 group-focus-within:text-teal-accent transition-colors">search</span>
                    <input
                      className="w-full h-16 pl-12 pr-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white placeholder:text-white/50 focus:bg-white focus:text-slate-900 focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all text-lg shadow-2xl"
                      placeholder="Search 5,000+ printable assets..."
                      type="text"
                    />
                  </div>
                </div>
              </div>
            </section>
          </section>
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4 px-2">
            <div className="glass-effect p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-1 border-b-4 border-b-primary shadow-sm">
              <span className="text-3xl font-black text-cobalt dark:text-teal-accent">1.2k+</span>
              <span className="text-xs font-bold uppercase tracking-tighter text-slate-500">Free Models</span>
            </div>
            <div className="glass-effect p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-1 border-b-4 border-b-teal-accent shadow-sm">
              <span className="text-3xl font-black text-cobalt dark:text-teal-accent">850+</span>
              <span className="text-xs font-bold uppercase tracking-tighter text-slate-500">STL Files</span>
            </div>
            <div className="glass-effect p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-1 border-b-4 border-b-primary shadow-sm">
              <span className="text-3xl font-black text-cobalt dark:text-teal-accent">24/7</span>
              <span className="text-xs font-bold uppercase tracking-tighter text-slate-500">Live Support</span>
            </div>
            <div className="glass-effect p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-1 border-b-4 border-b-teal-accent shadow-sm">
              <span className="text-3xl font-black text-cobalt dark:text-teal-accent">4.9/5</span>
              <span className="text-xs font-bold uppercase tracking-tighter text-slate-500">User Rating</span>
            </div>
          </section>
          <section className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between px-2 gap-4">
              <div className="flex flex-col gap-1">
                <h4 className="text-primary dark:text-teal-accent text-xs font-black uppercase tracking-[0.2em]">Latest Additions</h4>
                <h2 className="text-4xl font-black tracking-tight">Downloadable 3D Toys</h2>
              </div>
              <div className="flex gap-2 bg-white/50 dark:bg-slate-800/50 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
                <button className="px-4 py-2 bg-white dark:bg-slate-700 shadow-sm rounded-lg text-xs font-bold">All</button>
                <button className="px-4 py-2 hover:bg-white/50 dark:hover:bg-slate-700/50 rounded-lg text-xs font-bold text-slate-500">Action Figures</button>
                <button className="px-4 py-2 hover:bg-white/50 dark:hover:bg-slate-700/50 rounded-lg text-xs font-bold text-slate-500">Tabletop</button>
                <button className="px-4 py-2 hover:bg-white/50 dark:hover:bg-slate-700/50 rounded-lg text-xs font-bold text-slate-500">Decor</button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {/* Repeating asset cards - kept static for now */}
              <div className="group flex flex-col glass-effect rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/40">
                <div className="relative aspect-square overflow-hidden bg-slate-200">
                  <img alt="The Wolverine" className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQjmJNhhLC1WFI-p0q4sMwnSMAVczSfgf2hyEiSjazee10_1rLatB8FpwaRwZuFW-zCu70mdg-wr1V-qTJr94BJG9GO6z3tvb5gMiXNWrkA3YjFEB-FWs2cYEjbpZtvuD0wOH5X8DSFHrhfq73l7i63Rdvt3ipFQ2EBbAF0iPAZt-m9SJ_7oXJ97KfSx-_jeeon66KhOjdJcGNdFo4RdkigBWbSOlyX9DHy6xfQCCaDnb-IJTXAxCC_tyKMGDn0tyn6_YoE7UjZBc"/>
                  <div className="absolute top-4 right-4 bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">Featured</div>
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-5xl">visibility</span>
                  </div>
                </div>
                <div className="p-6 flex flex-col gap-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-primary dark:text-teal-accent uppercase tracking-widest">Character Art</span>
                    <h3 className="text-xl font-extrabold leading-tight">The Wolverine</h3>
                  </div>
                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Format</span>
                      <span className="text-xs font-bold">STL / OBJ</span>
                    </div>
                    <button className="flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-xl font-black text-xs hover:bg-cobalt transition-colors shadow-lg shadow-primary/20">
                      <span className="material-symbols-outlined text-sm">download</span>
                      DOWNLOAD
                    </button>
                  </div>
                </div>
              </div>
              {/* More cards omitted for brevity - you can add dynamic mapping later */}
            </div>
            <div className="flex justify-center mt-8">
              <button className="flex items-center gap-3 px-8 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-md">
                Load More Assets
                <span className="material-symbols-outlined">expand_more</span>
              </button>
            </div>
          </section>
          <section className="py-8">
            <div className="flex flex-col items-center mb-8 text-center">
              <h4 className="text-cobalt dark:text-teal-accent text-xs font-extrabold uppercase tracking-[0.2em] mb-2">Our Services</h4>
              <h2 className="text-3xl font-black">Professional 3D Solutions</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col gap-6 glass-effect p-10 rounded-3xl hover:border-teal-accent border-2 border-transparent transition-all group relative overflow-hidden">
                <div className="absolute -right-4 -top-4 text-slate-100 dark:text-slate-800/20 group-hover:text-teal-accent/10 transition-colors">
                  <span className="material-symbols-outlined text-[120px] leading-none">print</span>
                </div>
                <div className="text-primary dark:text-teal-accent group-hover:scale-110 transition-transform w-fit bg-white/80 dark:bg-slate-800 p-4 rounded-2xl shadow-sm">
                  <span className="material-symbols-outlined text-4xl">print</span>
                </div>
                <div className="flex flex-col gap-3">
                  <h2 className="text-2xl font-black leading-tight">3D Printing</h2>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-relaxed">Precision resin and FDM prints with industrial-grade finishing ready for professional use.</p>
                </div>
              </div>
              <div className="flex flex-col gap-6 glass-effect p-10 rounded-3xl hover:border-teal-accent border-2 border-transparent transition-all group relative overflow-hidden">
                <div className="absolute -right-4 -top-4 text-slate-100 dark:text-slate-800/20 group-hover:text-teal-accent/10 transition-colors">
                  <span className="material-symbols-outlined text-[120px] leading-none">view_in_ar</span>
                </div>
                <div className="text-primary dark:text-teal-accent group-hover:scale-110 transition-transform w-fit bg-white/80 dark:bg-slate-800 p-4 rounded-2xl shadow-sm">
                  <span className="material-symbols-outlined text-4xl">view_in_ar</span>
                </div>
                <div className="flex flex-col gap-3">
                  <h2 className="text-2xl font-black leading-tight">Custom Sculpting</h2>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-relaxed">High-poly character design and anatomical sculpting from your concepts or references.</p>
                </div>
              </div>
              <div className="flex flex-col gap-6 glass-effect p-10 rounded-3xl hover:border-teal-accent border-2 border-transparent transition-all group relative overflow-hidden">
                <div className="absolute -right-4 -top-4 text-slate-100 dark:text-slate-800/20 group-hover:text-teal-accent/10 transition-colors">
                  <span className="material-symbols-outlined text-[120px] leading-none">palette</span>
                </div>
                <div className="text-primary dark:text-teal-accent group-hover:scale-110 transition-transform w-fit bg-white/80 dark:bg-slate-800 p-4 rounded-2xl shadow-sm">
                  <span className="material-symbols-outlined text-4xl">palette</span>
                </div>
                <div className="flex flex-col gap-3">
                  <h2 className="text-2xl font-black leading-tight">Master Painting</h2>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-relaxed">Expert hand-painting, airbrushing, and weathering for collectors and display pieces.</p>
                </div>
              </div>
            </div>
          </section>
          <section className="relative glass-effect rounded-[3rem] p-16 text-center overflow-hidden border border-white/50 shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-teal-accent to-primary" />
            <div className="relative z-10 flex flex-col items-center gap-6">
              <h2 className="text-4xl md:text-5xl font-black mb-2 tracking-tight">Need a Bespoke Asset?</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-2xl mx-auto text-lg">Our library is just the beginning. We offer custom design services for gaming, manufacturing, and collectors.</p>
              <div className="flex flex-wrap justify-center gap-6">
                <button className="bg-primary text-white px-10 py-5 rounded-2xl font-black text-lg hover:shadow-2xl hover:shadow-primary/40 hover:-translate-y-1 transition-all">Commission Project</button>
                <button className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 px-10 py-5 rounded-2xl font-black text-lg hover:bg-slate-50 transition-all">View Pricing</button>
              </div>
            </div>
          </section>
        </main>
        <footer className="w-full max-w-[1440px] border-t border-slate-200 dark:border-slate-800 mt-12 py-16 px-8 flex flex-col gap-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-1 flex flex-col gap-4">
              <div className="flex items-center gap-3 text-cobalt dark:text-teal-accent">
                <div className="size-6">
                  <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                    <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path>
                  </svg>
                </div>
                <span className="text-lg font-black uppercase">Smilecrafts3d</span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">The premier destination for high-fidelity 3D assets and professional production services.</p>
            </div>
            <div className="flex flex-col gap-4">
              <h5 className="font-black text-sm uppercase tracking-widest">Library</h5>
              <a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Browse All</a>
              <a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Free Assets</a>
              <a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Premium Vault</a>
              <a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Tutorials</a>
            </div>
            <div className="flex flex-col gap-4">
              <h5 className="font-black text-sm uppercase tracking-widest">Connect</h5>
              <a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Twitter</a>
              <a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Instagram</a>
              <a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">ArtStation</a>
              <a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Discord Community</a>
            </div>
            <div className="flex flex-col gap-4">
              <h5 className="font-black text-sm uppercase tracking-widest">Newsletter</h5>
              <div className="flex gap-2">
                <input className="w-full px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-primary text-sm" placeholder="Email" type="email"/>
                <button className="bg-primary text-white p-2 rounded-xl"><span className="material-symbols-outlined">send</span></button>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-8">
            <p className="text-xs font-bold uppercase tracking-wider">© 2024 Smilecrafts3d Asset Library. All rights reserved.</p>
            <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.2em]">
              <a className="hover:text-primary" href="#">Terms of Service</a>
              <a className="hover:text-primary" href="#">Privacy Policy</a>
              <a className="hover:text-primary" href="#">Licensing</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
