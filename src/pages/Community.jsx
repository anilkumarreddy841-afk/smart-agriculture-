import { useMemo, useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bookmark, CalendarDays, CheckCircle, ChevronUp, CloudRain, Eye, Filter, Heart, Image, MapPin, MessageCircle, MessageSquare, Newspaper, Plus, Search, Share2, TrendingUp, Users, X, Loader2 } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { getCommunityPosts, createCommunityPost, upvotePost, addReplyToPost } from '../services/databaseService'

const topics = ['All Discussions', 'Crop Diseases', 'Market Prices', 'Weather', 'Seasonal Crops', 'Pesticides', 'Fertilizers', 'Organic Farming', 'Government Schemes', 'Equipment', 'Expert Advice', 'Success Stories']

const Pill = ({ children, tone = 'bg-primary/10 text-primary' }) => <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${tone}`}>{children}</span>

export default function Community() {
  const { user, profile } = useAuth()
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('All Discussions')
  const [sort, setSort] = useState('Latest')
  const [showModal, setShowModal] = useState(false)
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [liked, setLiked] = useState([])
  const [bookmarked, setBookmarked] = useState([])

  const loadPosts = async () => {
    setLoading(true)
    try {
      const data = await getCommunityPosts()
      setPosts(data)
    } catch (err) {
      console.error('Failed to load community posts:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPosts()
  }, [])

  const filtered = useMemo(() => {
    return posts
      .filter((item) => (topic === 'All Discussions' || item.category === topic) && `${item.title || ''} ${item.content || item.text || ''} ${item.crop || ''}`.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => {
        if (sort === 'Most Viewed') return (b.views || 0) - (a.views || 0)
        if (sort === 'Most Answered') return (b.repliesCount || b.comments || 0) - (a.repliesCount || a.comments || 0)
        if (sort === 'Trending') return (b.upvotes || b.likes || 0) - (a.upvotes || a.likes || 0)
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      })
  }, [posts, query, topic, sort])

  const toggleBookmark = (id) => {
    setBookmarked(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
  }

  const handleUpvote = async (postId) => {
    const userId = user?.uid || 'guest-user'
    setLiked(prev => prev.includes(postId) ? prev.filter(i => i !== postId) : [...prev, postId])
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const isAlreadyLiked = liked.includes(postId)
        return {
          ...p,
          upvotes: (p.upvotes || p.likes || 0) + (isAlreadyLiked ? -1 : 1)
        }
      }
      return p
    }))
    await upvotePost(postId, userId)
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_5%_0%,rgba(102,187,106,.2),transparent_25%),radial-gradient(circle_at_95%_10%,rgba(251,191,36,.15),transparent_22%),#f5f7f2] pt-24 pb-20 text-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1B4332] via-primary to-emerald-700 px-6 py-10 text-white shadow-2xl sm:px-10">
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-yellow-300/20 blur-3xl" />
          <div className="relative max-w-3xl">
            <p className="flex items-center gap-2 text-sm font-bold text-emerald-200"><Users size={17} /> GROW TOGETHER, FARM SMARTER</p>
            <h1 className="mt-3 font-heading text-3xl font-bold sm:text-5xl">🌱 Farmers Community</h1>
            <p className="mt-4 text-lg leading-relaxed text-emerald-50">Connect with farmers, agricultural experts, and crop doctors. Ask questions, share experiences, solve farming problems, and learn from the community.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => setShowModal(true)} className="flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-primary shadow-lg hover:bg-emerald-50">
                <MessageSquare size={18} /> Start New Discussion
              </button>
              <button onClick={() => setShowModal(true)} className="flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 py-3 font-bold text-white backdrop-blur hover:bg-white/20">
                <CheckCircle size={18} /> Ask an Expert
              </button>
            </div>
          </div>
        </motion.section>

        <section className="mt-7 rounded-3xl border border-white bg-white/75 p-4 shadow-soft backdrop-blur sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row">
            <div className="relative flex-1">
              <Search size={20} className="absolute left-4 top-3 text-slate-400" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search discussions, diseases, crops, pesticides..." className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" />
            </div>
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-primary" />
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-semibold outline-none">
                <option>Latest</option>
                <option>Trending</option>
                <option>Most Answered</option>
                <option>Most Viewed</option>
              </select>
            </div>
          </div>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {topics.map((item) => (
              <button key={item} onClick={() => setTopic(item)} className={`whitespace-nowrap rounded-full px-3 py-2 text-xs font-bold transition ${topic === item ? 'bg-primary text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-primary/10 hover:text-primary'}`}>
                {item}
              </button>
            ))}
          </div>
        </section>

        <div className="mt-7 grid gap-7 xl:grid-cols-[minmax(0,1fr)_320px]">
          <main className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-primary flex items-center gap-2">
                  <span>COMMUNITY FEED</span>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-medium">🔥 Firestore Connected</span>
                </p>
                <h2 className="font-heading text-2xl font-bold text-[#1B4332]">{topic}</h2>
              </div>
              <p className="text-sm text-slate-500">{filtered.length} discussions</p>
            </div>

            {loading ? (
              <div className="py-20 text-center flex flex-col items-center justify-center">
                <Loader2 className="animate-spin text-primary mb-4" size={40} />
                <p className="text-gray-600 font-medium">Loading community discussions from Firestore...</p>
              </div>
            ) : (
              filtered.map((item, index) => (
                <Discussion
                  key={item.id}
                  item={item}
                  index={index}
                  liked={liked.includes(item.id)}
                  bookmarked={bookmarked.includes(item.id)}
                  onLike={() => handleUpvote(item.id)}
                  onBookmark={() => toggleBookmark(item.id)}
                  onReplyAdded={() => loadPosts()}
                />
              ))
            )}

            {!loading && filtered.length === 0 && (
              <div className="rounded-3xl bg-white p-10 text-center shadow-soft">
                <Search className="mx-auto text-primary" size={34} />
                <h3 className="mt-3 font-heading text-xl font-bold">No discussions found</h3>
                <p className="mt-1 text-sm text-slate-500">Be the first to post a question or topic!</p>
                <button onClick={() => setShowModal(true)} className="mt-4 btn-primary">Start New Discussion</button>
              </div>
            )}
          </main>

          <aside className="space-y-5">
            <Sidebar title="Trending discussions" icon={TrendingUp} items={['🍅 Tomato leaves turning yellow. What is the reason?', '🥭 Should I sell mangoes now or wait for better prices?', '🌾 Which crop gives maximum profit during rainy season?', '🌧 Heavy rainfall expected. How can I protect crops?', '🐛 Best pesticide for stem borer?']} />
            <Contributors />
            <Sidebar title="Popular topics" icon={MessageSquare} chips={['Crop Diseases','Market Prices','Weather Forecast','Government Schemes','Organic Farming','Smart Farming','AI Agriculture','Pesticides','Fertilizers']} />
            <Sidebar title="Farm updates" icon={Newspaper} items={['Maharashtra drip-irrigation subsidy applications open', 'Tomato arrivals decline across major APMCs', 'Live webinar: Monsoon crop protection — Friday, 4 PM', 'Weather alert: Strong winds expected in western districts']} />
            <div className="rounded-3xl bg-gradient-to-br from-sky-500 to-blue-700 p-5 text-white shadow-lg">
              <CloudRain size={24} />
              <h3 className="mt-3 font-heading text-lg font-bold">Weather alert</h3>
              <p className="mt-1 text-sm text-blue-100">Heavy rainfall is possible in the next 48 hours. Check drainage and secure crop covers.</p>
            </div>
          </aside>
        </div>

        <section className="mt-10 grid gap-4 rounded-3xl border border-white bg-white/80 p-6 shadow-soft sm:grid-cols-2 lg:grid-cols-4">
          {[['50,000+','Community Members'],['120,000+','Questions Asked'],['95,000+','Questions Solved'],['2,500+','Verified Experts']].map(([value,label], i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }} className="text-center">
              <p className="font-heading text-3xl font-bold text-primary">{value}</p>
              <p className="mt-1 text-sm text-slate-500">{label}</p>
            </motion.div>
          ))}
        </section>
      </div>

      <AskModal show={showModal} close={() => setShowModal(false)} onPostCreated={() => loadPosts()} user={user} profile={profile} />
    </div>
  )
}

function Discussion({ item, index, liked, bookmarked, onLike, onBookmark, onReplyAdded }) {
  const { user, profile } = useAuth()
  const [replyOpen, setReplyOpen] = useState(false)
  const [replyText, setReplyText] = useState('')
  const [submittingReply, setSubmittingReply] = useState(false)
  const [shared, setShared] = useState(false)

  const authorName = item.authorName || item.user || 'Farmer'
  const initials = authorName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'FA'
  const title = item.title || 'Discussion Question'
  const text = item.content || item.text || ''
  const upvotesCount = item.upvotes !== undefined ? item.upvotes : (item.likes || 0)
  const commentsCount = (item.replies ? item.replies.length : 0) + (item.repliesCount || item.comments || 0)

  const handlePostReply = async (event) => {
    event.preventDefault()
    if (!replyText.trim()) return
    setSubmittingReply(true)
    try {
      const replyData = {
        authorName: profile?.fullName || user?.displayName || 'Community Member',
        authorRole: profile?.role || 'Farmer',
        content: replyText.trim(),
      }
      await addReplyToPost(item.id, replyData)
      setReplyText('')
      setReplyOpen(false)
      if (onReplyAdded) onReplyAdded()
    } catch (error) {
      console.error('Error posting reply:', error)
    } finally {
      setSubmittingReply(false)
    }
  }

  const share = async () => {
    try {
      await navigator.clipboard?.writeText(`${window.location.href}#discussion-${item.id}`)
      setShared(true)
      setTimeout(() => setShared(false), 1800)
    } catch {
      setShared(true)
    }
  }

  return (
    <motion.article id={`discussion-${item.id}`} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .08 }} whileHover={{ y: -3 }} className="rounded-3xl border border-white bg-white/90 p-6 shadow-soft backdrop-blur sm:p-7">
      <div className="flex gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-emerald-400 text-sm font-bold text-white">{initials}</div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <b>{authorName}</b>
            <Pill tone="bg-emerald-100 text-emerald-700">{item.authorRole || item.badge || 'Farmer'}</Pill>
          </div>
          <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
            <MapPin size={13} /> {item.location || 'India'} · {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : item.time || 'Recently'}
          </p>
        </div>
        <button onClick={onBookmark} aria-label="Bookmark discussion" className={bookmarked ? 'text-primary' : 'text-slate-400'}>
          <Bookmark size={20} fill={bookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>

      <h3 className="mt-5 font-heading text-xl font-bold text-[#1B4332] hover:text-primary">{title}</h3>
      <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
      
      <div className="mt-4 flex flex-wrap gap-2">
        {item.crop && <Pill>{item.crop}</Pill>}
        {item.category && <Pill tone="bg-amber-100 text-amber-700">{item.category}</Pill>}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4 text-sm text-slate-500">
        <button onClick={onLike} className={`flex items-center gap-1.5 font-semibold ${liked ? 'text-rose-500' : 'hover:text-rose-500'}`}>
          <Heart size={18} fill={liked ? 'currentColor' : 'none'} /> {upvotesCount} upvotes
        </button>
        <button onClick={() => setReplyOpen(!replyOpen)} className="flex items-center gap-1.5 hover:text-primary">
          <MessageCircle size={18} /> {commentsCount} replies
        </button>
        <span className="flex items-center gap-1.5">
          <Eye size={18} /> {(item.views || 420).toLocaleString()}
        </span>
        <button onClick={share} className="ml-auto flex items-center gap-1.5 hover:text-primary">
          <Share2 size={17} /> {shared ? 'Link copied!' : 'Share'}
        </button>
        <button onClick={() => setReplyOpen(true)} className="rounded-lg bg-primary/10 px-3 py-1.5 font-bold text-primary hover:bg-primary hover:text-white">
          Reply
        </button>
      </div>

      {replyOpen && (
        <form onSubmit={handlePostReply} className="mt-4 rounded-2xl bg-slate-50 p-4">
          <label className="text-sm font-bold text-slate-700">Add your comment / reply</label>
          <textarea
            value={replyText}
            onChange={(event) => setReplyText(event.target.value)}
            rows="3"
            placeholder="Share a helpful answer or recommendation..."
            className="mt-2 w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-primary"
          />
          <div className="mt-2 flex justify-end gap-2">
            <button type="button" onClick={() => setReplyOpen(false)} className="px-3 py-2 text-sm font-bold text-slate-500">Cancel</button>
            <button disabled={submittingReply} className="rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white flex items-center gap-2">
              {submittingReply ? <Loader2 className="animate-spin" size={16} /> : null}
              Post Reply
            </button>
          </div>
        </form>
      )}

      {/* Render Replies */}
      {item.replies && item.replies.map((replyItem, replyIndex) => (
        <div key={replyIndex} className="mt-3 rounded-xl border border-slate-100 bg-white p-3 text-sm">
          <div className="flex justify-between items-center mb-1">
            <b className="text-primary">{replyItem.authorName || 'Community Member'}</b>
            <span className="text-xs text-gray-400">{replyItem.createdAt ? new Date(replyItem.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}</span>
          </div>
          <p className="text-slate-600">{replyItem.content}</p>
        </div>
      ))}
    </motion.article>
  )
}

