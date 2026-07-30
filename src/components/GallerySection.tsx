import React, { useState } from 'react';
import { GALLERY_ITEMS, STUDIO_TEAM_IMAGES } from '../data/mockData';
import { GalleryItem } from '../types';
import { Image as ImageIcon, Play, Eye, Heart, Sparkles, Filter, X, ArrowRight, Camera, Video, Layers, Award } from 'lucide-react';

interface GallerySectionProps {
  onScrollToContact: (topic?: string) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onScrollToContact }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'reels' | 'instagram' | 'studio' | 'ads'>('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems = activeFilter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  return (
    <section id="galeria" className="py-20 bg-slate-950 relative overflow-hidden border-t border-slate-900">
      
      {/* Radial Gradient Ambient Lighting */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-950/80 border border-purple-800/60 text-purple-300 text-xs font-semibold shadow-inner">
            <Camera className="w-4 h-4 text-purple-400" />
            <span>Portfólio Visual & Criativos Reais</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Exemplos de <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300">Conteúdos & Vídeos</span> Produzidos
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Explore a nossa galeria de produções para marcas portuguesas: vídeos Reels/TikTok, grids estéticos de Instagram, anúncios Meta Ads e sessões fotográficas presenciais.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center space-x-2 ${
              activeFilter === 'all'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/30'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            <Filter className="w-4 h-4" />
            <span>Todos ({GALLERY_ITEMS.length})</span>
          </button>

          <button
            onClick={() => setActiveFilter('reels')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center space-x-2 ${
              activeFilter === 'reels'
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-600/30'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            <Video className="w-4 h-4 text-pink-400" />
            <span>Reels & TikTok</span>
          </button>

          <button
            onClick={() => setActiveFilter('instagram')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center space-x-2 ${
              activeFilter === 'instagram'
                ? 'bg-gradient-to-r from-pink-600 to-amber-600 text-white shadow-lg shadow-pink-600/30'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            <ImageIcon className="w-4 h-4 text-amber-400" />
            <span>Instagram Grid & Carrosséis</span>
          </button>

          <button
            onClick={() => setActiveFilter('studio')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center space-x-2 ${
              activeFilter === 'studio'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-600/30'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            <Camera className="w-4 h-4 text-emerald-400" />
            <span>Sessões de Estúdio</span>
          </button>

          <button
            onClick={() => setActiveFilter('ads')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center space-x-2 ${
              activeFilter === 'ads'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-600/30'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>Meta & Google Ads</span>
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group cursor-pointer relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-purple-500/50 shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
            >
              {/* Image Container with overlay */}
              <div className="relative aspect-[4/3] sm:aspect-square overflow-hidden bg-slate-950">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Dark Vignette Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                {/* Category Badge top left */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-950/80 border border-slate-700/80 text-purple-300 backdrop-blur-md">
                    {item.categoryLabel}
                  </span>
                </div>

                {/* Video Play Button if Reel/TikTok */}
                {item.category === 'reels' && (
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="w-12 h-12 rounded-full bg-purple-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </div>
                  </div>
                )}

                {/* Metrics pill bottom right */}
                {item.metrics && (
                  <div className="absolute bottom-3 right-3 z-10">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-950/90 border border-emerald-700 text-emerald-300 backdrop-blur-md">
                      {item.metrics}
                    </span>
                  </div>
                )}
              </div>

              {/* Item Details */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <span className="text-xs text-blue-400 font-semibold block">{item.clientOrBrand}</span>
                  <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                </div>

                {/* Social engagement numbers */}
                <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/80">
                  <span className="flex items-center space-x-1">
                    <Eye className="w-3.5 h-3.5 text-slate-400" />
                    <span>{item.views}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Heart className="w-3.5 h-3.5 text-pink-400" />
                    <span>{item.likes}</span>
                  </span>
                  <span className="text-[11px] text-purple-400 font-semibold group-hover:underline">
                    Ver Zoom
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Studio & Team Behind-the-Scenes Showcase */}
        <div className="mt-20 p-8 rounded-3xl bg-slate-900/90 border border-slate-800 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-4 text-left">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-950 border border-blue-800 text-blue-300 text-xs font-semibold">
                <Award className="w-4 h-4 text-blue-400" />
                <span>Captação Presencial & Equipamento Profissional</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Estúdio Próprio & Gravações nas Suas Instalações
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Não usamos apenas imagens de banco. A nossa equipa desloca-se a empresas na Grande Lisboa, Porto e zona Centro para captar a essência autêntica do seu negócio com câmaras 4K, iluminação profissional e microfonia sem fios.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => onScrollToContact('Gostava de agendar uma sessão de gravação de vídeo/fotos nas minhas instalações')}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs sm:text-sm hover:from-purple-500 hover:to-indigo-500 transition-all shadow-lg flex items-center space-x-2"
                >
                  <Camera className="w-4 h-4" />
                  <span>Agendar Sessão Fotográfica / Vídeo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Studio 3 Image Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {STUDIO_TEAM_IMAGES.map((st) => (
                <div key={st.id} className="group relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-md">
                  <div className="aspect-[3/4] overflow-hidden relative">
                    <img
                      src={st.image}
                      alt={st.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                  </div>
                  <div className="p-3 absolute bottom-0 inset-x-0 z-10 space-y-1">
                    <span className="text-[10px] font-bold text-purple-400 bg-purple-950/80 px-2 py-0.5 rounded-md border border-purple-800/50">
                      {st.location}
                    </span>
                    <h4 className="text-xs font-bold text-white">{st.title}</h4>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

      {/* Lightbox Image Zoom Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-4xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
            
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 p-2.5 text-slate-400 hover:text-white rounded-xl bg-slate-800 border border-slate-700 z-20"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              {/* Image Preview */}
              <div className="md:col-span-7 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 max-h-[450px] flex items-center justify-center relative">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover max-h-[450px]"
                />
                <span className="absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full bg-slate-950/90 text-purple-300 border border-purple-800">
                  {activeItem.categoryLabel}
                </span>
              </div>

              {/* Details & Copy */}
              <div className="md:col-span-5 space-y-4 text-left">
                <div>
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">{activeItem.clientOrBrand}</span>
                  <h3 className="text-xl font-extrabold text-white mt-1">{activeItem.title}</h3>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeItem.description}
                </p>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Alcance / Impressões:</span>
                    <span className="font-mono font-bold text-white">{activeItem.views}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Interações / Gostos:</span>
                    <span className="font-mono font-bold text-pink-400">{activeItem.likes}</span>
                  </div>
                  {activeItem.metrics && (
                    <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800">
                      <span className="text-slate-400">Resultado Principal:</span>
                      <span className="font-bold text-emerald-400">{activeItem.metrics}</span>
                    </div>
                  )}
                </div>

                <div className="pt-2 flex flex-col space-y-2">
                  <button
                    onClick={() => {
                      const topic = `Tenho interesse num estilo visual parecido ao exemplo: "${activeItem.title}" (${activeItem.clientOrBrand})`;
                      setActiveItem(null);
                      onScrollToContact(topic);
                    }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold text-xs sm:text-sm hover:from-blue-500 hover:to-purple-500 transition-all flex items-center justify-center space-x-2 shadow-lg"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Quero Conteúdos Semelhantes</span>
                  </button>

                  <button
                    onClick={() => setActiveItem(null)}
                    className="w-full py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold"
                  >
                    Fechar
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
};
