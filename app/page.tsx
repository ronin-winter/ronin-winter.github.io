import Link from 'next/link'
import { FiCode, FiBook, FiBookOpen, FiMic } from 'react-icons/fi'

export default function Home() {
  const sections = [
    {
      title: 'Projects',
      description: 'Explore my coding projects and technical work',
      icon: FiCode,
      href: '/projects',
      color: 'bg-blue-500',
    },
    {
      title: 'Articles',
      description: 'Read my technical articles and blog posts',
      icon: FiBook,
      href: '/articles',
      color: 'bg-purple-500',
    },
    {
      title: 'Stories',
      description: 'Discover my creative writing and short stories',
      icon: FiBookOpen,
      href: '/stories',
      color: 'bg-orange-500',
    },
    {
      title: 'Podcast',
      description: 'Listen to my podcast episodes',
      icon: FiMic,
      href: '/podcast',
      color: 'bg-red-500',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
              Welcome to My Personal Website
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              Developer, Writer, and Podcaster sharing projects, thoughts, and stories
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/projects"
                className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition shadow-lg"
              >
                View Projects
              </Link>
              <Link
                href="/articles"
                className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition shadow-lg"
              >
                Read Articles
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sections Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Explore My Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sections.map((section) => {
              const Icon = section.icon
              return (
                <Link
                  key={section.href}
                  href={section.href}
                  className="group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 hover:border-primary-300"
                >
                  <div className={`${section.color} p-6`}>
                    <Icon className="text-white" size={48} />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition">
                      {section.title}
                    </h3>
                    <p className="text-gray-600">{section.description}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            About Me
          </h2>
          <div className="bg-white rounded-xl shadow-lg p-8">
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Welcome! I'm a passionate developer, writer, and content creator. This website
              serves as a central hub for my work across different mediums.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Whether you're interested in my technical projects, want to read my articles,
              enjoy short stories, or listen to my podcast, you'll find it all here. Feel free
              to explore and get in touch!
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
