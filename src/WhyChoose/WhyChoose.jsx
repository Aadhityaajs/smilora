import React from 'react';
import { Award, Users, Shield, Sparkles, Heart, CheckCircle } from 'lucide-react';

function WhyChoose() {
    const reasons = [
        {
            icon: Award,
            iconColor: "text-blue-600",
            bgColor: "from-blue-500 to-blue-600",
            title: "Experienced Care Under One Roof",
            description: "Comprehensive dental and cosmetic treatments in a single, convenient location with expert professionals.",
            features: ["Dental & Aesthetic Services", "One-stop Solution", "Expert Team"]
        },
        {
            icon: Users,
            iconColor: "text-emerald-600",
            bgColor: "from-emerald-500 to-emerald-600",
            title: "Personalized Treatment Plans",
            description: "Every patient is unique. We create customized treatment plans tailored to your specific needs and goals.",
            features: ["Individual Assessment", "Customized Approach", "Patient-Centered"]
        },
        {
            icon: Shield,
            iconColor: "text-purple-600",
            bgColor: "from-purple-500 to-purple-600",
            title: "High Hygiene Standards",
            description: "Strict sterilization protocols and safety measures ensure a clean and safe environment for all treatments.",
            features: ["Sterilization Protocols", "Safety Guidelines", "Hygienic Environment"]
        },
        {
            icon: Sparkles,
            iconColor: "text-amber-600",
            bgColor: "from-amber-500 to-amber-600",
            title: "Modern Equipment",
            description: "State-of-the-art technology and advanced techniques for precise, comfortable, and effective treatments.",
            features: ["Latest Technology", "Advanced Methods", "Quality Equipment"]
        },
        {
            icon: Heart,
            iconColor: "text-rose-600",
            bgColor: "from-rose-500 to-rose-600",
            title: "Ethical & Transparent",
            description: "Patient-friendly approach with complete transparency, informed consent, and ethical practice at every step.",
            features: ["Honest Communication", "Informed Consent", "Ethical Practice"]
        }
    ];

    const safetyPoints = [
        "Strict sterilization protocols followed",
        "Informed consent procedures",
        "Patient safety guidelines adhered",
        "Proper consultation before treatment",
        "Treatment planned according to medical history"
    ];

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-20 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                        Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Smilora</span>
                    </h2>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                        Experience the perfect blend of expertise, technology, and personalized care
                    </p>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mt-6"></div>
                </div>

                {/* Reasons Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {reasons.map((reason, index) => {
                        const IconComponent = reason.icon;
                        return (
                            <div
                                key={index}
                                className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:-translate-y-2"
                            >
                                {/* Gradient Header */}
                                <div className={`h-2 bg-gradient-to-r ${reason.bgColor}`}></div>

                                <div className="p-8">
                                    {/* Icon */}
                                    <div className={`w-16 h-16 bg-gradient-to-br ${reason.bgColor} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                        <IconComponent className="w-8 h-8 text-white" strokeWidth={2} />
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                        {reason.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-gray-600 leading-relaxed mb-6">
                                        {reason.description}
                                    </p>

                                    {/* Features */}
                                    <div className="space-y-2">
                                        {reason.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-center gap-2">
                                                <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${reason.bgColor}`}></div>
                                                <span className="text-sm text-gray-700">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Patient Care & Safety Section */}
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                    <div className="grid md:grid-cols-2">
                        {/* Left Side - Image */}
                        <div className="relative h-full min-h-[400px]">
                            <img
                                src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80"
                                alt="Patient Care"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 to-transparent"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center text-white px-6">
                                    <Shield className="w-20 h-20 mx-auto mb-4" strokeWidth={1.5} />
                                    <h3 className="text-3xl font-bold">Your Safety First</h3>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Content */}
                        <div className="p-8 md:p-12 bg-gradient-to-br from-blue-50 to-white">
                            <h3 className="text-3xl font-bold text-gray-900 mb-6">
                                Patient Care & Safety
                            </h3>
                            <p className="text-gray-700 leading-relaxed mb-8">
                                We strictly follow sterilization protocols, informed consent procedures, and patient
                                safety guidelines. Every treatment begins with a proper consultation and is planned
                                according to individual needs and medical history.
                            </p>

                            <div className="space-y-4">
                                {safetyPoints.map((point, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <div className="w-6 h-6 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <CheckCircle className="w-4 h-4 text-white" strokeWidth={2.5} />
                                        </div>
                                        <p className="text-gray-700 leading-relaxed">{point}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 p-6 bg-white rounded-2xl shadow-md border border-blue-100">
                                <p className="text-sm text-gray-600 italic">
                                    "Your health and safety are our top priorities. We maintain the highest standards
                                    of care to ensure you receive safe, effective, and comfortable treatment."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Trust Badges */}
                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-100">
                        <div className="text-4xl font-bold text-blue-600 mb-2">100%</div>
                        <div className="text-sm text-gray-600">Sterilized Equipment</div>
                    </div>
                    <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-100">
                        <div className="text-4xl font-bold text-emerald-600 mb-2">15+</div>
                        <div className="text-sm text-gray-600">Services Offered</div>
                    </div>
                    <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-100">
                        <div className="text-4xl font-bold text-purple-600 mb-2">100+</div>
                        <div className="text-sm text-gray-600">Happy Patients</div>
                    </div>
                    <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-100">
                        <div className="text-4xl font-bold text-rose-600 mb-2">Expert</div>
                        <div className="text-sm text-gray-600">Certified Care</div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default WhyChoose;
