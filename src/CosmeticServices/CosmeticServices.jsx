import React from 'react';
import { Sparkles, CheckCircle, ArrowRight, Droplet, Zap, Wind, Heart, Sun, Star } from 'lucide-react';

function CosmeticServices() {
    const cosmeticServices = [
        {
            id: 1,
            icon: Droplet,
            iconBgColor: "bg-cyan-600",
            title: "HydraFacial",
            description: "Deep cleansing and hydration treatment",
            image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
            benefits: [
                "Deep cleanses and hydrates the skin",
                "Improves skin texture and glow",
                "Suitable for all skin types"
            ]
        },
        {
            id: 2,
            icon: Zap,
            iconBgColor: "bg-amber-600",
            title: "Chemical Peel",
            description: "Advanced skin rejuvenation treatment",
            image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80",
            benefits: [
                "Reduces pigmentation and acne marks",
                "Improves skin tone and clarity",
                "Promotes cell regeneration"
            ]
        },
        {
            id: 3,
            icon: Star,
            iconBgColor: "bg-purple-600",
            title: "Microneedling",
            description: "Collagen induction therapy",
            image: "https://images.unsplash.com/photo-1608049209969-de56d7e37000?w=800&q=80",
            benefits: [
                "Reduces acne scars and fine lines",
                "Improves skin texture and firmness",
                "Stimulates natural collagen production"
            ]
        },
        {
            id: 4,
            icon: Wind,
            iconBgColor: "bg-blue-600",
            title: "Skin Polishing",
            description: "Diamond microdermabrasion treatment",
            image: "https://images.unsplash.com/photo-1596178060810-4b0c0e0fb2e3?w=800&q=80",
            benefits: [
                "Removes dead skin cells",
                "Enhances smoothness and glow",
                "Reduces tan and dullness"
            ]
        },
        {
            id: 5,
            icon: Sun,
            iconBgColor: "bg-orange-600",
            title: "Pigmentation Treatment",
            description: "Advanced skin brightening solutions",
            image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80",
            benefits: [
                "Treats melasma and dark spots",
                "Evens skin tone effectively",
                "Safe and proven methods"
            ]
        },
        {
            id: 6,
            icon: Sparkles,
            iconBgColor: "bg-pink-600",
            title: "Acne Treatment",
            description: "Comprehensive acne and scar management",
            image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&q=80",
            benefits: [
                "Controls active acne breakouts",
                "Reduces scars and marks",
                "Prevents future breakouts"
            ]
        },
        {
            id: 7,
            icon: Heart,
            iconBgColor: "bg-red-600",
            title: "PRP Facial",
            description: "Platelet-rich plasma rejuvenation",
            image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80",
            benefits: [
                "Uses patient's own blood components",
                "Improves skin rejuvenation naturally",
                "Enhances glow and firmness"
            ]
        },
        {
            id: 8,
            icon: Zap,
            iconBgColor: "bg-emerald-600",
            title: "Hair Treatment",
            description: "PRP/GFC hair growth therapy",
            image: "https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=800&q=80",
            benefits: [
                "Reduces hair fall significantly",
                "Stimulates natural hair growth",
                "Improves hair thickness and strength"
            ]
        }
    ];

    return (
        <div className="relative min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 py-20 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-block mb-4">
                        <span className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                            Non-Surgical & Evidence-Based
                        </span>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                        Cosmetic & <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600">Aesthetic Services</span>
                    </h2>
                    <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                        Advanced facial aesthetic treatments designed to enhance your natural beauty
                        with safe, non-invasive, and scientifically proven methods.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
                    {cosmeticServices.map((service) => {
                        const IconComponent = service.icon;
                        return (
                            <div
                                key={service.id}
                                className="group relative bg-white rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-100"
                            >
                                {/* Image Header */}
                                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-pink-100 to-purple-100">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                                    {/* Icon Badge */}
                                    <div className="absolute top-3 right-3">
                                        <div className="p-2.5 rounded-xl bg-white/90 backdrop-blur-sm shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                                            <IconComponent className={`w-5 h-5 ${service.iconBgColor.replace('bg-', 'text-')}`} strokeWidth={2} />
                                        </div>
                                    </div>

                                    {/* Title on Image */}
                                    <div className="absolute bottom-3 left-4 right-4">
                                        <h3 className="text-xl font-bold text-white drop-shadow-lg">
                                            {service.title}
                                        </h3>
                                        <p className="text-xs text-white/90 mt-1">{service.description}</p>
                                    </div>
                                </div>

                                {/* Content Section */}
                                <div className="p-5">
                                    <p className="text-black font-bold text-sm mb-3">Benefits</p>

                                    {/* Benefits List */}
                                    <div className="space-y-2 mb-5">
                                        {service.benefits.map((benefit, index) => (
                                            <div key={index} className="flex items-start gap-2">
                                                <div className="mt-0.5 flex-shrink-0">
                                                    <CheckCircle className="w-4 h-4 text-emerald-500" strokeWidth={2} />
                                                </div>
                                                <p className="text-slate-700 text-xs leading-relaxed">
                                                    {benefit}
                                                </p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* CTA Button */}
                                    <button className="w-full py-2.5 px-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-xl font-semibold hover:from-pink-700 hover:to-purple-700 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-pink-600/30 group-hover:shadow-xl group-hover:shadow-pink-600/40 text-sm">
                                        Book Now
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" strokeWidth={2.5} />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Additional Treatments List */}
                <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
                    <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                        Additional Treatments
                    </h3>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl">
                            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                                <Sparkles className="w-5 h-5 text-white" strokeWidth={2} />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 mb-1">Dark Circle Treatment</h4>
                                <p className="text-sm text-gray-600">Lightens under-eye pigmentation and reduces puffiness</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-pink-50 to-orange-50 rounded-2xl">
                            <div className="w-10 h-10 bg-pink-600 rounded-xl flex items-center justify-center flex-shrink-0">
                                <Star className="w-5 h-5 text-white" strokeWidth={2} />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 mb-1">Skin Tag & Mole Removal</h4>
                                <p className="text-sm text-gray-600">Safe, minimally invasive with quick recovery</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl">
                            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                                <Wind className="w-5 h-5 text-white" strokeWidth={2} />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 mb-1">Anti-Dandruff Treatment</h4>
                                <p className="text-sm text-gray-600">Controls dandruff, improves scalp health</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl">
                            <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                                <Sun className="w-5 h-5 text-white" strokeWidth={2} />
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 mb-1">Skin Brightening</h4>
                                <p className="text-sm text-gray-600">Safe, evidence-based brightening treatments</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Note Section */}
                <div className="mt-12 text-center">
                    <div className="inline-block bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl px-8 py-4 border border-pink-200">
                        <p className="text-gray-700 font-medium">
                            ✨ All treatments are <span className="font-bold text-purple-700">non-surgical, safe, and evidence-based</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CosmeticServices;
