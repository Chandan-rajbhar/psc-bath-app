import { useMemo, useRef, useState } from 'react';
import { X, ExternalLink, FileText } from 'lucide-react';
import { resources } from '../data/resources';
import ResourceCard from '../components/ResourceCard';

const TYPES = ['All', 'Catalog', 'Brochure', 'Color Chart', 'Price List'];

export default function Resources() {
  const [activeType, setActiveType] = useState('All');
  const [previewDoc, setPreviewDoc] = useState(null);

  const filterScrollRef = useRef(null);
  const dragStateRef = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });

  const handleFilterMouseDown = (e) => {
    const el = filterScrollRef.current;
    if (!el) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleFilterMouseMove = (e) => {
    const el = filterScrollRef.current;
    const state = dragStateRef.current;
    if (!state.isDown || !el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - state.startX;
    if (Math.abs(walk) > 4) state.moved = true;
    el.scrollLeft = state.scrollLeft - walk;
  };

  const handleFilterMouseUpOrLeave = () => {
    dragStateRef.current.isDown = false;
  };

  const handleFilterWheel = (e) => {
    const el = filterScrollRef.current;
    if (!el || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    el.scrollLeft += e.deltaY;
  };

  const filtered = useMemo(() => {
    if (activeType === 'All') return resources;
    return resources.filter((r) => r.type === activeType);
  }, [activeType]);

  return (
    <div className="py-4 space-y-4">
      <div className="px-4 space-y-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222B5E]">
          Resource Library
        </p>
        <h1 className="font-serif text-2xl font-semibold text-[#121826]">
          Catalogs & Pricelists
        </h1>
        <p className="text-xs text-[#475063] leading-relaxed">
          Access official brand lookbooks, Olycal® color charts, and architectural
          pricelists for project specification.
        </p>
      </div>

      {/* Filter Tabs */}
      <div
        ref={filterScrollRef}
        onMouseDown={handleFilterMouseDown}
        onMouseMove={handleFilterMouseMove}
        onMouseUp={handleFilterMouseUpOrLeave}
        onMouseLeave={handleFilterMouseUpOrLeave}
        onWheel={handleFilterWheel}
        className="flex gap-2 overflow-x-auto no-scrollbar px-4 cursor-grab active:cursor-grabbing select-none"
      >
        {TYPES.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => {
              if (dragStateRef.current.moved) return;
              setActiveType(type);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition ${
              activeType === type
                ? 'bg-[#121826] text-white border-[#121826]'
                : 'bg-white text-[#475063] border-[#E2E6EE] hover:border-[#CBD3E1]'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Resource List */}
      <div className="px-4 space-y-2.5">
        {filtered.map((res) => (
          <ResourceCard key={res.id} resource={res} onPreview={setPreviewDoc} />
        ))}
      </div>

      {/* PDF Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-[#121826]/50 backdrop-blur-xs">
          <div className="w-full md:w-[396px] h-[82vh] bg-[#F8F9FB] rounded-t-3xl md:rounded-3xl border border-[#E2E6EE] flex flex-col overflow-hidden animate-sheet-up shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#E2E6EE] bg-white">
              <div className="min-w-0 pr-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#222B5E]">
                  {previewDoc.brand} • {previewDoc.type}
                </p>
                <h2 className="text-sm font-semibold text-[#121826] truncate">
                  {previewDoc.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                aria-label="Close preview"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#475063] hover:bg-[#EEF1F7]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 bg-[#EEF1F7] relative flex flex-col items-center justify-center">
              <iframe
                src={previewDoc.url}
                title={previewDoc.title}
                className="w-full h-full border-0 bg-white"
              />
            </div>

            <div className="p-3.5 border-t border-[#E2E6EE] bg-white flex items-center gap-2.5">
              <a
                href={previewDoc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-3 rounded-xl bg-[#F8F9FB] border border-[#E2E6EE] text-xs font-semibold text-[#121826] flex items-center justify-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#222B5E]" />
                <span>Open in Browser</span>
              </a>
              <a
                href={previewDoc.url}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-3 rounded-xl bg-[#121826] text-white text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
