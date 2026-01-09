import Link from 'next/link'
import { FiBookOpen, FiCalendar, FiArrowRight } from 'react-icons/fi'

export default function Stories() {
  const stories = [
    {
      title: 'The Last Sunset',
      excerpt: 'A tale of reflection and discovery as a traveler encounters a mysterious town where time seems to stand still.',
      date: '2024-01-20',
      genre: 'Fiction',
      slug: 'the-last-sunset',
    },
    {
      title: 'Digital Dreams',
      excerpt: 'In a world where memories can be digitized, a young programmer discovers the cost of preserving the past.',
      date: '2024-01-12',
      genre: 'Science Fiction',
      slug: 'digital-dreams',
    },
    {
      title: 'The Coffee Shop Chronicles',
      excerpt: 'A collection of interconnected stories about the lives that intersect at a small neighborhood coffee shop.',
      date: '2024-01-05',
      genre: 'Slice of Life',
      slug: 'coffee-shop-chronicles',
    },
  ]

  const genres = ['All', 'Fiction', 'Science Fiction', 'Slice of Life', 'Mystery', 'Fantasy']

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <FiBookOpen className="text-primary-600" size={48} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Short Stories</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Creative writing and fictional narratives exploring various themes and genres
          </p>
        </div>

        {/* Genre Filter */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {genres.map((genre) => (
            <button
              key={genre}
              className="px-4 py-2 bg-white rounded-lg text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition shadow"
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Stories List */}
        <div className="space-y-6">
          {stories.map((story, index) => (
            <article
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition"
            >
              <div className="mb-4">
                <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                  {story.genre}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-primary-600 transition">
                <Link href={`/stories/${story.slug}`}>{story.title}</Link>
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">{story.excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-2">
                  <FiCalendar size={16} />
                  <span>{new Date(story.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
              </div>
              <Link
                href={`/stories/${story.slug}`}
                className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition"
              >
                Read story <FiArrowRight size={18} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
