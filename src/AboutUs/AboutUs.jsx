import { Building2, Heart, Award, Users } from 'lucide-react';

function AboutUs() {
    const features = [
        {
            icon: Heart,
            title: "Patient-Centered Care",
            description: "Your comfort and satisfaction are our top priorities"
        },
        {
            icon: Award,
            title: "Clinical Excellence",
            description: "Advanced technology and modern treatment methods"
        },
        {
            icon: Users,
            title: "Expert Team",
            description: "Highly qualified professionals dedicated to your care"
        },
        {
            icon: Building2,
            title: "Modern Facility",
            description: "Clean, hygienic, and comfortable environment"
        }
    ];

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 py-20 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                        About <span className="text-blue-600">Smilora</span>
                    </h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-emerald-500 mx-auto rounded-full"></div>
                </div>

                {/* Main Content */}
                <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                    {/* Left Side - Image/Visual */}
                    <div className="relative">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80"
                                alt="Smilora Clinic"
                                className="w-full h-[500px] object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-transparent to-transparent"></div>

                            {/* Floating Stats */}
                            <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-4">
                                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                                    <div className="text-3xl font-bold text-blue-600">100+</div>
                                    <div className="text-sm text-gray-600">Happy Patients</div>
                                </div>
                                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                                    <div className="text-3xl font-bold text-emerald-600">15+</div>
                                    <div className="text-sm text-gray-600">Services</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Content */}
                    <div className="space-y-6">
                        <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Your Trusted Partner in Dental & Cosmetic Care
                        </h3>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            Smilora Dental and Cosmetic Clinic was established with the vision of providing
                            high-quality dental and facial cosmetic treatments that enhance confidence and
                            overall well-being.
                        </p>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            We combine clinical expertise with advanced technology to deliver safe, effective,
                            and comfortable treatments tailored to individual needs. Our commitment is to
                            provide ethical practice, modern technology, and personalized care in a calm
                            and hygienic environment.
                        </p>

                        {/* Key Points */}
                        <div className="space-y-3 pt-4">
                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2.5"></div>
                                <p className="text-gray-700">Comprehensive dental care and facial aesthetics under one roof</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2.5"></div>
                                <p className="text-gray-700">Focus on ethical practice and patient education</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2.5"></div>
                                <p className="text-gray-700">Modern technology for safe and effective treatments</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => {
                        const IconComponent = feature.icon;
                        return (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1"
                            >
                                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-blue-600/30">
                                    <IconComponent className="w-7 h-7 text-white" strokeWidth={2} />
                                </div>
                                <h4 className="text-xl font-bold text-gray-900 mb-2">
                                    {feature.title}
                                </h4>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default AboutUs;
