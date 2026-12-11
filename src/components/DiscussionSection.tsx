import React, { useState } from 'react';
import { Heart, MessageSquare, Send, ShieldCheck } from 'lucide-react';
import { t } from '../data/content';
import { DiscussionPost, Language } from '../types';

interface DiscussionSectionProps {
  lang: Language;
  posts: DiscussionPost[];
  onAddPost: (post: Omit<DiscussionPost, 'id' | 'likes' | 'createdAt' | 'replies'>) => void;
  onLikePost: (id: string) => void;
  onAddReply: (postId: string, author: string, text: string) => void;
  onNotify: (msg: string) => void;
}

export const DiscussionSection: React.FC<DiscussionSectionProps> = ({
  lang,
  posts,
  onAddPost,
  onLikePost,
  onAddReply,
  onNotify,
}) => {
  const [author, setAuthor] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<DiscussionPost['category']>('puja');
  const [replyOpenId, setReplyOpenId] = useState<string | null>(null);
  const [replyAuthor, setReplyAuthor] = useState('');
  const [replyText, setReplyText] = useState('');

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !title.trim() || !content.trim()) return;
    onAddPost({
      author: author.trim(),
      title: title.trim(),
      content: content.trim(),
      category,
      role: { bn: 'গ্রামবাসী / সদস্য', en: 'Community Member' },
    });
    setAuthor('');
    setTitle('');
    setContent('');
    onNotify(
      lang === 'bn'
        ? 'আপনার আলোচনা সফলভাবে প্রকাশিত হয়েছে।'
        : 'Your discussion post has been published.'
    );
  };

  const handleSubmitReply = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    if (!replyAuthor.trim() || !replyText.trim()) return;
    onAddReply(postId, replyAuthor.trim(), replyText.trim());
    setReplyAuthor('');
    setReplyText('');
    setReplyOpenId(null);
    onNotify(lang === 'bn' ? 'আপনার মন্তব্য যুক্ত হয়েছে।' : 'Your reply has been posted.');
  };

  const categoryLabels: Record<DiscussionPost['category'], { bn: string; en: string }> = {
    announcement: { bn: 'বিজ্ঞপ্তি', en: 'Announcement' },
    puja: { bn: 'পূজা প্রস্তুতি', en: 'Puja Prep' },
    lottery: { bn: 'লটারি', en: 'Lottery' },
    cultural: { bn: 'সাংস্কৃতিক', en: 'Cultural' },
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="pb-8 border-b border-[#E2D9CC] mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#9E191E]">
            {lang === 'bn' ? 'ক্লাব বিজ্ঞপ্তি ও মতবিনিময়' : 'Community Notices & Forum'}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#151110] mt-1.5">
            {lang === 'bn' ? 'আলোচনা (Discussion)' : 'Community Discussion'}
          </h1>
        </div>
        <p className="text-sm text-[#5A4E49] max-w-md">
          {lang === 'bn'
            ? 'দুর্গোৎসবের সর্বশেষ ঘোষণা, স্বেচ্ছাসেবক সমন্বয় এবং পাড়ার সদস্যদের মতামত এখানে শেয়ার করুন।'
            : 'Read official club updates, coordinate volunteers, and share suggestions with members.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-5">
          {posts.map((post) => (
            <article
              key={post.id}
              className={`rounded-2xl border p-6 space-y-4 ${
                post.isOfficial
                  ? 'bg-white border-[#C8922E]/45'
                  : 'bg-white border-[#E2D9CC]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A4E49]">
                <div className="flex items-center gap-2">
                  {post.isOfficial && (
                    <ShieldCheck className="w-4 h-4 text-[#9E191E]" aria-hidden="true" />
                  )}
                  <span className="font-semibold text-[#151110]">{post.author}</span>
                  {post.role && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{t(post.role, lang)}</span>
                    </>
                  )}
                </div>
                <span className="font-mono text-[11px]">
                  {categoryLabels[post.category][lang]} ·{' '}
                  {new Date(post.createdAt).toLocaleDateString(lang === 'bn' ? 'bn-IN' : 'en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>

              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#151110]">
                  {post.title}
                </h2>
                <p className="text-sm sm:text-[15px] text-[#3A2E2A] mt-2 leading-relaxed whitespace-pre-line">
                  {post.content}
                </p>
              </div>

              <div className="pt-3 border-t border-[#F1ECE3] flex items-center gap-5 text-xs font-semibold text-[#5A4E49]">
                <button
                  type="button"
                  onClick={() => onLikePost(post.id)}
                  className="inline-flex items-center gap-1.5 hover:text-[#9E191E] transition-colors cursor-pointer"
                >
                  <Heart className="w-4 h-4 text-[#9E191E]" />
                  <span className="tabular-nums">
                    {post.likes} {lang === 'bn' ? 'পছন্দ' : 'Likes'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setReplyOpenId(replyOpenId === post.id ? null : post.id)}
                  className="inline-flex items-center gap-1.5 hover:text-[#9E191E] transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span className="tabular-nums">
                    {post.replies.length} {lang === 'bn' ? 'মন্তব্য' : 'Replies'}
                  </span>
                </button>
              </div>

              {post.replies.length > 0 && (
                <div className="pt-3 space-y-2.5 border-t border-[#F1ECE3]">
                  {post.replies.map((rep) => (
                    <div
                      key={rep.id}
                      className="rounded-lg bg-[#F9F6F1] px-4 py-3 text-xs sm:text-sm"
                    >
                      <p className="font-semibold text-[#741014]">{rep.author}</p>
                      <p className="text-[#151110] mt-0.5">{rep.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {replyOpenId === post.id && (
                <form
                  onSubmit={(e) => handleSubmitReply(e, post.id)}
                  className="pt-3 border-t border-[#E2D9CC] space-y-2.5"
                >
                  <input
                    type="text"
                    required
                    value={replyAuthor}
                    onChange={(e) => setReplyAuthor(e.target.value)}
                    placeholder={lang === 'bn' ? 'আপনার নাম' : 'Your name'}
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CEBE] text-sm focus:outline-none focus:border-[#9E191E]"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      required
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder={lang === 'bn' ? 'আপনার মন্তব্য লিখুন...' : 'Write your reply...'}
                      className="flex-1 px-3 py-2 rounded-lg border border-[#D8CEBE] text-sm focus:outline-none focus:border-[#9E191E]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-md bg-[#110C0B] hover:bg-[#9E191E] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                    >
                      {lang === 'bn' ? 'পাঠান' : 'Reply'}
                    </button>
                  </div>
                </form>
              )}
            </article>
          ))}
        </div>

        {/* Dark Obsidian Composer Sidebar */}
        <div className="lg:col-span-4 rounded-2xl bg-[#110C0B] text-[#F9F6F1] border border-[#E8C574]/30 p-6 sm:p-7 sticky top-24">
          <h2 className="font-display text-2xl font-bold text-[#F9F6F1]">
            {lang === 'bn' ? 'নতুন আলোচনা শুরু করুন' : 'Start a Discussion'}
          </h2>
          <p className="text-xs text-[#E4D9C8]/75 mt-1 mb-5">
            {lang === 'bn'
              ? 'পূজার পরিকল্পনা, পরামর্শ বা প্রশ্ন এখানে লিখুন।'
              : 'Post an update, suggestion, or question for the community.'}
          </p>

          <form onSubmit={handleCreatePost} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#E8C574] mb-1">
                {lang === 'bn' ? 'আপনার নাম *' : 'Your Name *'}
              </label>
              <input
                type="text"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder={lang === 'bn' ? 'যেমনঃ সৌরভ দাস' : 'e.g., Sourav Das'}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#F9F6F1]/18 bg-[#1B1311] text-sm text-[#F9F6F1] placeholder:text-[#F9F6F1]/40 focus:outline-none focus:border-[#E8C574]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#E8C574] mb-1">
                {lang === 'bn' ? 'বিভাগ' : 'Topic'}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as DiscussionPost['category'])}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#F9F6F1]/18 bg-[#1B1311] text-sm text-[#F9F6F1] focus:outline-none focus:border-[#E8C574]"
              >
                <option value="puja">{categoryLabels.puja[lang]}</option>
                <option value="cultural">{categoryLabels.cultural[lang]}</option>
                <option value="lottery">{categoryLabels.lottery[lang]}</option>
                <option value="announcement">{categoryLabels.announcement[lang]}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#E8C574] mb-1">
                {lang === 'bn' ? 'শিরোনাম *' : 'Subject *'}
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={lang === 'bn' ? 'আলোচনার বিষয়' : 'Discussion title'}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#F9F6F1]/18 bg-[#1B1311] text-sm text-[#F9F6F1] placeholder:text-[#F9F6F1]/40 focus:outline-none focus:border-[#E8C574]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#E8C574] mb-1">
                {lang === 'bn' ? 'বিস্তারিত বার্তা *' : 'Message *'}
              </label>
              <textarea
                rows={4}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={
                  lang === 'bn' ? 'আপনার মতামত বা পরামর্শ লিখুন...' : 'Write your message here...'
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#F9F6F1]/18 bg-[#1B1311] text-sm text-[#F9F6F1] placeholder:text-[#F9F6F1]/40 focus:outline-none focus:border-[#E8C574]"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-[#9E191E] hover:bg-[#B81F25] text-[#F9F6F1] text-sm font-semibold transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4 text-[#E8C574]" />
              <span>{lang === 'bn' ? 'পোস্ট করুন' : 'Publish Post'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
