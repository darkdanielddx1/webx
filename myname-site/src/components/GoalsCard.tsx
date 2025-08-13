'use client'

export default function GoalsCard() {
  const goals = [
    {
      icon: '🚀',
      title: 'Innovation',
      description: 'Pushing the boundaries of what\'s possible in technology'
    },
    {
      icon: '💡',
      title: 'Problem Solving',
      description: 'Creating elegant solutions to complex challenges'
    },
    {
      icon: '🌍',
      title: 'Impact',
      description: 'Building products that make a difference in people\'s lives'
    },
    {
      icon: '📚',
      title: 'Learning',
      description: 'Continuously expanding knowledge and skills'
    }
  ]

  return (
    <section className="py-20 px-4 bg-gray-900/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 mb-6">
            My Goals
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Driven by a vision to create meaningful technology that empowers and inspires
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {goals.map((goal, index) => (
            <div
              key={index}
              className="group p-6 bg-gray-800/30 border border-gray-700 rounded-xl hover:border-cyan-400/50 hover:bg-gray-800/50 transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {goal.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {goal.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {goal.description}
              </p>
              
              {/* Hover effect line */}
              <div className="w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-600 mt-4 group-hover:w-full transition-all duration-300" />
            </div>
          ))}
        </div>
        
        {/* Additional motivation */}
        <div className="text-center mt-16">
          <div className="inline-block p-8 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-2xl">
            <p className="text-xl text-gray-300 italic">
              &quot;The best way to predict the future is to invent it.&quot;
            </p>
            <p className="text-cyan-400 mt-2">- Alan Kay</p>
          </div>
        </div>
      </div>
    </section>
  )
}
