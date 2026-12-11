import React, { useState, useMemo } from 'react';
import {
  Coffee,
  Croissant,
  BookOpen,
  Sparkles,
  Plus,
  Check,
  Search,
  TabletSmartphone,
  Package,
  Clock,
  Star,
  Radio,
  Eye,
  X,
} from 'lucide-react';
import {
  MARKETPLACE_CATEGORIES,
  COFFEE_ITEMS,
  BAKERY_ITEMS,
  BOOK_ITEMS,
  PASS_ITEMS,
  formatLKR,
} from '../data/cafeData';
import { ProductArtwork, BookCoverArt } from './ArtIllustrations';

const CATEGORY_ICONS = {
  coffee: Coffee,
  bakery: Croissant,
  books: BookOpen,
  passes: Sparkles,
};

const BOOK_GENRES = ['All', 'Fiction', 'Non-Fiction', 'Tech & IS'];

export default function MarketplaceSection({ onAddToCart }) {
  const [activeTab, setActiveTab] = useState('coffee');
  const [bookGenre, setBookGenre] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookFormats, setBookFormats] = useState(() =>
    Object.fromEntries(BOOK_ITEMS.map((b) => [b.id, 'physical']))
  );
  const [justAddedKey, setJustAddedKey] = useState(null);
  const [arBookModal, setArBookModal] = useState(null);

  const toggleBookFormat = (bookId, format) => {
    setBookFormats((prev) => ({ ...prev, [bookId]: format }));
  };

  const triggerAddedFeedback = (key) => {
    setJustAddedKey(key);
    setTimeout(() => {
      setJustAddedKey((curr) => (curr === key ? null : curr));
    }, 1300);
  };

  const handleAddRegularItem = (item) => {
    onAddToCart({
      cartKey: item.id,
      id: item.id,
      name: item.name,
      category: item.category,
      price: item.price,
      subtitle: item.badge || item.period || 'Brew & Browse',
      illustration: item.illustration,
    });
    triggerAddedFeedback(item.id);
  };

  const handleAddBook = (book) => {
    const format = bookFormats[book.id] || 'physical';
    const price = format === 'digital' ? book.digitalPrice : book.physicalPrice;
    const formatLabel =
      format === 'digital' ? 'Digital E-Book + Audiobook' : `Physical Hardcover (${book.rfidTag})`;
    const cartKey = `${book.id}-${format}`;

    onAddToCart({
      cartKey,
      id: book.id,
      name: book.title,
      category: 'books',
      price,
      subtitle: `${book.author} · ${formatLabel}`,
      coverTheme: book.coverTheme,
      genre: book.genre,
      format,
    });
    triggerAddedFeedback(cartKey);
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (activeTab === 'coffee') {
      return COFFEE_ITEMS.filter(
        (i) =>
          !q ||
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          i.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    if (activeTab === 'bakery') {
      return BAKERY_ITEMS.filter(
        (i) =>
          !q ||
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q)
      );
    }
    if (activeTab === 'books') {
      return BOOK_ITEMS.filter((b) => {
        const genreMatch = bookGenre === 'All' || b.genre === bookGenre;
        const queryMatch =
          !q ||
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.genre.toLowerCase().includes(q);
        return genreMatch && queryMatch;
      });
    }
    return PASS_ITEMS.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.target.toLowerCase().includes(q)
    );
  }, [activeTab, bookGenre, searchQuery]);

  return (
    <section id="marketplace" className="py-16 lg:py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#A67E56] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Omnichannel Marketplace
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3C2A21]">
              Craft Coffee, Fresh Bakery &amp; Curated Books
            </h2>
            <p className="mt-2.5 text-[#57534E] text-sm sm:text-base">
              Order directly from your Table QR in Colombo 07 or schedule doorstep delivery. Switch
              any book between RFID-tagged print editions and instant Digital E-Book + Audiobook access.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#8C7A6B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search brews, pastries, books..."
              aria-label="Search marketplace items"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#3C2A21]/15 text-sm text-[#1E1E1E] placeholder-[#8C7A6B] focus:outline-none focus:ring-2 focus:ring-[#C8A27A] shadow-warm-sm"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-8" role="tablist" aria-label="Marketplace Categories">
          {MARKETPLACE_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#3C2A21] text-[#FAF7F2] shadow-warm'
                    : 'bg-white text-[#3C2A21] border border-[#3C2A21]/12 hover:bg-[#F3EAE0]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#C8A27A]' : 'text-[#A67E56]'}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Book Genre Sub-filter Bar */}
        {activeTab === 'books' && (
          <div className="flex flex-wrap items-center justify-between gap-4 mb-7 p-3.5 rounded-2xl bg-white border border-[#3C2A21]/10 shadow-warm-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6B574B] mr-1">
                Genre:
              </span>
              {BOOK_GENRES.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  onClick={() => setBookGenre(genre)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    bookGenre === genre
                      ? 'bg-[#C8A27A] text-[#1E1E1E]'
                      : 'bg-[#FAF7F2] text-[#57534E] hover:bg-[#EFE7DC]'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3C2A21]">
              <Radio className="w-3.5 h-3.5 text-emerald-600" />
              <span>Toggle Physical RFID Print vs. Digital E-Book/Audio on any title</span>
            </div>
          </div>
        )}

        {/* Grid Output */}
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-[#3C2A21]/10 shadow-warm-sm">
            <p className="font-serif text-xl font-bold text-[#3C2A21]">
              No matching items in this category
            </p>
            <p className="text-sm text-[#57534E] mt-1">
              Try clearing your search query or switching tabs.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setBookGenre('All');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#3C2A21] text-[#FAF7F2] text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : activeTab === 'coffee' || activeTab === 'bakery' ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const isAdded = justAddedKey === item.id;
              return (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#3C2A21]/10 shadow-warm-sm hover:shadow-warm transition-all duration-300 overflow-hidden flex flex-col"
                >
                  <div className="relative h-44 overflow-hidden">
                    <ProductArtwork type={item.illustration} />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#3C2A21]/90 text-[#FAF7F2] text-[11px] font-bold">
                      {item.badge}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-[#3C2A21] text-[11px] font-bold shadow-sm">
                      <Clock className="w-3 h-3 text-[#C8A27A]" />
                      {item.prepTime}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-xl font-bold text-[#3C2A21] leading-snug">
                          {item.name}
                        </h3>
                        <span className="shrink-0 font-extrabold text-base text-[#3C2A21]">
                          {formatLKR(item.price)}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#A67E56] mt-1">{item.calories}</p>
                      <p className="text-sm text-[#57534E] mt-2.5 leading-relaxed">
                        {item.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-3.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full bg-[#FAF7F2] border border-[#3C2A21]/10 text-[11px] font-semibold text-[#57534E]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddRegularItem(item)}
                      className={`mt-5 w-full py-2.5 px-4 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 transition-all duration-200 ${
                        isAdded
                          ? 'bg-emerald-700 text-white'
                          : 'bg-[#3C2A21] hover:bg-[#2A1D17] text-[#FAF7F2]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Added to Cart</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 text-[#C8A27A]" />
                          <span>Add to Order · {formatLKR(item.price)}</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : activeTab === 'books' ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((book) => {
              const format = bookFormats[book.id] || 'physical';
              const activePrice = format === 'digital' ? book.digitalPrice : book.physicalPrice;
              const cartKey = `${book.id}-${format}`;
              const isAdded = justAddedKey === cartKey;

              return (
                <article
                  key={book.id}
                  className="bg-white rounded-2xl border border-[#3C2A21]/10 shadow-warm-sm hover:shadow-warm transition-all duration-300 p-5 flex flex-col justify-between"
                >
                  <div>
                    <BookCoverArt
                      title={book.title}
                      author={book.author}
                      genre={book.genre}
                      coverTheme={book.coverTheme}
                      format={format}
                    />

                    <div className="mt-4 flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1 font-bold text-[#3C2A21]">
                        <Star className="w-3.5 h-3.5 fill-[#C8A27A] text-[#C8A27A]" />
                        {book.rating} · {book.pages} pages
                      </span>
                      <button
                        type="button"
                        onClick={() => setArBookModal(book)}
                        className="inline-flex items-center gap-1 font-bold text-[#A67E56] hover:text-[#3C2A21] transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>AR Preview</span>
                      </button>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-[#3C2A21] mt-2 leading-snug">
                      {book.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#6B574B] mt-0.5">by {book.author}</p>
                    <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
                      {book.description}
                    </p>

                    {/* Physical vs Digital Toggle */}
                    <div className="mt-4 p-1 rounded-xl bg-[#FAF7F2] border border-[#3C2A21]/12 grid grid-cols-2 gap-1">
                      <button
                        type="button"
                        onClick={() => toggleBookFormat(book.id, 'physical')}
                        className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-bold transition-all ${
                          format === 'physical'
                            ? 'bg-[#3C2A21] text-[#FAF7F2] shadow-sm'
                            : 'text-[#57534E] hover:text-[#3C2A21]'
                        }`}
                      >
                        <Package className="w-3.5 h-3.5" />
                        <span>Physical</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleBookFormat(book.id, 'digital')}
                        className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-bold transition-all ${
                          format === 'digital'
                            ? 'bg-[#C8A27A] text-[#1E1E1E] shadow-sm'
                            : 'text-[#57534E] hover:text-[#3C2A21]'
                        }`}
                      >
                        <TabletSmartphone className="w-3.5 h-3.5" />
                        <span>E-Book / Audio</span>
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between text-[11px] font-medium text-[#6B574B]">
                      <span>
                        {format === 'physical'
                          ? `${book.stockCount} copies in Colombo 07 · ${book.rfidTag}`
                          : 'Instant EPUB + Narrated Audiobook'}
                      </span>
                      <span className="font-extrabold text-sm text-[#3C2A21]">
                        {formatLKR(activePrice)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddBook(book)}
                    className={`mt-4 w-full py-2.5 px-4 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 transition-all duration-200 ${
                      isAdded
                        ? 'bg-emerald-700 text-white'
                        : 'bg-[#3C2A21] hover:bg-[#2A1D17] text-[#FAF7F2]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added ({format === 'digital' ? 'Digital' : 'Physical'})</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 text-[#C8A27A]" />
                        <span>Add {format === 'digital' ? 'E-Book/Audio' : 'Book'} · {formatLKR(activePrice)}</span>
                      </>
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        ) : (
          /* Book & Brew Passes */
          <div className="grid md:grid-cols-3 gap-6">
            {filteredItems.map((pass) => {
              const isAdded = justAddedKey === pass.id;
              return (
                <article
                  key={pass.id}
                  className="bg-white rounded-2xl border border-[#3C2A21]/12 shadow-warm-sm hover:shadow-warm transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="h-36 overflow-hidden relative">
                      <ProductArtwork type={pass.illustration} />
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#C8A27A] text-[#1E1E1E] text-[11px] font-extrabold">
                        {pass.badge}
                      </span>
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#A67E56]">
                        {pass.target}
                      </p>
                      <h3 className="font-serif text-2xl font-bold text-[#3C2A21] mt-1">
                        {pass.name}
                      </h3>
                      <div className="mt-3 flex items-baseline gap-1.5">
                        <span className="text-2xl font-extrabold text-[#3C2A21]">
                          {formatLKR(pass.price)}
                        </span>
                        <span className="text-xs font-semibold text-[#6B574B]">/ {pass.period}</span>
                      </div>

                      <ul className="mt-5 space-y-2.5">
                        {pass.perks.map((perk) => (
                          <li key={perk} className="flex items-start gap-2 text-sm text-[#4A3E37]">
                            <Check className="w-4 h-4 text-[#C8A27A] shrink-0 mt-0.5" />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => handleAddRegularItem(pass)}
                      className={`w-full py-3 px-4 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 transition-all ${
                        isAdded
                          ? 'bg-emerald-700 text-white'
                          : 'bg-[#3C2A21] hover:bg-[#2A1D17] text-[#FAF7F2]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Pass Added to Cart</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 text-[#C8A27A]" />
                          <span>Subscribe Now · {formatLKR(pass.price)}</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* AR Book Quick Preview Modal */}
      {arBookModal && (
        <div
          className="fixed inset-0 z-50 bg-[#1E1E1E]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setArBookModal(null)}
        >
          <div
            className="bg-[#FAF7F2] rounded-2xl max-w-lg w-full p-6 border border-[#3C2A21]/15 shadow-warm-lg relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setArBookModal(null)}
              aria-label="Close AR preview"
              className="absolute top-4 right-4 p-2 rounded-xl bg-white text-[#3C2A21] hover:bg-[#EFE7DC]"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3C2A21] text-[#C8A27A] text-xs font-bold mb-3">
              <Eye className="w-3.5 h-3.5" />
              <span>WebAR Book Jacket Preview · {arBookModal.rfidTag}</span>
            </div>
            <BookCoverArt
              title={arBookModal.title}
              author={arBookModal.author}
              genre={arBookModal.genre}
              coverTheme={arBookModal.coverTheme}
              format={bookFormats[arBookModal.id] || 'physical'}
            />
            <div className="mt-4 bg-white rounded-xl p-4 border border-[#3C2A21]/10">
              <p className="text-xs font-bold uppercase tracking-wider text-[#A67E56]">
                Excerpt &amp; AR Spatial Notes
              </p>
              <p className="text-sm text-[#1E1E1E] mt-1.5 leading-relaxed italic">
                “{arBookModal.arPreviewSnippet}”
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="text-xs text-[#57534E]">
                Shelf Stock: <strong>{arBookModal.stockCount} RFID copies</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  handleAddBook(arBookModal);
                  setArBookModal(null);
                }}
                className="px-4 py-2.5 rounded-xl bg-[#3C2A21] text-[#FAF7F2] text-xs font-bold hover:bg-[#2A1D17]"
              >
                Add Selected Format to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
