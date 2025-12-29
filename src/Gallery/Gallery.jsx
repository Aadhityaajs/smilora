import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2 } from 'lucide-react';

function Gallery() {
    const [selectedImage, setSelectedImage] = useState(null);
    const [currentCategory, setCurrentCategory] = useState('all');

    const galleryImages = [
        {
            id: 1,
            category: 'clinic',
            title: 'Reception Area',
            image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80',
            description: 'Modern and welcoming reception area'
        },
        {
            id: 2,
            category: 'clinic',
            title: 'Treatment Room',
            image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80',
            description: 'State-of-the-art treatment facilities'
        },
        {
            id: 3,
            category: 'clinic',
            title: 'Sterilization Room',
            image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80',
            description: 'Advanced sterilization equipment'
        },
        {
            id: 4,
            category: 'treatment',
            title: 'Dental Procedure',
            image: 'https://images.unsplash.com/photo-1598531228433-d9f0ff27a4b7?w=800&q=80',
            description: 'Professional dental care in action'
        },
        {
            id: 5,
            category: 'treatment',
            title: 'Cosmetic Treatment',
            image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80',
            description: 'Advanced cosmetic procedures'
        },
        {
            id: 6,
            category: 'treatment',
            title: 'Consultation',
            image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80',
            description: 'Personalized patient consultation'
        },
        {
            id: 7,
            category: 'results',
            title: 'Smile Transformation',
            image: 'https://images.unsplash.com/photo-1609840114035-3c981a782dfe?w=800&q=80',
            description: 'Beautiful smile makeover results'
        },
        {
            id: 8,
            category: 'results',
            title: 'Teeth Whitening Result',
            image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=80',
            description: 'Bright and confident smiles'
        },
        {
            id: 9,
            category: 'clinic',
            title: 'Waiting Area',
            image: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=800&q=80',
            description: 'Comfortable waiting lounge'
        }
    ];

    const categories = [
        { id: 'all', name: 'All Images', count: galleryImages.length },
        { id: 'clinic', name: 'Clinic Interiors', count: galleryImages.filter(img => img.category === 'clinic').length },
        { id: 'treatment', name: 'Treatment Setup', count: galleryImages.filter(img => img.category === 'treatment').length },
        { id: 'results', name: 'Before & After', count: galleryImages.filter(img => img.category === 'results').length }
    ];

    const filteredImages = currentCategory === 'all'
        ? galleryImages
        : galleryImages.filter(img => img.category === currentCategory);

    const openLightbox = (image) => {
        setSelectedImage(image);
    };

    const closeLightbox = () => {
        setSelectedImage(null);
    };

    const navigateImage = (direction) => {
        const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
        let newIndex;

        if (direction === 'next') {
            newIndex = currentIndex === filteredImages.length - 1 ? 0 : currentIndex + 1;
        } else {
            newIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;
        }

        setSelectedImage(filteredImages[newIndex]);
    };

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 py-20 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-block mb-4">
                        <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                            Our Work
                        </span>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                        Gallery
                    </h2>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                        Take a virtual tour of our modern clinic and see the results we achieve
                    </p>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map(category => (
                        <button
                            key={category.id}
                            onClick={() => setCurrentCategory(category.id)}
                            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                                currentCategory === category.id
                                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-600/30'
                                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                            }`}
                        >
                            {category.name}
                            <span className={`ml-2 text-sm ${
                                currentCategory === category.id ? 'text-white/80' : 'text-gray-500'
                            }`}>
                                ({category.count})
                            </span>
                        </button>
                    ))}
                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredImages.map((image) => (
                        <div
                            key={image.id}
                            className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer hover:-translate-y-2"
                            onClick={() => openLightbox(image)}
                        >
                            <div className="relative h-72 overflow-hidden">
                                <img
                                    src={image.image}
                                    alt={image.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                {/* Hover Overlay */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="text-center text-white px-4">
                                        <Maximize2 className="w-12 h-12 mx-auto mb-3" strokeWidth={1.5} />
                                        <h3 className="text-lg font-bold mb-1">{image.title}</h3>
                                        <p className="text-sm text-white/90">{image.description}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Image Info */}
                            <div className="p-4">
                                <h3 className="font-bold text-gray-900 mb-1">{image.title}</h3>
                                <p className="text-sm text-gray-600">{image.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredImages.length === 0 && (
                    <div className="text-center py-20">
                        <ImageIcon className="w-20 h-20 text-gray-300 mx-auto mb-4" strokeWidth={1.5} />
                        <p className="text-gray-500 text-lg">No images found in this category</p>
                    </div>
                )}
            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
                    {/* Close Button */}
                    <button
                        onClick={closeLightbox}
                        className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
                        aria-label="Close lightbox"
                    >
                        <X className="w-6 h-6 text-white" strokeWidth={2} />
                    </button>

                    {/* Previous Button */}
                    <button
                        onClick={() => navigateImage('prev')}
                        className="absolute left-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
                        aria-label="Previous image"
                    >
                        <ChevronLeft className="w-6 h-6 text-white" strokeWidth={2} />
                    </button>

                    {/* Next Button */}
                    <button
                        onClick={() => navigateImage('next')}
                        className="absolute right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
                        aria-label="Next image"
                    >
                        <ChevronRight className="w-6 h-6 text-white" strokeWidth={2} />
                    </button>

                    {/* Image Container */}
                    <div className="max-w-6xl max-h-[90vh] w-full">
                        <img
                            src={selectedImage.image}
                            alt={selectedImage.title}
                            className="w-full h-full object-contain rounded-2xl"
                        />
                        <div className="mt-6 text-center">
                            <h3 className="text-2xl font-bold text-white mb-2">{selectedImage.title}</h3>
                            <p className="text-white/80">{selectedImage.description}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Note */}
            <div className="mt-12 text-center">
                <div className="inline-block bg-white rounded-2xl px-8 py-4 border border-gray-200 shadow-md">
                    <p className="text-sm text-gray-600">
                        📸 All before & after images are displayed with <span className="font-bold">patient consent</span>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Gallery;
