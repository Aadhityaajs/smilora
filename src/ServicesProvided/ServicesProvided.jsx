import { Sparkles, CheckCircle, ArrowRight, Shield, Smile, Baby, Crown, Zap, Heart, Award, Scissors } from 'lucide-react';

// Import local images
import teethCleaningImg from '../assets/TEETH CLEANING.png';
import dentalFillingImg from '../assets/dental-filling-.avif';
import toothExtractionImg from '../assets/tooth-extraction.jpg';
import rootCanalImg from '../assets/ROOT CANAL.png';
import teethWhiteningImg from '../assets/TEETH WHITENING.png';
import dentalCrownImg from '../assets/dental-crown.jpg';
import implantImg from '../assets/IMPLANT.avif';
import dentureImg from '../assets/DENTURE SET.png';
import fullMouthRehabImg from '../assets/FULL MOUTH REHAB.jpg';
import kidsDentalImg from '../assets/KIDS DENTAL.avif';
import smileDesigningImg from '../assets/SMILE DESIGNING.svg';
import bracesImg from '../assets/BRACES.png';

function ServicesProvided() {
    const servicesData = [
        {
            id: 1,
            icon: Sparkles,
            iconBgColor: "bg-blue-600",
            title: "Dental Cleaning",
            description: "Professional scaling and polishing for a brighter smile.",
            image: teethCleaningImg,
            benefits: [
                "Remove plaque and tartar buildup",
                "Prevent gum disease and cavities",
                "Fresh breath and healthier gums",
            ]
        },
        {
            id: 2,
            icon: Shield,
            iconBgColor: "bg-indigo-600",
            title: "Tooth Fillings",
            description: "Restore damaged teeth with durable, natural-looking fillings.",
            image: dentalFillingImg,
            benefits: [
                "Pain-free cavity treatment",
                "Long-lasting composite materials",
                "Same-day restoration available",
            ]
        },
        {
            id: 3,
            icon: Scissors,
            iconBgColor: "bg-emerald-600",
            title: "Tooth Extraction",
            description: "Safe and comfortable tooth removal when necessary.",
            image: toothExtractionImg,
            benefits: [
                "Painless extraction procedures",
                "Expert wisdom tooth removal",
                "Comprehensive aftercare support",
            ]
        },
        {
            id: 4,
            icon: Heart,
            iconBgColor: "bg-rose-600",
            title: "Root Canal Treatment",
            description: "Save infected teeth with advanced endodontic care.",
            image: rootCanalImg,
            benefits: [
                "Eliminate tooth pain and infection",
                "Preserve your natural tooth",
                "Modern, comfortable procedure",
            ]
        },
        {
            id: 5,
            icon: Zap,
            iconBgColor: "bg-amber-600",
            title: "Teeth Whitening",
            description: "Achieve a brilliant white smile with professional whitening.",
            image: teethWhiteningImg,
            benefits: [
                "Up to 8 shades whiter instantly",
                "Safe, dentist-supervised treatment",
                "Long-lasting, stunning results",
            ]
        },
        {
            id: 6,
            icon: Crown,
            iconBgColor: "bg-purple-600",
            title: "Crowns & Bridges",
            description: "Restore strength and appearance of damaged teeth.",
            image: dentalCrownImg,
            benefits: [
                "Custom-fitted dental crowns",
                "Natural-looking tooth replacement",
                "Durable, long-lasting solutions",
            ]
        },
        {
            id: 7,
            icon: Award,
            iconBgColor: "bg-cyan-600",
            title: "Dental Implants",
            description: "Permanent tooth replacement that looks and feels natural.",
            image: implantImg,
            benefits: [
                "Lifetime solution for missing teeth",
                "Titanium implants for stability",
                "Restore full chewing function",
            ]
        },
        {
            id: 8,
            icon: Smile,
            iconBgColor: "bg-pink-600",
            title: "Dentures",
            description: "Comfortable, custom-made dentures for complete restoration.",
            image: dentureImg,
            benefits: [
                "Full and partial denture options",
                "Natural appearance and fit",
                "Improve speech and eating ability",
            ]
        },
        {
            id: 9,
            icon: Heart,
            iconBgColor: "bg-red-600",
            title: "Gum Treatment",
            description: "Advanced periodontal care for healthy gums.",
            image: fullMouthRehabImg,
            benefits: [
                "Treat gum disease effectively",
                "Deep cleaning and scaling",
                "Prevent tooth loss from gum issues",
            ]
        },
        {
            id: 10,
            icon: Baby,
            iconBgColor: "bg-teal-600",
            title: "Kids Dental Care",
            description: "Gentle, fun dental care for children of all ages.",
            image: kidsDentalImg,
            benefits: [
                "Child-friendly environment",
                "Preventive care and education",
                "Fluoride treatments and sealants",
            ]
        },
        {
            id: 11,
            icon: Sparkles,
            iconBgColor: "bg-violet-600",
            title: "Smile Designing",
            description: "Transform your smile with cosmetic dentistry.",
            image: smileDesigningImg,
            benefits: [
                "Comprehensive smile makeover",
                "Veneers, bonding, and contouring",
                "Customized treatment plan",
            ]
        },
        {
            id: 12,
            icon: Smile,
            iconBgColor: "bg-blue-500",
            title: "Braces / Aligners",
            description: "Straighten your teeth with modern orthodontic solutions.",
            image: bracesImg,
            benefits: [
                "Corrects crooked and misaligned teeth",
                "Improves bite and facial appearance",
                "Enhances oral hygiene and confidence",
            ]
        }
    ];

    return (
        <div className="relative min-h-screen py-24 px-4">
            {/* Subtle Background Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            
            {/* Content Container */}
            <div className="relative max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
                        Our Dental Services
                    </h1>
                    <p className="text-lg md:text-xl text-white leading-relaxed">
                        From routine cleanings to complete smile makeovers, we offer a full range 
                        of dental services to keep your smile healthy and beautiful.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {servicesData.map((service) => {
                        const IconComponent = service.icon;
                        return (
                            <div 
                                key={service.id} 
                                className="group relative bg-white rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 border border-slate-100"
                            >
                                {/* Image Header with Gradient Overlay */}
                                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-blue-100 to-indigo-100">
                                    <img 
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                                    
                                    {/* Floating Icon Badge */}
                                    <div className="absolute top-4 right-4">
                                        <div className={`p-3 rounded-2xl bg-white/90 backdrop-blur-sm shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
                                            <IconComponent className={`w-6 h-6 ${service.iconBgColor.replace('bg-', 'text-')}`} strokeWidth={2} />
                                        </div>
                                    </div>

                                    {/* Title on Image */}
                                    <div className="absolute bottom-4 left-6 right-6">
                                        <h3 className="text-2xl font-bold text-white drop-shadow-lg">
                                            {service.title}
                                        </h3>
                                    </div>
                                </div>

                                {/* Content Section */}
                                <div className="p-6">
                                    <p className='text-black font-bold'>
                                        Benifits
                                    </p>
                                    <br />
                                    {/* Benefits List */}
                                    <div className="space-y-3 mb-6">
                                        {service.benefits.map((benefit, index) => (
                                            <div key={index} className="flex items-start gap-3">
                                                <div className="mt-0.5 flex-shrink-0">
                                                    <CheckCircle className="w-5 h-5 text-emerald-500" strokeWidth={2} />
                                                </div>
                                                <p className="text-slate-700 text-sm leading-relaxed">
                                                    {benefit}
                                                </p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* CTA Button */}
                                    <button className="w-full py-3.5 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 group-hover:shadow-xl group-hover:shadow-blue-600/40">
                                        Book Appointment
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" strokeWidth={2.5} />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom CTA Section */}
                <div className="mt-20 text-center">
                    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-12 shadow-2xl">
                        <div className="max-w-2xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                Ready for a Healthier Smile?
                            </h2>
                            <p className="text-blue-100 text-lg mb-8">
                                Schedule your appointment today and experience exceptional dental care 
                                in a comfortable, modern environment.
                            </p>
                            <div className="inline-flex flex-col sm:flex-row items-center gap-4">
                                <button className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200 shadow-lg">
                                    Book Appointment
                                </button>
                                <button className="px-8 py-4 bg-transparent text-white rounded-lg font-semibold hover:bg-white/10 border-2 border-white transition-colors duration-200">
                                    Call Us Now
                                </button>
                            </div>
                            <p className="mt-6 text-sm text-blue-100">
                                New patients welcome • Flexible scheduling • Insurance accepted
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ServicesProvided;