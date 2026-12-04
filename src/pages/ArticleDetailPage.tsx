import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useAppContext } from '../contexts/AppContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { articles } = useAppContext();

  const article = articles.find((a) => a.slug === slug || a.id === slug);
  const related = articles.filter((a) => a.id !== article?.id).slice(0, 2);

  usePageMeta(
    article ? article.title : 'Article Not Found',
    article ? article.excerpt : 'TechReform South Sudan News & Insights.',
  );

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="font-display font-bold text-2xl text-[#174A8B]">
          Article Not Found
        </h1>
        <p className="mt-3 text-slate-600 text-sm">
          The requested publication could not be found.
        </p>
        <Link
          to="/news"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#174A8B] rounded-lg"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to News &amp; Insights</span>
        </Link>
      </div>
    );
  }

  const paragraphs = article.content
    .split('\n\n')
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <article className="bg-white">
      <div className="bg-[#F7F9FC] border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link
            to="/news"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174A8B] hover:text-[#F28C28] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to News &amp; Insights</span>
          </Link>

          <p className="mt-5 text-xs text-slate-500">
            <span className="font-semibold text-[#F28C28]">{article.category}</span>
            {' · '}
            <span className="tabular-nums">{article.publishedDate}</span>
            {' · '}
            <span>{article.readTime}</span>
          </p>

          <h1 className="mt-3 font-display font-bold text-2xl sm:text-4xl text-[#174A8B] leading-tight text-balance">
            {article.title}
          </h1>

          <p className="mt-4 text-sm font-medium text-slate-600">
            By {article.author}
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
        <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-16/9 mb-10 bg-slate-100">
          <ResilientImage
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover"
            fallbackTitle={article.title}
          />
        </div>

        <div className="space-y-6 text-slate-700 text-base sm:text-[17px] leading-[1.75] max-w-prose">
          {paragraphs.map((para, idx) => (
            <p
              key={idx}
              className={
                idx === 0
                  ? 'first-letter:text-4xl first-letter:font-display first-letter:font-bold first-letter:text-[#174A8B] first-letter:mr-1'
                  : ''
              }
            >
              {para}
            </p>
          ))}
        </div>

        {related.length > 0 && (
          <div className="mt-16 pt-10 border-t border-slate-200">
            <h2 className="font-display font-bold text-xl text-[#174A8B] mb-6">
              More From TechReform South Sudan
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/news/${item.slug}`}
                  className="block p-5 rounded-xl bg-[#F7F9FC] border border-slate-200 hover:border-[#174A8B]/40 transition-colors"
                >
                  <p className="text-xs text-[#F28C28] font-semibold">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 font-display font-semibold text-base text-[#174A8B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-500 tabular-nums">
                    {item.publishedDate} · {item.readTime}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
