import React, { useState } from 'react'

export default function BookViewer({ images }) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [viewMode, setViewMode] = useState('carousel') // 'carousel' or 'grid'

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
    }

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
    }

    if (!images || images.length === 0) {
        return <div className="text-white">No images to display</div>
    }

    return (
        <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700 flex flex-col items-center">
            <div className="w-full flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-gray-200">
                    {viewMode === 'carousel' ? `Page ${currentIndex + 1} of ${images.length}` : 'All Images'}
                </h2>
                <div className="flex gap-2 bg-gray-700 p-1 rounded-lg">
                    <button
                        onClick={() => setViewMode('carousel')}
                        className={`px-4 py-2 rounded-md transition-colors ${viewMode === 'carousel' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
                    >
                        Carousel
                    </button>
                    <button
                        onClick={() => setViewMode('grid')}
                        className={`px-4 py-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-600'}`}
                    >
                        Grid
                    </button>
                </div>
            </div>

            {viewMode === 'carousel' ? (
                <>
                    <div className="relative w-full max-w-4xl aspect-[4/3] bg-gray-900 rounded-lg overflow-hidden shadow-lg mb-8 group">
                        <img
                            src={images[currentIndex].url}
                            alt={`Page ${currentIndex + 1}`}
                            className="w-full h-full object-contain transition-transform duration-500 ease-in-out"
                        />

                        <button
                            onClick={prevSlide}
                            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                            </svg>
                        </button>

                        <button
                            onClick={nextSlide}
                            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                            </svg>
                        </button>
                    </div>

                    <div className="flex gap-2 overflow-x-auto max-w-full pb-2 px-4 scrollbar-hide">
                        {images.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentIndex(idx)}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${currentIndex === idx ? 'bg-blue-500 scale-125' : 'bg-gray-600 hover:bg-gray-500'
                                    }`}
                                aria-label={`Go to page ${idx + 1}`}
                            />
                        ))}
                    </div>
                </>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                    {images.map((img, idx) => (
                        <button
                            key={idx}
                            onClick={() => {
                                setCurrentIndex(idx)
                                setViewMode('carousel')
                            }}
                            className="relative aspect-square bg-gray-900 rounded-lg overflow-hidden hover:ring-2 hover:ring-blue-500 transition-all group"
                        >
                            <img
                                src={img.url}
                                alt={`Page ${idx + 1}`}
                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs p-1 text-center">
                                Image {idx + 1}
                            </div>
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}
