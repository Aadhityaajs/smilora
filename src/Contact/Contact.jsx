import { MapPin, Phone, Clock, Mail, Facebook, Instagram, Send, Calendar } from 'lucide-react';
import logo from '../assets/logo 1.png';

function Contact() {
    const contactInfo = [
        {
            icon: MapPin,
            title: "Visit Us",
            details: ["C46, MGR Nagar Main Road", "Thenpalani Nagar East Extn.", "Kolathur, Chennai - 600099"],
            link: "https://maps.google.com/?q=C46,MGR+Nagar+Main+road,Thenpalani+Nagar+East+Extn.,Kolathur,Chennai-600099"
        },
        {
            icon: Phone,
            title: "Call Us",
            details: ["9080166860", "8668018358"],
            link: "tel:9080166860"
        },
        {
            icon: Clock,
            title: "Working Hours",
            details: [
                "Monday - Saturday",
                "9:30 AM - 1:30 PM",
                "5:30 PM - 9:30 PM",
                "Sunday: By Appointments"
            ],
            link: null
        }
    ];

    const handleWhatsApp = () => {
        window.open('https://wa.me/919080166860', '_blank');
    };

    const handleCall = () => {
        window.location.href = 'tel:9080166860';
    };

    return (
        <div className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900">
            {/* Contact Section */}
            <div className="relative py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Touch</span>
                        </h2>
                        <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                            Schedule your dental or cosmetic consultation easily. We're here to help!
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12 items-start">
                        {/* Left Side - Contact Info */}
                        <div className="space-y-6">
                            {contactInfo.map((info, index) => {
                                const IconComponent = info.icon;
                                return (
                                    <div
                                        key={index}
                                        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                                                <IconComponent className="w-6 h-6 text-white" strokeWidth={2} />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-xl font-bold text-white mb-2">{info.title}</h3>
                                                {info.details.map((detail, idx) => (
                                                    <p key={idx} className="text-blue-100 text-sm leading-relaxed">
                                                        {detail}
                                                    </p>
                                                ))}
                                                {info.link && (
                                                    <a
                                                        href={info.link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-block mt-3 text-blue-300 hover:text-blue-200 text-sm font-semibold transition-colors"
                                                    >
                                                        View Details →
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}

                            {/* Quick Actions */}
                            <div className="grid grid-cols-2 gap-4 pt-4">
                                <button
                                    onClick={handleWhatsApp}
                                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
                                >
                                    <Send className="w-5 h-5" strokeWidth={2} />
                                    WhatsApp
                                </button>
                                <button
                                    onClick={handleCall}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
                                >
                                    <Phone className="w-5 h-5" strokeWidth={2} />
                                    Call Now
                                </button>
                            </div>

                            {/* Online Consultation Badge */}
                            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-center">
                                <Calendar className="w-12 h-12 text-white mx-auto mb-3" strokeWidth={1.5} />
                                <h3 className="text-xl font-bold text-white mb-2">
                                    Online Consultation Available
                                </h3>
                                <p className="text-blue-100 text-sm">
                                    Book your virtual consultation from the comfort of your home
                                </p>
                            </div>
                        </div>

                        {/* Right Side - Map */}
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                            <h3 className="text-2xl font-bold text-white mb-4">Find Us</h3>
                            <div className="aspect-video bg-gray-200 rounded-xl overflow-hidden">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.2!2d80.2!3d13.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDA2JzAwLjAiTiA4MMKwMTInMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Smilora Clinic Location"
                                ></iframe>
                            </div>
                            <p className="text-blue-100 text-sm mt-4 text-center">
                                Easy access from Kolathur, Chennai
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="relative border-t border-white/10 py-12 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                        {/* Logo & About */}
                        <div className="md:col-span-2">
                            <div className="flex items-center gap-3 mb-4">
                                <img src={logo} alt="Smilora Logo" className="h-12 w-12" />
                                <div>
                                    <h3 className="text-2xl font-bold text-white">Smilora</h3>
                                    <p className="text-blue-200 text-sm">Dental & Cosmetic Clinic</p>
                                </div>
                            </div>
                            <p className="text-blue-100 text-sm leading-relaxed mb-4">
                                "Smiles Designed, Glow Defined" - Your trusted partner for comprehensive dental
                                care and advanced facial aesthetic treatments.
                            </p>
                            <div className="flex gap-3">
                                <a
                                    href="#"
                                    className="w-10 h-10 bg-white/10 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-200"
                                    aria-label="Facebook"
                                >
                                    <Facebook className="w-5 h-5 text-white" strokeWidth={2} />
                                </a>
                                <a
                                    href="#"
                                    className="w-10 h-10 bg-white/10 hover:bg-pink-600 rounded-lg flex items-center justify-center transition-all duration-200"
                                    aria-label="Instagram"
                                >
                                    <Instagram className="w-5 h-5 text-white" strokeWidth={2} />
                                </a>
                                <a
                                    href="mailto:info@smilora.com"
                                    className="w-10 h-10 bg-white/10 hover:bg-purple-600 rounded-lg flex items-center justify-center transition-all duration-200"
                                    aria-label="Email"
                                >
                                    <Mail className="w-5 h-5 text-white" strokeWidth={2} />
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-white font-bold text-lg mb-4">Quick Links</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#home" className="text-blue-100 hover:text-white transition-colors">Home</a></li>
                                <li><a href="#about" className="text-blue-100 hover:text-white transition-colors">About Us</a></li>
                                <li><a href="#services" className="text-blue-100 hover:text-white transition-colors">Services</a></li>
                                <li><a href="#gallery" className="text-blue-100 hover:text-white transition-colors">Gallery</a></li>
                                <li><a href="#contact" className="text-blue-100 hover:text-white transition-colors">Contact</a></li>
                            </ul>
                        </div>

                        {/* Services */}
                        <div>
                            <h4 className="text-white font-bold text-lg mb-4">Services</h4>
                            <ul className="space-y-2 text-sm">
                                <li className="text-blue-100">Dental Care</li>
                                <li className="text-blue-100">Cosmetic Dentistry</li>
                                <li className="text-blue-100">Facial Aesthetics</li>
                                <li className="text-blue-100">Skin Treatments</li>
                                <li className="text-blue-100">Hair Treatments</li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="border-t border-white/10 pt-8">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <p className="text-blue-200 text-sm text-center md:text-left">
                                © 2025 Smilora Dental and Cosmetic Clinic. All rights reserved.
                            </p>
                            <div className="flex gap-6 text-sm">
                                <a href="#" className="text-blue-200 hover:text-white transition-colors">Privacy Policy</a>
                                <a href="#" className="text-blue-200 hover:text-white transition-colors">Terms of Service</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Contact;
