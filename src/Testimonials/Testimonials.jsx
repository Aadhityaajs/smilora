import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, Heart } from 'lucide-react';

function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const testimonials = [
        {
            id: 1,
            name: "Priya Sharma",
            treatment: "Dental Cleaning & Teeth Whitening",
            rating: 5,
            text: "Amazing experience at Smilora! Dr. Priya was very gentle and professional. My teeth look so much brighter now. The clinic is very clean and the staff is friendly. Highly recommend!",
            image: "https://ui-avatars.com/api/?name=Priya+Sharma&background=3b82f6&color=fff&size=200"
        },
        {
            id: 2,
            name: "Rajesh Kumar",
            treatment: "Root Canal Treatment",
            rating: 5,
            text: "I was very nervous about getting a root canal, but Dr. Priya made the whole process comfortable and painless. She explained everything clearly and the treatment was successful. Very happy with the results!",
            image: "https://ui-avatars.com/api/?name=Rajesh+Kumar&background=10b981&color=fff&size=200"
        },
        {
            id: 3,
            name: "Anitha Reddy",
            treatment: "HydraFacial Treatment",
            rating: 5,
            text: "The HydraFacial treatment was absolutely wonderful! My skin feels so fresh and glowing. Dr. Priya is very knowledgeable about skin treatments. The clinic atmosphere is very calming and professional.",
            image: "https://ui-avatars.com/api/?name=Anitha+Reddy&background=ec4899&color=fff&size=200"
        },
        {
            id: 4,
            name: "Vikram Patel",
            treatment: "Dental Implants",
            rating: 5,
            text: "Got my dental implant done at Smilora and I'm extremely satisfied. Dr. Priya is highly skilled and the entire procedure was smooth. My new tooth looks and feels completely natural. Thank you!",
            image: "https://ui-avatars.com/api/?name=Vikram+Patel&background=8b5cf6&color=fff&size=200"
        },
        {
            id: 5,
            name: "Lakshmi Iyer",
            treatment: "Smile Designing",
            rating: 5,
            text: "I'm absolutely thrilled with my smile makeover! Dr. Priya understood exactly what I wanted and delivered beyond my expectations. The team at Smilora is fantastic. Best decision ever!",
            image: "https://ui-avatars.com/api/?name=Lakshmi+Iyer&background=f59e0b&color=fff&size=200"
        },
        {
            id: 6,
            name: "Arjun Menon",
            treatment: "Acne Treatment",
            rating: 5,
            text: "Struggled with acne for years and finally found the right treatment at Smilora. Dr. Priya's approach is very scientific and effective. My skin has improved dramatically. Highly grateful!",
            image: "https://ui-avatars.com/api/?name=Arjun+Menon&background=06b6d4&color=fff&size=200"
        }
    ];

    const nextTestimonial = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        );
    };

    const prevTestimonial = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
        );
    };

    const goToTestimonial = (index) => {
        setCurrentIndex(index);
    };

    const currentTestimonial = testimonials[currentIndex];

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-20 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-block mb-4">
                        <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                            Patient Experiences
                        </span>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                        What Our Patients <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Say</span>
                    </h2>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                        Real experiences from real patients who trusted us with their care
                    </p>
                </div>

                {/* Main Testimonial Card */}
                <div className="max-w-5xl mx-auto mb-12">
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                        <div className="grid md:grid-cols-5">
                            {/* Left Side - Patient Image */}
                            <div className="md:col-span-2 bg-gradient-to-br from-blue-600 to-purple-600 p-8 flex flex-col items-center justify-center relative">
                                <div className="absolute top-6 left-6">
                                    <Quote className="w-12 h-12 text-white/30" strokeWidth={1.5} />
                                </div>
                                <img
                                    src={currentTestimonial.image}
                                    alt={currentTestimonial.name}
                                    className="w-32 h-32 rounded-full border-4 border-white shadow-2xl mb-4"
                                />
                                <h3 className="text-2xl font-bold text-white mb-1">
                                    {currentTestimonial.name}
                                </h3>
                                <p className="text-blue-100 text-sm text-center mb-4">
                                    {currentTestimonial.treatment}
                                </p>
                                <div className="flex gap-1">
                                    {[...Array(currentTestimonial.rating)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" strokeWidth={1.5} />
                                    ))}
                                </div>
                            </div>

                            {/* Right Side - Testimonial Content */}
                            <div className="md:col-span-3 p-8 md:p-12 flex flex-col justify-center">
                                <Quote className="w-10 h-10 text-blue-600 mb-4" strokeWidth={1.5} />
                                <p className="text-xl text-gray-700 leading-relaxed mb-6 italic">
                                    "{currentTestimonial.text}"
                                </p>

                                {/* Navigation */}
                                <div className="flex items-center justify-between mt-auto">
                                    <div className="flex gap-2">
                                        {testimonials.map((_, index) => (
                                            <button
                                                key={index}
                                                onClick={() => goToTestimonial(index)}
                                                className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex
                                                        ? 'w-8 bg-gradient-to-r from-blue-600 to-purple-600'
                                                        : 'w-2 bg-gray-300 hover:bg-gray-400'
                                                    }`}
                                                aria-label={`Go to testimonial ${index + 1}`}
                                            />
                                        ))}
                                    </div>

                                    <div className="flex gap-2">
                                        <button
                                            onClick={prevTestimonial}
                                            className="w-10 h-10 bg-gray-100 hover:bg-blue-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-200"
                                            aria-label="Previous testimonial"
                                        >
                                            <ChevronLeft className="w-5 h-5" strokeWidth={2} />
                                        </button>
                                        <button
                                            onClick={nextTestimonial}
                                            className="w-10 h-10 bg-gray-100 hover:bg-blue-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-200"
                                            aria-label="Next testimonial"
                                        >
                                            <ChevronRight className="w-5 h-5" strokeWidth={2} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* All Testimonials Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((testimonial) => (
                        <div
                            key={testimonial.id}
                            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer hover:-translate-y-1"
                            onClick={() => goToTestimonial(testimonial.id - 1)}
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <img
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    className="w-14 h-14 rounded-full border-2 border-blue-600"
                                />
                                <div className="flex-1">
                                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                                    <div className="flex gap-1 mt-1">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" strokeWidth={1.5} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <p className="text-sm text-gray-600 mb-2 font-medium">{testimonial.treatment}</p>
                            <p className="text-sm text-gray-700 leading-relaxed line-clamp-3">
                                "{testimonial.text}"
                            </p>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-16 text-center">
                    <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-10 shadow-2xl">
                        <Heart className="w-16 h-16 text-white mx-auto mb-4" strokeWidth={1.5} />
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Ready to Join Our Happy Patients?
                        </h3>
                        <p className="text-blue-100 text-lg mb-6 max-w-2xl mx-auto">
                            Experience the same level of care and excellence. Book your appointment today!
                        </p>
                        <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-200 shadow-lg">
                            Book Your Appointment
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Testimonials;
