import Image from 'next/image'
import React from 'react'

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-900 text-white flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side: Text */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Design. Build. Launch.
          </h1>
          <p className="text-lg text-gray-300 mb-8">
            Create stunning, high-performance web experiences with Next.js 15, TypeScript, and Tailwind CSS. Modern UI, blazing speed, and SEO ready.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-white text-blue-700 font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition"
          >
            Start Your Project
          </a>
        </div>

        {/* Right Side: Image in Glass Card */}
        <div className="relative bg-white/10 backdrop-blur-md p-4 md:p-6 rounded-2xl shadow-2xl">
          <div className="relative w-full h-72 md:h-96 rounded-xl overflow-hidden">
            <Image
              src="/agency.webp"
              alt="Modern Design"
              layout="fill"
              objectFit="cover"
              className="rounded-xl"
              priority
            />
          </div>
        </div>

      </div>
    </div>
  )
}

export default Home
