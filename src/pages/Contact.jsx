import React, { useState, useRef } from 'react';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const formRef = useRef(null);

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Le nom est requis';
        if (!formData.email.trim()) {
            newErrors.email = 'L\'email est requis';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email invalide';
        }
        if (!formData.subject.trim()) newErrors.subject = 'Le sujet est requis';
        if (!formData.message.trim()) newErrors.message = 'Le message est requis';
        return newErrors;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validateForm();

        if (Object.keys(newErrors).length === 0) {
            setIsSubmitting(true);

            // Simuler l'envoi du formulaire
            setTimeout(() => {
                setIsSubmitting(false);
                setSubmitSuccess(true);
                setFormData({ name: '', email: '', subject: '', message: '' });

                setTimeout(() => {
                    setSubmitSuccess(false);
                }, 5000);
            }, 2000);
        } else {
            setErrors(newErrors);
        }
    };

    const contactInfo = [
        { icon: FaPhone, title: 'Téléphone', value: '+221 78 123 45 67', link: 'tel:+221781234567' },
        { icon: FaEnvelope, title: 'Email', value: 'beatrice.dasylva@email.com', link: 'mailto:beatrice.dasylva@email.com' },
        { icon: FaMapMarkerAlt, title: 'Adresse', value: 'Keur Massar, Dakar, Sénégal', link: '#' },
    ];

    const socialLinks = [
        { icon: FaGithub, url: 'https://github.com/beatrice-dev', color: 'hover:text-gray-900 dark:hover:text-white' },
        { icon: FaLinkedin, url: 'https://linkedin.com/in/beatrice-dasylva', color: 'hover:text-blue-600' },
        { icon: FaTwitter, url: 'https://twitter.com/beatrice_dev', color: 'hover:text-blue-400' },
    ];

    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section */}
            <section className="relative py-20 bg-gradient-to-br from-primary-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl font-bold mb-6">
                            <span className="gradient-text">Contactez-moi</span>
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                            Vous avez un projet en tête ou une question ? N'hésitez pas à me contacter !
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-20 bg-white dark:bg-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-bold mb-6 gradient-text">Parlons de votre projet</h2>
                            <p className="text-gray-600 dark:text-gray-400 mb-8">
                                Que vous ayez une idée précise ou que vous cherchiez des conseils, je suis là pour vous aider.
                                Remplissez le formulaire ou contactez-moi directement via les coordonnées ci-dessous.
                            </p>

                            {/* Contact Cards */}
                            <div className="space-y-4 mb-8">
                                {contactInfo.map((info, index) => {
                                    const Icon = info.icon;
                                    return (
                                        <a
                                            key={index}
                                            href={info.link}
                                            className="flex items-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 group"
                                        >
                                            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center group-hover:bg-primary-600 transition-colors">
                                                <Icon className="text-primary-600 dark:text-primary-400 group-hover:text-white text-xl" />
                                            </div>
                                            <div className="ml-4">
                                                <p className="text-sm text-gray-500 dark:text-gray-400">{info.title}</p>
                                                <p className="font-semibold text-gray-900 dark:text-white">{info.value}</p>
                                            </div>
                                        </a>
                                    );
                                })}
                            </div>

                            {/* Social Links */}
                            <div className="flex space-x-4">
                                {socialLinks.map((social, index) => {
                                    const Icon = social.icon;
                                    return (
                                        <a
                                            key={index}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 ${social.color} transition-all duration-300 hover:scale-110`}
                                        >
                                            <Icon className="text-xl" />
                                        </a>
                                    );
                                })}
                            </div>
                        </motion.div>

                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl"
                        >
                            {submitSuccess ? (
                                <div className="text-center py-12">
                                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <FaPaperPlane className="text-3xl text-green-600 dark:text-green-400" />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-4">Message envoyé !</h3>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Merci de m'avoir contacté. Je vous répondrai dans les plus brefs délais.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} ref={formRef} className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Nom complet *</label>
                                        <div className="relative">
                                            <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                                                    } bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-600`}
                                                placeholder="Béatrice Dasylva"
                                            />
                                        </div>
                                        {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Email *</label>
                                        <div className="relative">
                                            <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className={`w-full pl-10 pr-4 py-3 rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                                                    } bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-600`}
                                                placeholder="beatrice@email.com"
                                            />
                                        </div>
                                        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Sujet *</label>
                                        <input
                                            type="text"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            className={`w-full px-4 py-3 rounded-lg border ${errors.subject ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                                                } bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-600`}
                                            placeholder="Sujet de votre message"
                                        />
                                        {errors.subject && <p className="mt-1 text-sm text-red-500">{errors.subject}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Message *</label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows="5"
                                            className={`w-full px-4 py-3 rounded-lg border ${errors.message ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                                                } bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-600`}
                                            placeholder="Votre message..."
                                        ></textarea>
                                        {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                <span>Envoi en cours...</span>
                                            </>
                                        ) : (
                                            <>
                                                <FaPaperPlane />
                                                <span>Envoyer le message</span>
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;