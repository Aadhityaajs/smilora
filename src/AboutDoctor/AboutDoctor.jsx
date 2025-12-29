import React from 'react';
import { GraduationCap, Award, Heart, BookOpen, Users, Sparkles } from 'lucide-react';

function AboutDoctor() {
    const qualifications = [
        { degree: "BDS", description: "Bachelor of Dental Surgery" },
        { degree: "FGD", description: "Fellowship in General Dentistry" },
        { degree: "FMC", description: "Fellowship in Medical Cosmetology" }
    ];

    const expertise = [
        {
            icon: Heart,
            title: "Preventive Care",
            description: "Focus on maintaining oral health and preventing issues"
        },
        {
            icon: Sparkles,
            title: "Aesthetic Dentistry",
            description: "Smile designing and cosmetic dental procedures"
        },
        {
            icon: Award,
            title: "Facial Aesthetics",
            description: "Non-invasive facial cosmetic treatments"
        },
        {
            icon: BookOpen,
            title: "Patient Education",
            description: "Transparency and long-term results oriented"
        }
    ];

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 py-20 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                        Meet <span className="text-blue-600">Dr. Priya</span>
                    </h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-emerald-500 mx-auto rounded-full"></div>
                </div>

                {/* Main Content */}
                <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
                    {/* Left Side - Doctor Profile */}
                    <div className="space-y-8">
                        {/* Profile Card */}
                        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                            <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 text-white">
                                <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white/30">
                                    <Users className="w-16 h-16 text-white" strokeWidth={1.5} />
                                </div>
                                <h3 className="text-3xl font-bold text-center mb-2">Dr. Priya</h3>
                                <p className="text-blue-100 text-center text-lg">BDS, FGD, FMC</p>
                            </div>

                            <div className="p-8">
                                <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-200">
                                    <GraduationCap className="w-6 h-6 text-blue-600" strokeWidth={2} />
                                    <div>
                                        <h4 className="font-bold text-gray-900">Specialization</h4>
                                        <p className="text-gray-600 text-sm">General Dental Surgeon & Certified Medical Cosmetologist</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <h4 className="font-bold text-gray-900 text-lg mb-4">Qualifications</h4>
                                    {qualifications.map((qual, index) => (
                                        <div key={index} className="flex items-start gap-3 bg-blue-50 rounded-xl p-4">
                                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                                                <Award className="w-5 h-5 text-white" strokeWidth={2} />
                                            </div>
                                            <div>
                                                <h5 className="font-bold text-gray-900">{qual.degree}</h5>
                                                <p className="text-sm text-gray-600">{qual.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - About Content */}
                    <div className="space-y-8">
                        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">
                                Professional Excellence in Dental & Aesthetic Care
                            </h3>

                            <div className="space-y-4 text-gray-700 leading-relaxed">
                                <p>
                                    With professional training in dentistry and facial aesthetics, Dr. Priya specializes
                                    in preventive, restorative, aesthetic and surgical dental procedures along with
                                    non-invasive facial cosmetic treatments.
                                </p>

                                <p>
                                    Patient education, transparency, and long-term results are the core principles of
                                    her practice. Dr. Priya believes in building trust through clear communication and
                                    ethical treatment approaches.
                                </p>

                                <div className="bg-gradient-to-br from-blue-50 to-emerald-50 rounded-2xl p-6 mt-6">
                                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                        <Heart className="w-5 h-5 text-red-500" strokeWidth={2} />
                                        Core Values
                                    </h4>
                                    <ul className="space-y-2 text-sm">
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-600 font-bold">•</span>
                                            <span>Patient-centered care and comfort</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-600 font-bold">•</span>
                                            <span>Evidence-based treatment approaches</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-600 font-bold">•</span>
                                            <span>Ethical and transparent practice</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-600 font-bold">•</span>
                                            <span>Continuous learning and improvement</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Expertise Cards */}
                        <div className="grid grid-cols-2 gap-4">
                            {expertise.map((item, index) => {
                                const IconComponent = item.icon;
                                return (
                                    <div
                                        key={index}
                                        className="bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1"
                                    >
                                        <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-xl flex items-center justify-center mb-3 shadow-lg shadow-blue-600/30">
                                            <IconComponent className="w-6 h-6 text-white" strokeWidth={2} />
                                        </div>
                                        <h5 className="font-bold text-gray-900 text-sm mb-1">
                                            {item.title}
                                        </h5>
                                        <p className="text-xs text-gray-600 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AboutDoctor;