function Sidebar({ title, icon: Icon, items, chips }) {
  return (
    <section className="rounded-3xl border border-white bg-white/85 p-5 shadow-soft backdrop-blur">
      <div className="flex items-center gap-2">
        <Icon size={19} className="text-primary" />
        <h3 className="font-heading text-lg font-bold text-[#1B4332]">{title}</h3>
      </div>
      {chips ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {chips.map((chip) => <span key={chip} className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">#{chip}</span>)}
        </div>
      ) : (
        <ol className="mt-4 space-y-3">
          {items.map((item, index) => (
            <li key={item} className="flex gap-3 text-sm leading-snug text-slate-700">
              <span className="font-heading font-bold text-primary">{index + 1}</span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

function Contributors() {
  const people = [['1','Pooja Verma','Satara','4,820'],['2','Karan Gill','Ludhiana','4,460'],['3','Nisha Rao','Mysuru','4,210']]
  return (
    <section className="rounded-3xl border border-white bg-white/85 p-5 shadow-soft backdrop-blur">
      <div className="flex items-center gap-2">
        <Users size={19} className="text-primary" />
        <h3 className="font-heading text-lg font-bold text-[#1B4332]">Top contributors</h3>
      </div>
      <div className="mt-4 space-y-3">
        {people.map(([rank,name,village,points]) => (
          <div key={name} className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-700">#{rank}</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">{name.split(' ').map((word) => word[0]).join('')}</div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold">{name}</p>
              <p className="text-xs text-slate-500">{village} · Helpful answers</p>
            </div>
            <b className="text-xs text-primary">{points}</b>
          </div>
        ))}
      </div>
    </section>
  )
}

function AskModal({ show, close, onPostCreated, user, profile }) {
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    category: 'Crop Diseases',
    crop: '',
    location: profile?.location || '',
    content: '',
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await createCommunityPost({
        ...formData,
        authorName: profile?.fullName || user?.displayName || 'Farmer',
        authorRole: profile?.role || 'Farmer',
        authorAvatar: user?.photoURL || '',
      })
      close()
      if (onPostCreated) onPostCreated()
    } catch (err) {
      console.error('Error publishing post:', err)
      alert('Could not post discussion. Try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <motion.form initial={{ opacity: 0, scale: .95, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .95 }} onSubmit={handleSubmit} className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-primary">NEW COMMUNITY POST</p>
                <h2 className="font-heading text-2xl font-bold text-[#1B4332]">Start a discussion</h2>
              </div>
              <button type="button" onClick={close} className="rounded-full p-2 text-slate-500 hover:bg-slate-100"><X size={20} /></button>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <ModalField label="Discussion title" className="sm:col-span-2">
                <input required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="What would you like to ask?" />
              </ModalField>
              <ModalField label="Category">
                <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
                  <option>Crop Diseases</option>
                  <option>Market Prices</option>
                  <option>Weather</option>
                  <option>Expert Advice</option>
                  <option>Organic Farming</option>
                </select>
              </ModalField>
              <ModalField label="Crop name">
                <input value={formData.crop} onChange={(e) => setFormData({ ...formData, crop: e.target.value })} placeholder="e.g. Tomato, Rice" />
              </ModalField>
              <ModalField label="Location" className="sm:col-span-2">
                <input value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} placeholder="Village, district, state" />
              </ModalField>
              <ModalField label="Description" className="sm:col-span-2">
                <textarea required value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} rows="4" placeholder="Share the details that will help the community answer..." />
              </ModalField>
            </div>
            <div className="mt-6 flex gap-3">
              <button type="button" onClick={close} className="flex-1 rounded-xl border border-slate-200 py-3 font-bold text-slate-700 hover:bg-slate-50">Cancel</button>
              <button disabled={submitting} className="flex-1 rounded-xl bg-primary py-3 font-bold text-white hover:bg-[#1B5E20] flex items-center justify-center gap-2">
                {submitting ? <Loader2 className="animate-spin" size={18} /> : null}
                Publish Discussion
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ModalField({ label, children, className = '' }) {
  return (
    <label className={`block text-sm font-semibold text-slate-700 ${className}`}>
      <span>{label}</span>
      <div className="mt-1 [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-slate-200 [&_input]:p-3 [&_select]:w-full [&_select]:rounded-xl [&_select]:border [&_select]:border-slate-200 [&_select]:p-3 [&_textarea]:w-full [&_textarea]:rounded-xl [&_textarea]:border [&_textarea]:border-slate-200 [&_textarea]:p-3">
        {children}
      </div>
    </label>
  )
}

