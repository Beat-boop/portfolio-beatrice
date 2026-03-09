import React from 'react';
import { FaReact, FaNodeJs, FaPython, FaFigma, FaHtml5, FaCss3, FaNetworkWired } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss, SiMongodb, SiPostgresql, SiNextdotjs, SiJavascript, SiWordpress } from 'react-icons/si';
import { MdGraphicEq, MdComputer } from 'react-icons/md';
import SkillBadge from '../components/SkillBadge';
import { motion } from 'framer-motion';

const About = () => {
    const skills = [
        { name: 'React', level: 'intermediate', icon: FaReact },
        { name: 'JavaScript', level: 'intermediate', icon: SiJavascript },
        { name: 'TypeScript', level: 'beginner', icon: SiTypescript },
        { name: 'WordPress', level: 'advanced', icon: SiWordpress },
        { name: 'Node.js', level: 'beginner', icon: FaNodeJs },
        { name: 'Tailwind CSS', level: 'intermediate', icon: SiTailwindcss },
        { name: 'HTML5', level: 'advanced', icon: FaHtml5 },
        { name: 'CSS3', level: 'advanced', icon: FaCss3 },
        { name: 'MongoDB', level: 'beginner', icon: SiMongodb },
        { name: 'Infographie', level: 'intermediate', icon: MdGraphicEq },
        { name: 'Réseau', level: 'intermediate', icon: FaNetworkWired },
        { name: 'Câblage', level: 'intermediate', icon: MdComputer },
        { name: 'Figma', level: 'intermediate', icon: FaFigma },
    ];

    const experiences = [
        {
            period: '2024 - 2025',
            title: 'Stagiaire en Infographie et WordPress',
            company: 'TGI (Tribunal de Grande Instance)',
            description: 'Stage d\'un mois où j\'ai appris l\'infographie, la gestion de sites WordPress, les bases du réseau et le câblage informatique.'
        },
        {
            period: '2023 - 2024',
            title: 'Stagiaire',
            company: 'TGI (Tribunal de Grande Instance)',
            description: 'Premier stage d\'un mois pour découvrir le monde professionnel et les bases de l\'informatique.'
        }
    ];

    const formations = [
        {
            period: '2025 - 2026',
            title: 'Licence 2 en Génie Informatique',
            school: 'Univers Professionnelle',
            description: 'Deuxième année de licence en génie informatique. Approfondissement des connaissances en développement web et programmation.'
        },
        {
            period: '2024 - 2025',
            title: 'Licence 1 en Génie Informatique',
            school: 'Univers Professionnelle',
            description: 'Première année de licence en génie informatique. Acquisition des bases de la programmation et de l\'informatique.'
        }
    ];

    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section */}
            <section className="relative py-20 bg-gradient-to-br from-primary-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <h1 className="text-5xl font-bold mb-6">
                            <span className="gradient-text">À propos de moi</span>
                        </h1>
                        <div className="w-24 h-1 bg-primary-600 mx-auto mb-8"></div>
                    </motion.div>

                    <div className="flex flex-col md:flex-row items-center gap-12 mt-12">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="md:w-1/3"
                        >
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1494790108777-8f2b6d8fd4f6?w=400"
                                    alt="Béatrice Dasylva"
                                    className="rounded-2xl shadow-2xl"
                                />
                                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary-600 rounded-full -z-10"></div>
                                <div className="absolute -top-4 -left-4 w-32 h-32 bg-purple-600 rounded-full -z-10"></div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="md:w-2/3"
                        >
                            <h2 className="text-3xl font-bold mb-6">Qui suis-je ?</h2>
                            <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                                Étudiante passionnée en Génie Informatique à Univers Professionnelle, basée à Keur Massar, Dakar.
                                Je découvre le monde du développement web et des technologies informatiques avec enthousiasme.
                            </p>
                            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                                Mon objectif ? Devenir une développeuse compétente et créative. J'ai déjà eu l'opportunité de faire des stages à la TGI où j'ai appris l'infographie, WordPress, et les bases du réseau et câblage.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="font-semibold">📍 Localisation:</p>
                                    <p className="text-gray-600 dark:text-gray-400">Keur Massar, Dakar</p>
                                </div>
                                <div>
                                    <p className="font-semibold">🎓 Formation:</p>
                                    <p className="text-gray-600 dark:text-gray-400">Génie Informatique</p>
                                </div>
                                <div>
                                    <p className="font-semibold">🏫 École:</p>
                                    <p className="text-gray-600 dark:text-gray-400">Univers Professionnelle</p>
                                </div>
                                <div>
                                    <p className="font-semibold">📧 Email:</p>
                                    <p className="text-gray-600 dark:text-gray-400">beatrice.d@email.com</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section className="py-20 bg-white dark:bg-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-bold mb-4">
                            <span className="gradient-text">Mes Compétences</span>
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-400">
                            Les technologies et outils que j'apprends et maîtrise
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {skills.map((skill, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.05 }}
                                viewport={{ once: true }}
                            >
                                <SkillBadge
                                    skill={skill.name}
                                    level={skill.level}
                                    icon={skill.icon}
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Experience Section */}
            <section className="py-20 bg-gray-50 dark:bg-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-bold mb-4">
                            <span className="gradient-text">Expérience Professionnelle</span>
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-400">
                            Mes stages et expériences
                        </p>
                    </motion.div>

                    <div className="space-y-8">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                            >
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                                    <span className="text-primary-600 font-semibold">{exp.period}</span>
                                    <span className="text-gray-500 dark:text-gray-400">{exp.company}</span>
                                </div>
                                <h3 className="text-xl font-bold mb-3">{exp.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400">{exp.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Formation Section */}
            <section className="py-20 bg-white dark:bg-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-bold mb-4">
                            <span className="gradient-text">Formation</span>
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-400">
                            Mon parcours académique
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {formations.map((formation, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-gray-50 dark:bg-gray-800 p-6 rounded-xl shadow-lg"
                            >
                                <span className="text-primary-600 font-semibold">{formation.period}</span>
                                <h3 className="text-xl font-bold mt-2 mb-1">{formation.title}</h3>
                                <p className="text-gray-500 dark:text-gray-400 mb-3">{formation.school}</p>
                                <p className="text-gray-600 dark:text-gray-400">{formation.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;