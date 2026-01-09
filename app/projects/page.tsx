import { FiGithub, FiExternalLink } from 'react-icons/fi'

export default function Projects() {
  const projects = [
    {
      title: 'Project One',
      description: 'A full-stack web application built with modern technologies. Features include user authentication, real-time updates, and responsive design.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'TypeScript'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      image: '/api/placeholder/600/400',
    },
    {
      title: 'Project Two',
      description: 'An innovative mobile app that solves real-world problems. Built with React Native and integrated with various APIs.',
      technologies: ['React Native', 'Firebase', 'Redux'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      image: '/api/placeholder/600/400',
    },
    {
      title: 'Project Three',
      description: 'A machine learning project that demonstrates advanced data processing and model training techniques.',
      technologies: ['Python', 'TensorFlow', 'Pandas', 'Scikit-learn'],
      githubUrl: 'https://github.com',
      liveUrl: null,
      image: '/api/placeholder/600/400',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Coding Projects</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A collection of my technical projects, from web applications to machine learning experiments
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
            >
              <div className="h-48 bg-gradient-to-br from-primary-400 to-primary-600"></div>
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-3">{project.title}</h2>
                <p className="text-gray-600 mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition"
                    >
                      <FiGithub size={20} />
                      <span>GitHub</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition"
                    >
                      <FiExternalLink size={20} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
