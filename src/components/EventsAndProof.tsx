import React, { useState } from 'react';
import { ExternalLink, MessageSquarePlus, Star } from 'lucide-react';
import {
  BRASS_BW_IMAGE,
  CELLO_BW_IMAGE,
  GENERAL_REFLECTIONS,
  GOOGLE_REVIEWS_URL,
  OCCASIONS,
  SINGERS_STAGE_IMAGE,
} from '../data/musicData';
import { ViolinFholeDivider } from './ViolinMotifs';

export function EventsAndProof() {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewText.trim()) return;
    setReviewSubmitted(true);
  };

  const reviewMailto = `mailto:info@phillymusicpros.org?subject=${encodeURIComponent(
    `Event Review (${reviewRating}/5 Stars) — ${reviewerName}`
  )}&body=${encodeURIComponent(`Reviewer: ${reviewerName}\nRating: ${reviewRating}/5\n\n${reviewText}`)}`;

  return (
    <>
      {/* Three-Discipline Visual Gallery & Occasions */}
      <section id="events" className="py-20 bg-[#0B0908] border-b border-[#C87D32]/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <p className="text-xs tracking-[0.14em] uppercase text-[#E29B4B] font-medium mb-3">
              03. Three Pillars of Classical Performance
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF8F5] tracking-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Strings, Brass &amp; Classical Voice in Harmony
            </h2>
            <p className="text-base text-[#B8ACA2] leading-relaxed">
              Every ensemble is staffed by classically-trained musicians accustomed to Philadelphia’s premier concert
              halls, cathedrals, and historic estates.
            </p>
          </div>

          {/* 3-Column Equal Visual Triptych: Strings, Brass, Classical Singers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            <div className="violin-surface border border-[#C87D32]/25 rounded-xl overflow-hidden flex flex-col">
              <div className="relative aspect-[3/4] bg-[#070606] overflow-hidden">
                <img
                  src={CELLO_BW_IMAGE}
                  alt="High-contrast black and white portrait of a classical cellist performing under dramatic stage lighting"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#070606]/85 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>
              <div className="p-5">
                <p className="text-xs text-[#E29B4B] mb-1">Violin · Viola · Cello</p>
                <h3 className="font-display text-2xl font-semibold text-[#FAF8F5] mb-1.5">Chamber Strings</h3>
                <p className="text-sm text-[#B8ACA2] leading-relaxed">
                  Quartets, trios, duos, and soloists delivering resonant warmth for vows, receptions, and recitals.
                </p>
              </div>
            </div>

            <div className="violin-surface border border-[#C87D32]/25 rounded-xl overflow-hidden flex flex-col">
              <div className="relative aspect-[3/4] bg-[#070606] overflow-hidden">
                <img
                  src={BRASS_BW_IMAGE}
                  alt="High-contrast black and white close-up of a classical French horn and trumpet under dramatic stage light"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#070606]/85 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>
              <div className="p-5">
                <p className="text-xs text-[#E29B4B] mb-1">Trumpet · Horn · Trombone · Tuba</p>
                <h3 className="font-display text-2xl font-semibold text-[#FAF8F5] mb-1.5">Ceremonial Brass</h3>
                <p className="text-sm text-[#B8ACA2] leading-relaxed">
                  Triumphant Baroque fanfares, brass quintets, and clarion solo trumpets built for grand architecture.
                </p>
              </div>
            </div>

            <div className="violin-surface border border-[#C87D32]/25 rounded-xl overflow-hidden flex flex-col">
              <div className="relative aspect-[3/4] bg-[#070606] overflow-hidden">
                <img
                  src={SINGERS_STAGE_IMAGE}
                  alt="Classical soprano and baritone opera singers performing together on a dark concert stage"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#070606]/85 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>
              <div className="p-5">
                <p className="text-xs text-[#E29B4B] mb-1">Soprano · Mezzo · Tenor · Baritone</p>
                <h3 className="font-display text-2xl font-semibold text-[#FAF8F5] mb-1.5">Classical Singers</h3>
                <p className="text-sm text-[#B8ACA2] leading-relaxed">
                  Operatic arias, sacred cantatas, cantors, and classical vocal ensembles paired with organ, piano, or
                  strings.
                </p>
              </div>
            </div>
          </div>

          {/* Numbered Editorial Occasion List */}
          <div className="divide-y divide-[#C87D32]/20 border-y border-[#C87D32]/20">
            {OCCASIONS.map((item) => (
              <article key={item.index} className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF8F5]">
                    {item.index}. {item.title}
                  </h3>
                  <p className="text-xs text-[#E29B4B] mt-2">{item.subtitle}</p>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-sm sm:text-base text-[#C9BEB4] leading-relaxed mb-4">{item.description}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#B8ACA2]">
                    {item.highlights.map((hl) => (
                      <li key={hl} className="bg-[#120D0B] border border-[#C87D32]/15 rounded-md px-3 py-2.5">
                        {hl}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* General Classical Event Reflections + Google Reviews Box */}
      <section id="testimonials" className="py-20 bg-[#070606] border-b border-[#C87D32]/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <p className="text-xs tracking-[0.14em] uppercase text-[#E29B4B] font-medium mb-3">
              04. Why Hosts Choose Live Classical Music
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF8F5] tracking-tight mb-3"
              style={{ textWrap: 'balance' }}
            >
              The Unmistakable Impact of Live Strings, Brass &amp; Voice
            </h2>
            <p className="text-base text-[#B8ACA2] leading-relaxed">
              Reflections from event hosts across the region on how live classically-trained musicians transform an
              occasion—from intimate parlors to grand stone sanctuaries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {GENERAL_REFLECTIONS.map((item) => (
              <blockquote
                key={item.id}
                className="violin-surface border border-[#C87D32]/25 rounded-xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="font-display text-4xl leading-none text-[#B91C1C] mb-3" aria-hidden="true">
                    “
                  </p>
                  <p className="text-sm sm:text-base text-[#FAF8F5]/95 leading-relaxed mb-6">{item.quote}</p>
                </div>

                <footer className="pt-4 border-t border-[#C87D32]/20">
                  <p className="text-sm font-semibold text-[#FAF8F5]">{item.hostContext}</p>
                  <p className="text-xs text-[#E29B4B] mt-0.5">{item.disciplineFocus}</p>
                  <p className="text-xs text-[#B8ACA2] mt-1">{item.eventSetting}</p>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Dedicated Google Reviews Box */}
          <div className="violin-surface border border-[#C87D32]/30 rounded-xl p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-1.5 text-[#E29B4B] mb-2" aria-label="Five stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="w-4 h-4 fill-current" aria-hidden="true" />
                  ))}
                  <span className="text-xs font-medium text-[#C9BEB4] ml-2">Google Reviews · Philly Music Pros</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF8F5] mb-2">
                  Read Our Google Reviews &amp; Share Your Experience
                </h3>
                <p className="text-sm text-[#B8ACA2] leading-relaxed">
                  Booked Philly Music Pros for a wedding, gala, private concert, or sacred service? Visit our Google
                  Reviews page to read verified feedback or leave a review of your performance.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_top"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Google Reviews
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setShowReviewForm((prev) => !prev);
                    setReviewSubmitted(false);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#FAF8F5] bg-[#1A130F] hover:bg-[#251B16] border border-[#C87D32]/35 rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
                >
                  <MessageSquarePlus className="w-4 h-4 text-[#E29B4B]" aria-hidden="true" />
                  {showReviewForm ? 'Close Review Form' : 'Leave a Review'}
                </button>
              </div>
            </div>

            {showReviewForm && (
              <div className="mt-6 pt-6 border-t border-[#C87D32]/20">
                {reviewSubmitted ? (
                  <div className="bg-[#090707] border border-[#C87D32]/25 rounded-lg p-5">
                    <p className="font-display text-2xl text-[#FAF8F5] mb-2">Thank You for Your Review, {reviewerName}</p>
                    <p className="text-sm text-[#B8ACA2] mb-4">
                      You can send your feedback directly to our team or post it publicly on our Google Reviews page.
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={GOOGLE_REVIEWS_URL}
                        target="_top"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md transition-colors"
                      >
                        Post on Google Reviews
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={reviewMailto}
                        target="_top"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#FAF8F5] bg-[#1A130F] border border-[#C87D32]/30 rounded-md hover:border-[#E29B4B]"
                      >
                        Email Review to info@phillymusicpros.org
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleReviewSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                    <div className="sm:col-span-4">
                      <label htmlFor="review-name" className="block text-xs font-medium text-[#C9BEB4] mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="review-name"
                        type="text"
                        required
                        value={reviewerName}
                        onChange={(e) => setReviewerName(e.target.value)}
                        placeholder="Your name or event role"
                        className="w-full bg-[#070606] border border-[#C87D32]/30 focus:border-[#E29B4B] rounded-md px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#7A6F66] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="review-rating" className="block text-xs font-medium text-[#C9BEB4] mb-1.5">
                        Rating
                      </label>
                      <select
                        id="review-rating"
                        value={reviewRating}
                        onChange={(e) => setReviewRating(Number(e.target.value))}
                        className="w-full bg-[#070606] border border-[#C87D32]/30 focus:border-[#E29B4B] rounded-md px-3.5 py-2.5 text-sm text-[#FAF8F5] focus:outline-none"
                      >
                        <option value={5}>5 Stars</option>
                        <option value={4}>4 Stars</option>
                        <option value={3}>3 Stars</option>
                      </select>
                    </div>

                    <div className="sm:col-span-4">
                      <label htmlFor="review-text" className="block text-xs font-medium text-[#C9BEB4] mb-1.5">
                        Your Review
                      </label>
                      <input
                        id="review-text"
                        type="text"
                        required
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                        placeholder="Share your experience with our musicians..."
                        className="w-full bg-[#070606] border border-[#C87D32]/30 focus:border-[#E29B4B] rounded-md px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#7A6F66] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        className="w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md transition-colors"
                      >
                        Submit
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>

          <ViolinFholeDivider className="mt-14" />
        </div>
      </section>
    </>
  );
}
