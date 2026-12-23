import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, ArrowRight, Newspaper, Share2 } from 'lucide-react';
import { blogPosts, pressReleases } from '../data/editorial';
import EmptyState from '../components/EmptyState';

export default function Blog() {
  const { id } = useParams();
  const [tab, setTab] = useState('journal');

  if (id) {
    const article = blogPosts.find((p) => p.id === id);
    if (!article) {
      return (
        <div className="p-4">
          <EmptyState
            title="Article Not Found"
            description="The requested journal story could not be located."
            actionLabel="Back to Journal"
            actionTo="/blog"
          />
        </div>
      );
    }

    return (
      <article className="px-4 py-4 space-y-4">
        <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#EEF1F7] border border-[#E2E6EE]">
          <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[11px] text-[#6D7688]">
            <span className="px-2.5 py-0.5 rounded-full bg-[#EEF1F7] text-[#182047] font-semibold">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {article.date}
            </span>
          </div>

          <h1 className="font-serif text-2xl font-semibold text-[#121826] leading-snug">
            {article.title}
          </h1>
        </div>

        <div className="bg-white rounded-2xl border border-[#E2E6EE] p-4 space-y-3">
          {article.content.map((para, idx) => (
            <p key={idx} className="text-xs text-[#3B4354] leading-relaxed">
              {para}
            </p>
          ))}
        </div>

        <div className="pt-2">
          <Link
            to="/products"
            className="w-full py-3 rounded-xl bg-[#121826] text-white text-xs font-semibold flex items-center justify-center gap-2"
          >
            <span>Explore Featured Fixtures</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <div className="px-4 py-4 space-y-5">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222B5E]">
          Editorial
        </p>
        <h1 className="font-serif text-2xl font-semibold text-[#121826]">
          Blog & Press
        </h1>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#EEF1F7]">
        <button
          type="button"
          onClick={() => setTab('journal')}
          className={`py-2 rounded-lg text-xs font-semibold transition ${
            tab === 'journal' ? 'bg-white text-[#121826] shadow-xs' : 'text-[#475063]'
          }`}
        >
          Design Journal
        </button>
        <button
          type="button"
          onClick={() => setTab('press')}
          className={`py-2 rounded-lg text-xs font-semibold transition ${
            tab === 'press' ? 'bg-white text-[#121826] shadow-xs' : 'text-[#475063]'
          }`}
        >
          Press Archive
        </button>
      </div>

      {tab === 'journal' ? (
        <div className="space-y-4">
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.id}`}
              className="block bg-white rounded-2xl border border-[#E2E6EE] overflow-hidden hover:shadow-md transition"
            >
              <div className="aspect-[16/10] bg-[#EEF1F7] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-[#6D7688]">
                  <span className="font-semibold text-[#222B5E]">{post.category}</span>
                  <span>{post.date}</span>
                </div>
                <h2 className="font-serif text-lg font-semibold text-[#121826] leading-snug">
                  {post.title}
                </h2>
                <p className="text-xs text-[#475063] line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {pressReleases.map((pr) => (
            <article
              key={pr.id}
              className="bg-white rounded-2xl border border-[#E2E6EE] p-4 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EEF1F7] text-[10px] font-semibold uppercase tracking-wider text-[#182047]">
                  <Newspaper className="w-3 h-3" />
                  {pr.publication}
                </span>
                <span className="text-[11px] text-[#6D7688]">{pr.date}</span>
              </div>
              <h2 className="font-serif text-lg font-semibold text-[#121826] leading-snug">
                {pr.title}
              </h2>
              <p className="text-xs text-[#475063] leading-relaxed">{pr.summary}</p>
            </article>
          ))}
        </div>
      )}

      {/* Social Links */}
      <div className="bg-[#EEF1F7] rounded-2xl border border-[#D5DCE8] p-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#121826]">
          <Share2 className="w-4 h-4 text-[#222B5E]" />
          <span>Follow @PSCBATH</span>
        </div>
        <div className="flex gap-2">
          <a
            href="https://pscbath.com/blog/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg bg-white text-[11px] font-semibold text-[#121826] border border-[#E2E6EE]"
          >
            Website
          </a>
          <a
            href="https://www.instagram.com/pscbath/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg bg-white text-[11px] font-semibold text-[#121826] border border-[#E2E6EE]"
          >
            Instagram
          </a>
        </div>
      </div>
    </div>
  );
}
