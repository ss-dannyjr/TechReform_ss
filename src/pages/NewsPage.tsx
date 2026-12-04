import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Newspaper } from 'lucide-react';
import { CircuitPattern } from '../components/BrandMark';
import { ResilientImage } from '../components/ResilientImage';
import { useAppContext } from '../contexts/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { ArticleCategory } from '../types/cms';

const CATEGORIES: ('All' | ArticleCategory)[] = [
  'All',
  'Organisational Announcements',
  'Technology Education',
  'Innovation Stories',
  'Workshop Updates',
  'Project Highlights',
  'Youth Innovation',
  'Digital Transformation',
];

export function NewsPage() {
  const { articles, loadingContent } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ArticleCategory>('All');

  usePageMeta(
    'News & Insights',
    'Read organisational announcements, technology education insights, workshop updates, and digital transformation stories from TechReform South Sudan.',
  );

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  const leadArticle = filteredArticles[0];
  const secondaryArticles = filteredArticles.slice(1);

  return (
    <div>
      {/* Banner */}
      <section className="relative bg-[#0D2F60] text-white py-16 lg:py-20 overflow-hidden">
        <div className="pointer-events-none absolute right-8 bottom-6 w-72 opacity-35 hidden md:block">
          <CircuitPattern className="w-full h-auto" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F28C28]">
            Editorial &amp; Updates
          </p>
          <h1 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-balance max-w-3xl">
            News &amp; Insights
          </h1>
          <p className="mt-4 text-base sm:text-lg text-blue-100/90 max-w-2xl leading-relaxed">
            Organisational announcements, perspectives on digital transformation in South Sudan, and programme updates.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-[#F7F9FC] border-b border-slate-200 py-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-[#174A8B] text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-[#174A8B]/40 hover:text-[#174A8B]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {loadingContent && articles.length === 0 ? (
            <div className="py-16 text-center text-sm text-slate-500">
              Loading News &amp; Insights...
            </div>
          ) : filteredArticles.length === 0 ? (
            <div className="bg-[#F7F9FC] border border-slate-200 rounded-2xl p-10 text-center max-w-xl mx-auto">
              <div className="w-12 h-12 rounded-xl bg-[#174A8B]/10 flex items-center justify-center mx-auto mb-4">
                <Newspaper className="w-6 h-6 text-[#174A8B]" />
              </div>
              <h2 className="font-display font-semibold text-xl text-[#174A8B]">
                No Articles in This Category Yet
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Updates for {selectedCategory} will appear here as new field notes and announcements are published.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-[#174A8B] rounded-lg hover:bg-[#0D2F60]"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {/* Lead Story */}
              {leadArticle && (
                <article className="bg-[#F7F9FC] rounded-2xl overflow-hidden border border-slate-200 grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-6 aspect-16/10 lg:aspect-auto bg-slate-100">
                    <ResilientImage
                      src={leadArticle.imageUrl}
                      alt={leadArticle.title}
                      className="w-full h-full object-cover"
                      fallbackTitle={leadArticle.title}
                    />
                  </div>
                  <div className="lg:col-span-6 p-8 lg:p-10 flex flex-col justify-center">
                    <p className="text-xs text-slate-500">
                      <span className="font-semibold text-[#F28C28]">
                        {leadArticle.category}
                      </span>
                      {' · '}
                      <span className="tabular-nums">{leadArticle.publishedDate}</span>
                      {' · '}
                      <span>{leadArticle.readTime}</span>
                    </p>
                    <h2 className="mt-3 font-display font-bold text-2xl sm:text-3xl text-[#174A8B] text-balance">
                      <Link
                        to={`/news/${leadArticle.slug}`}
                        className="hover:text-[#F28C28] transition-colors"
                      >
                        {leadArticle.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-slate-600 leading-relaxed">
                      {leadArticle.excerpt}
                    </p>
                    <p className="mt-4 text-xs font-medium text-slate-500">
                      By {leadArticle.author}
                    </p>
                    <div className="mt-6">
                      <Link
                        to={`/news/${leadArticle.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#174A8B] hover:text-[#F28C28] transition-colors"
                      >
                        <span>Read Full Article</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* Secondary Stories */}
              {secondaryArticles.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {secondaryArticles.map((art) => (
                    <article
                      key={art.id}
                      className="bg-white rounded-xl overflow-hidden border border-slate-200 flex flex-col"
                    >
                      <div className="aspect-4/3 bg-slate-100 overflow-hidden">
                        <ResilientImage
                          src={art.imageUrl}
                          alt={art.title}
                          className="w-full h-full object-cover"
                          fallbackTitle={art.title}
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <p className="text-xs text-slate-500">
                          <span className="font-semibold text-[#F28C28]">
                            {art.category}
                          </span>
                          {' · '}
                          <span className="tabular-nums">{art.publishedDate}</span>
                        </p>
                        <h3 className="mt-2 font-display font-bold text-lg text-[#174A8B]">
                          <Link
                            to={`/news/${art.slug}`}
                            className="hover:text-[#F28C28] transition-colors"
                          >
                            {art.title}
                          </Link>
                        </h3>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                          {art.excerpt}
                        </p>
                        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                          <span className="truncate max-w-[180px]">{art.author}</span>
                          <Link
                            to={`/news/${art.slug}`}
                            className="font-semibold text-[#174A8B] hover:text-[#F28C28] whitespace-nowrap"
                          >
                            Read &rarr;
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
