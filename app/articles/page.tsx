import { FiCalendar, FiClock, FiExternalLink } from 'react-icons/fi'

export default function Articles() {
  // Your Medium profile URL
  const mediumProfileUrl = 'https://medium.com/@roninwinter'
  
  // Update these with your actual Medium article URLs
  // You can find the URLs by going to your Medium articles and copying the link
  const articles = [
    {
      title: 'The Limits of Language',
      excerpt: 'In this article, I explore the limits of language and how it can be used to understand the world.',
      date: '2020-05-13',
      readTime: '3 min read',
      category: 'Philosophy',
      mediumUrl: `https://medium.com/the-philosophers-stone/the-limits-of-language-1c9febe85350`,
    },
    {
      title: 'Can Androids Experience Qualia',
      excerpt: 'An exposition of 3 viewpoints on whether AI is able to be conscious.',
      date: '2019-02-12',
      readTime: '9 min read',
      category: 'AI & Philosophy',
      mediumUrl: `https://medium.com/hackernoon/can-androids-experience-qualia-a846abb3c2a8`,
    },
    {
      title: 'The Absurdity of Existence',
      excerpt: 'Albert Camus\'s exploration of the absurdity of existence and the human condition.',
      date: '2024-01-05',
      readTime: '4 min read',
      category: 'Philosophy',
      mediumUrl: `https://medium.com/the-philosophers-stone/absurdity-of-existence-31ba14ceed2`,
    },
  ]

  const categories = ['All', 'Philosophy', 'AI & Philosophy']

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Articles</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
            Philosophical articles exploring consciousness, existence, language, and the nature of reality
          </p>
          <a
            href={mediumProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition shadow-lg"
          >
            <span className="text-lg font-bold">M</span>
            <span>View All Articles on Medium</span>
            <FiExternalLink size={18} />
          </a>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 bg-white rounded-lg text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition shadow"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Articles List */}
        <div className="space-y-6">
          {articles.map((article, index) => (
            <article
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition"
            >
              <div className="mb-4">
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                  {article.category}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-primary-600 transition">
                <a
                  href={article.mediumUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-600 transition"
                >
                  {article.title}
                </a>
              </h2>
              <p className="text-gray-600 mb-4">{article.excerpt}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center gap-2">
                  <FiCalendar size={16} />
                  <span>{new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiClock size={16} />
                  <span>{article.readTime}</span>
                </div>
              </div>
              <a
                href={article.mediumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition"
              >
                Read on Medium <FiExternalLink size={18} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
