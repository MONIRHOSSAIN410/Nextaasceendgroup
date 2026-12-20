import React, { useState, useEffect } from 'react';
import { 
  Play, 
  ArrowRight, 
  X, 
  Image as ImageIcon, 
  Video as VideoIcon, 
  Newspaper 
} from 'lucide-react';
import { PageView } from '../types';
import { NEWS_ITEMS, GALLERY_PHOTOS, GALLERY_VIDEOS } from '../data/mockData';

interface MediaViewProps {
  initialTab?: 'news' | 'photos' | 'videos';
  onNavigate: (view: PageView) => void;
  onRequestCall: () => void;
}

export const MediaView: React.FC<MediaViewProps> = ({
  initialTab = 'news',
  onNavigate,
  onRequestCall
}) => {
  const [activeTab, setActiveTab] = useState<'news' | 'photos' | 'videos'>(initialTab);
  const [photoCategory, setPhotoCategory] = useState<string>('All');
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<{ title: string; videoUrl: string } | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const categories = ['All', ...Array.from(new Set(GALLERY_PHOTOS.map((p) => p.category)))];

  const filteredPhotos = GALLERY_PHOTOS.filter((p) => {
    if (photoCategory === 'All') return true;
    return p.category === photoCategory;
  });

  return (
    <div className="pb-16 space-y-12">
      
      {/* 1. Header Hero Banner */}
      <section className="relative flex min-h-[50svh] items-center justify-center overflow-hidden bg-neutral-900 pt-28 pb-16 text-white lg:min-h-svh lg:pb-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 [clip-path:inset(0)]">
          <img
            src="/assets/images/media-center-hero.webp"
            alt=""
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[center_65%] lg:fixed lg:h-svh lg:object-center lg:motion-reduce:absolute lg:motion-reduce:h-full"
          />
          <div className="absolute inset-0 bg-linear-to-t from-slate-950/50 to-slate-950/20 lg:from-slate-950/75 lg:to-slate-950/35" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-3">
         
          <h1 className="text-3xl sm:text-5xl lg:text-8xl font-semibold font-heading text-white capitalize">
            {activeTab === 'news' ? 'News & Events' : activeTab === 'photos' ? 'Photo Gallery' : 'Video Gallery'}
          </h1>
       
        </div>
      </section>

      {/* 2. Media Tabs */}

      <div className="max-w-xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-2 p-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700">
          <button
            onClick={() => {
              setActiveTab('news');
              onNavigate({ type: 'media', tab: 'news' });
            }}
            className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'news'
                ? 'bg-green-600 text-white shadow-md'
                : 'text-neutral-600 dark:text-neutral-300 hover:text-green-600'
            }`}
          >
            <Newspaper className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>News & Events</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('photos');
              onNavigate({ type: 'media', tab: 'photos' });
            }}
            className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'photos'
                ? 'bg-green-600 text-white shadow-md'
                : 'text-neutral-600 dark:text-neutral-300 hover:text-green-600'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>Photo Gallery</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('videos');
              onNavigate({ type: 'media', tab: 'videos' });
            }}
            className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'videos'
                ? 'bg-green-600 text-white shadow-md'
                : 'text-neutral-600 dark:text-neutral-300 hover:text-green-600'
            }`}
          >
            <VideoIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>Video Gallery</span>
          </button>
        </div>
      </div>

      {/* 3. TAB CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* NEWS & EVENTS TAB */}
        {activeTab === 'news' && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {NEWS_ITEMS.map((item) => {
              const dateParts = /^([A-Za-z]+) (\d{1,2}(?:[–-]\d{1,2})?), (\d{4})$/.exec(item.date);
              const dateHighlight = dateParts ? dateParts[2] : item.date;
              const dateNote = dateParts ? `${dateParts[1]} ${dateParts[3]}` : '';

              return (
                <article key={item.id} className="group relative flex min-w-0 flex-col overflow-hidden rounded-lg border border-emerald-900/40 bg-[#006838] text-white shadow-sm">
                  {item.image && (
                    <div className="aspect-video overflow-hidden bg-[#233c30]">
                      <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105 motion-safe:group-focus-within:scale-105"
                      />
                    </div>
                  )}

                  <div className={`relative flex flex-1 flex-col px-4 pb-5 sm:px-5 ${item.image ? 'border-t border-emerald-100/20' : 'pt-5'}`}>
                    <span className="sr-only">{item.date}</span>
                    <div className="grid min-h-15 grid-cols-[minmax(0,1fr)_auto] items-start gap-x-2">
                      <div aria-hidden="true" className="flex min-w-0 flex-col items-start">
                        <span
                          className={`font-sans text-[clamp(2.5rem,5vw,3.75rem)] font-medium leading-none tracking-tight tabular-nums ${item.image ? '-mt-5 bg-clip-text text-transparent' : 'text-emerald-300'}`}
                          style={item.image ? {
                            backgroundImage: 'linear-gradient(to bottom, transparent 1.25rem, #86efac 1.25rem)',
                            WebkitTextStroke: '1px #86efac',
                          } : undefined}
                        >
                          {dateHighlight}
                        </span>
                        {dateNote && <span className="mt-0.5 whitespace-nowrap text-xs leading-none text-green-100">{dateNote}</span>}
                      </div>
                      <span className="mt-3 justify-self-end whitespace-nowrap rounded-full border border-green-100/45 px-2.5 py-0.5 text-[11px] leading-snug text-green-100">
                        {item.category}
                      </span>
                    </div>

                    <h2 id={`media-${item.id}`} className="mt-3 text-base uppercase leading-snug tracking-wide text-white sm:text-lg">
                      {item.title}
                    </h2>
                  </div>

                  {item.image && (
                    <button
                      type="button"
                      aria-labelledby={`media-${item.id}`}
                      onClick={() => setSelectedPhoto(item.image)}
                      className="absolute inset-0 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-green-200"
                    />
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* PHOTO GALLERY TAB */}
        {activeTab === 'photos' && (
          <div className="space-y-8">
            {/* Filter buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setPhotoCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    photoCategory === cat
                      ? 'bg-green-600 text-white'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Photo Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredPhotos.map((photo, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedPhoto(photo.url)}
                  className="group relative rounded-2xl overflow-hidden aspect-4/3 cursor-pointer shadow-sm border border-neutral-200 dark:border-neutral-800"
                >
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                      photo.category === 'Global Education' ? 'object-top' : 'object-center'
                    }`}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 text-white">
                    <span className="text-[10px] text-green-300 font-bold uppercase">
                      {photo.category}
                    </span>
                    <span className="text-xs font-bold line-clamp-1">{photo.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIDEO GALLERY TAB */}
        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {GALLERY_VIDEOS.map((vid, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedVideo({ title: vid.title, videoUrl: vid.videoUrl })}
                className="bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
              >
                <div className="relative h-48 overflow-hidden bg-neutral-950">
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-green-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 fill-white ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/75 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                    {vid.duration}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-sm font-semibold font-heading text-neutral-900 dark:text-white line-clamp-2 leading-snug group-hover:text-emerald-600 transition-colors">
                    {vid.title}
                  </h3>
                  <div className="text-[11px] text-green-600 dark:text-green-400 font-semibold mt-2 flex items-center gap-1">
                    <span>Watch Full Video</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Lightbox Photo Modal */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in"
        >
          <button
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-6 right-6 text-white p-2 rounded-full bg-white/10 hover:bg-white/20"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={selectedPhoto}
            alt="Enlarged view"
            className="max-w-full sm:max-w-5xl max-h-[85vh] rounded-2xl object-contain shadow-2xl border border-white/10"
          />
        </div>
      )}

      {/* Video Player Modal */}
      {selectedVideo && (
        <div
          onClick={() => setSelectedVideo(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-neutral-900 w-full max-w-3xl rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl"
          >
            <div className="px-6 py-4 flex items-center justify-between border-b border-neutral-800 text-white">
              <h4 className="text-sm font-bold truncate pr-4">{selectedVideo.title}</h4>
              <button
                onClick={() => setSelectedVideo(null)}
                className="text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-video bg-black">
              <video
                src={selectedVideo.videoUrl}
                controls
                autoPlay
                playsInline
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
