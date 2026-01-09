import { FiPlay, FiCalendar, FiClock, FiHeadphones } from 'react-icons/fi'

export default function Podcast() {
  // Spotify podcast URL
  const spotifyPodcastUrl = 'https://open.spotify.com/show/2ToVkWn8DPfVoAIH0vvFCC?si=613f80689d8642f8'
  
  // Extract show ID from URL for embed
  const getShowId = (url: string) => {
    const match = url.match(/show\/([a-zA-Z0-9]+)/)
    return match ? match[1] : ''
  }
  const showId = getShowId(spotifyPodcastUrl)
  
  // Podcast information
  const podcastName = "Plato's Cave Podcast"
  const podcastDescription = 'An Artificial Intelligence student and an International & European Law student find solace from their rather mundane lives through discourse. Where they discuss and philosophize over the absurdity of existence, the ongoing political and socio-economic narratives, and the unravelling of the illusory figment that we call reality.'

  const episodes = [
    {
      title: "#2 — The Implications of Plato's Cave towards Ideology and Reality",
      description: "In this episode, we give an introduction to the theory behind Plato's Cave. We then discuss the implications it has on ideology, truth, and how we are limited in our knowledge of reality.",
      date: '2022-05-02',
      duration: '56 min',
      spotifyUrl: `https://open.spotify.com/episode/7E4WPZW0ehWxgZxx0oVN7Z?si=d405e973ac144af6`,
    },
    {
      title: '#1 — Introduction: Flow state, Echo Chamber, and the illusion of the Self',
      description: 'In our very first episode, we give a brief introduction to what our podcast is about. We discuss our background and upbringing and how that shaped our inspirations and interests. Our discussion then segues into a host of different topics including the absurdity of existence, the flow state, echo chambers, and the breakdown of the illusion of the Self.',
      date: '2021-12-19',
      duration: '1 hr 18 min',
      spotifyUrl: `https://open.spotify.com/episode/4Td6g06a6bqPIWUScyJ43u?si=78b8034aeff24bd2`,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <FiHeadphones className="text-primary-600" size={48} />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Podcast</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Philosophical discourse on existence, reality, and the narratives that shape our world
          </p>
        </div>

        {/* Podcast Info */}
        <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl shadow-lg p-8 mb-8 text-white">
          <h2 className="text-2xl font-bold mb-4">{podcastName}</h2>
          <p className="text-primary-100 mb-6">
            {podcastDescription}
          </p>
          
          {/* Spotify Embed Widget */}
          {showId && (
            <div className="mb-6">
              <iframe
                style={{ borderRadius: '12px' }}
                src={`https://open.spotify.com/embed/show/${showId}?utm_source=generator&theme=0`}
                width="100%"
                height="352"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="rounded-lg"
              ></iframe>
            </div>
          )}

          <div className="flex flex-wrap gap-4">
            <a
              href={spotifyPodcastUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg flex items-center gap-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.84-.179-.84-.66 0-.419.36-.719.78-.84 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.24 1.021zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z"/>
              </svg>
              Listen on Spotify
            </a>
            <a
              href="https://podcasts.apple.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg"
            >
              Listen on Apple Podcasts
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg"
            >
              Watch on YouTube
            </a>
          </div>
        </div>

        {/* Episodes List */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest Episodes</h2>
          {episodes.map((episode, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition"
            >
              <div className="flex items-start gap-6">
                <a
                  href={episode.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center hover:bg-primary-700 transition shadow-lg"
                  aria-label={`Play ${episode.title} on Spotify`}
                >
                  <FiPlay size={24} className="ml-1" />
                </a>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{episode.title}</h3>
                  <p className="text-gray-600 mb-4">{episode.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <FiCalendar size={16} />
                      <span>{new Date(episode.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiClock size={16} />
                      <span>{episode.duration}</span>
                    </div>
                  </div>
                  <a
                    href={episode.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-3 text-primary-600 hover:text-primary-700 font-medium transition"
                  >
                    Listen on Spotify
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
