import React from "react";
import {
    MdEmojiEvents,
    MdVerified,
    MdStar,
    MdWorkspacePremium,
    MdAccountCircle,
    MdOutlineRocketLaunch,
    MdAttachMoney,
    MdPerson,
    MdDescription,
    MdMilitaryTech
} from "react-icons/md";
import { motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import Sidebar from "../Affiliate/Sidebar";

// Default trophy image if import fails
const defaultTrophy = "https://cdn-icons-png.flaticon.com/512/10232/10232408.png";
const Prizes = () => {
    const [trophyImage, setTrophyImage] = React.useState(defaultTrophy);

    // Handle image loading error
    const handleImageError = () => {
        setTrophyImage(defaultTrophy);
    };
    const [selectedWinner, setSelectedWinner] = React.useState(null);
    const openSuccessStory = (winner) => {
        setSelectedWinner(winner);
    };

    const winners = [
        {
            id: 1,
            name: "Alex Johnson",
            achievement: "Top Performer 2023",
            prize: "Gold Certification + $500",
            date: "Jan 15, 2023",
            level: "gold",
            testimonial: "This recognition boosted my professional credibility significantly.",
            avatar: "https://randomuser.me/api/portraits/men/32.jpg",
            income: "$120,000",
        },
        {
            id: 2,
            name: "Sarah Williams",
            achievement: "Innovation Excellence",
            prize: "Silver Certification + $300",
            date: "Jan 15, 2023",
            level: "silver",
            testimonial: "The certification helped me land my dream job!",
            avatar: "https://randomuser.me/api/portraits/women/44.jpg",
            income: "$85,000",
        },
        {
            id: 3,
            name: "Michael Chen",
            achievement: "Rising Star Award",
            prize: "Bronze Certification + $200",
            date: "Feb 28, 2023",
            level: "bronze",
            testimonial: "Being recognized early in my career was incredibly motivating.",
            avatar: "https://randomuser.me/api/portraits/men/29.jpg",
            income: "$65,000",
        },
        {
            id: 4,
            name: "Emma Rodriguez",
            achievement: "Customer Excellence",
            prize: "Gold Certification + $500",
            date: "Mar 10, 2023",
            level: "gold",
            testimonial: "This award opened doors to new career opportunities I never imagined.",
            avatar: "https://randomuser.me/api/portraits/women/68.jpg",
            income: "$110,000",
        },
        {
            id: 5,
            name: "David Kim",
            achievement: "Technical Mastery",
            prize: "Silver Certification + $300",
            date: "Apr 5, 2023",
            level: "silver",
            testimonial: "The prize money helped me invest in new equipment for my work.",
            avatar: "https://randomuser.me/api/portraits/men/22.jpg",
            income: "$95,000",
        }
    ];

    const certificationLevels = [
        {
            name: "Gold",
            icon: <MdWorkspacePremium className="text-3xl" />,
            color: "from-amber-400 to-amber-500",
            textColor: "text-amber-600",
            bgColor: "bg-amber-50",
            borderColor: "border-amber-400",
            criteria: "Top 1% of performers",
            benefits: ["Digital badge", "Physical certificate", "$500 reward", "Featured profile", "Priority support"],
            glow: "shadow-[0_0_20px_rgba(234,179,8,0.3)]"
        },
        {
            name: "Silver",
            icon: <MdStar className="text-3xl" />,
            color: "from-gray-300 to-gray-400",
            textColor: "text-gray-600",
            bgColor: "bg-gray-50",
            borderColor: "border-gray-300",
            criteria: "Top 5% of performers",
            benefits: ["Digital badge", "Physical certificate", "$300 reward", "Exclusive newsletter"],
            glow: "shadow-[0_0_20px_rgba(156,163,175,0.2)]"
        },
        {
            name: "Bronze",
            icon: <MdEmojiEvents className="text-3xl" />,
            color: "from-amber-700 to-amber-800",
            textColor: "text-amber-700",
            bgColor: "bg-amber-50",
            borderColor: "border-amber-600",
            criteria: "Top 10% of performers",
            benefits: ["Digital badge", "$200 reward", "Skill verification"],
            glow: "shadow-[0_0_20px_rgba(180,83,9,0.2)]"
        }
    ];

    const stats = [
        { value: "50+", label: "Certifications Awarded", icon: <MdEmojiEvents /> },
        { value: "$10k+", label: "In Prizes Distributed", icon: <MdWorkspacePremium /> },
        { value: "100%", label: "Verified Achievements", icon: <MdVerified /> },
    ];

    return (
        <div className="flex-1 w-full bg-slate-100 ">
            <Sidebar />
            <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white p-4 ml-30">
                <div className="max-w-5xl ">
                    {/* Hero Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8"
                    >
                        <div className="md:w-1/2">
                            <div className="inline-block px-3 py-1 mb-4 text-sm  bg-indigo-100 text-indigo-800 rounded-full">
                                Celebrating Excellence
                            </div>
                            <h1 className="text-4xl  font-bold text-gray-900 mb-4 leading-tight">
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                                    Achievement Hall of Fame
                                </span>
                            </h1>
                            <p className="text-sm text-gray-600 mb-8 max-w-2xl">
                                Recognizing and celebrating outstanding contributions from our top performers across all disciplines.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <motion.button
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all"
                                >
                                    View Performance Criteria
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    className="px-6 py-3 bg-white text-indigo-600 border border-indigo-200 rounded-lg font-normal shadow-sm hover:shadow-md transition-all"
                                >
                                    Past Winners
                                </motion.button>
                            </div>
                        </div>
                        <div className="md:w-1/2 flex justify-center relative">
                            <div className="absolute -z-10 w-64 h-64 bg-indigo-200 rounded-full blur-3xl opacity-30"></div>
                            <motion.img
                                src={trophyImage}
                                alt="Achievement Trophy"
                                className="w-55 h-55 object-contain"
                                onError={handleImageError}
                                animate={{
                                    y: [0, -15, 0],
                                    rotate: [0, 5, -5, 0]
                                }}
                                transition={{
                                    duration: 8,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            />
                        </div>
                    </motion.div>

                    {/* Winners Section */}
                    <motion.section
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="mb-20"
                    >
                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
                            <div>
                                <h2 className="text-xl font-bold text-gray-800 mb-2 flex justify-center gap-3">
                                    <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                                        <MdEmojiEvents className="text-2xl" />
                                    </div>
                                    Recent Award Winners
                                </h2>
                                <p className="text-gray-500">Recognizing excellence from our community members</p>
                            </div>
                            <span className="text-sm text-gray-500 mt-2 md:mt-0">Updated monthly</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {winners.slice(0, 3).map((winner) => {
                                const levelInfo = certificationLevels.find(l => l.name.toLowerCase() === winner.level);
                                return (
                                    <motion.div
                                        key={winner.id}
                                        whileHover={{ y: -8 }}
                                        whileTap={{ scale: 0.98 }}
                                        className={`bg-white rounded-2xl shadow-lg overflow-hidden border-l-4 ${levelInfo?.borderColor} ${levelInfo?.glow} hover:shadow-xl transition-all`}
                                    >
                                        <div className="p-6">
                                            <div className="flex items-center gap-4 mb-5">
                                                <div className="relative">
                                                    <img
                                                        src={winner.avatar}
                                                        alt={winner.name}
                                                        className="w-14 h-14 rounded-full object-cover border-2 border-white shadow"
                                                    />
                                                    <div className={`absolute -bottom-1 -right-1 p-1 rounded-full ${levelInfo?.bgColor} border-2 border-white`}>
                                                        {levelInfo?.icon}
                                                    </div>
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-gray-900 text-lg">{winner.name}</h3>
                                                    <p className="text-sm text-gray-500">{winner.date}</p>
                                                </div>
                                            </div>

                                            <div className="mb-5">
                                                <p className="font-semibold text-gray-800 text-sm mb-1">{winner.achievement}</p>
                                                <p className={`${levelInfo?.textColor} font-bold`}>{winner.prize}</p>
                                            </div>

                                            <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                                                <p className="text-gray-600 italic">"{winner.testimonial}"</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.section>



                    {/* Certification Levels */}
                    <motion.section
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.5 }}
                        className="mb-20"
                    >
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-3">Certification Levels</h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Our tiered recognition system rewards excellence at every level
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {certificationLevels.map((level, index) => (
                                <motion.div
                                    key={level.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * index, duration: 0.5 }}
                                    className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all"
                                >
                                    <div className={`h-3 bg-gradient-to-r ${level.color}`}></div>
                                    <div className="p-8">
                                        <div className="flex items-center gap-4 mb-6">
                                            <div className={`p-3 rounded-xl bg-gradient-to-r ${level.color} text-white shadow-md`}>
                                                {level.icon}
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900">{level.name} Level</h3>
                                                <p className="text-gray-500">{level.criteria}</p>
                                            </div>
                                        </div>

                                        <div className="mb-6">
                                            <h4 className="font-semibold text-gray-800 mb-3 text-lg">Benefits:</h4>
                                            <ul className="space-y-3">
                                                {level.benefits.map((benefit, i) => (
                                                    <li key={i} className="flex items-start gap-3 text-gray-700">
                                                        <div className={`w-5 h-5 rounded-full mt-0.5 ${level.bgColor} flex items-center justify-center`}>
                                                            <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${level.color}`}></div>
                                                        </div>
                                                        <span>{benefit}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className={`w-full py-3 bg-gradient-to-r ${level.color} text-white rounded-lg font-medium shadow-md`}
                                        >
                                            Learn More
                                        </motion.button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>

                    {/* Stats Section */}
                    <motion.section
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-5 text-white mb-20 shadow-xl"
                    >
                        <div className="max-w-3xl mx-auto text-center mb-5">
                            <h2 className="text-3xl font-bold mb-4">Our Impact in Numbers</h2>
                            <p className="text-indigo-100 text-lg">
                                Quantifying the success of our recognition program and its effect on our community
                            </p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.1 * index + 0.6, duration: 0.5 }}
                                    className="text-center bg-white/10 backdrop-blur-sm p-6 rounded-2xl hover:bg-white/15 transition-all"
                                >
                                    <div className="flex justify-center mb-3 text-indigo-200">
                                        <div className="text-3xl">{stat.icon}</div>
                                    </div>
                                    <p className="text-4xl font-bold mb-2">{stat.value}</p>
                                    <p className="text-indigo-100">{stat.label}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>

                    {/* Detailed Winners List */}
                    <motion.section
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="mb-20"
                    >
                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
                                <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                                    <MdMilitaryTech className="text-2xl" />
                                </div>
                                Winners Achievement Details
                            </h2>
                            <p className="text-gray-500 max-w-2xl mx-auto">
                                Comprehensive list of all award winners with their success stories
                            </p>
                            <div className="mt-2 text-sm text-indigo-600 font-medium">
                                {winners.length} winners recognized
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                <div className="flex items-center gap-2">
                                                    <MdPerson className="text-indigo-600" /> ID & Name
                                                </div>
                                            </th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                <div className="flex items-center gap-2">
                                                    <MdAttachMoney className="text-green-500" /> Income
                                                </div>
                                            </th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                <div className="flex items-center gap-2">
                                                    <MdEmojiEvents className="text-amber-500" /> Achievement
                                                </div>
                                            </th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                <div className="flex items-center gap-2">
                                                    <MdDescription className="text-blue-500" /> Success Story
                                                </div>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {winners.map((winner) => {
                                            const levelInfo = certificationLevels.find(l => l.name.toLowerCase() === winner.level);
                                            return (
                                                <tr key={winner.id} className="hover:bg-indigo-50/50 transition-colors">
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="flex items-center">
                                                            <div className="flex-shrink-0 h-10 w-10">
                                                                <img
                                                                    className="h-10 w-10 rounded-full border-2 border-white shadow"
                                                                    src={winner.avatar}
                                                                    alt={winner.name}
                                                                />
                                                            </div>
                                                            <div className="ml-4">
                                                                <div className="text-xs font-medium text-gray-500">#{winner.id}</div>
                                                                <div className="text-sm font-bold text-gray-900">{winner.name}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="text-sm text-gray-900 font-bold">{winner.income}</div>
                                                        <div className="text-xs text-gray-500">{winner.date}</div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="flex items-center">
                                                            <span className={`inline-block w-3 h-3 rounded-full mr-2 bg-gradient-to-r ${levelInfo?.color}`}></span>
                                                            <span className={`text-sm font-medium ${levelInfo?.textColor}`}>
                                                                {winner.achievement}
                                                            </span>
                                                        </div>
                                                        <div className="text-xs text-gray-500 mt-1">{winner.prize}</div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="text-sm text-gray-700 line-clamp-2 mb-2">
                                                            {winner.successStory}
                                                        </div>
                                                        <button
                                                            onClick={() => openSuccessStory(winner)}
                                                            className="text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1"
                                                        >
                                                            <MdDescription className="text-blue-500" />
                                                            View Full Story
                                                        </button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            {/* Table Footer */}
                            <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
                                <div className="flex flex-col md:flex-row justify-between items-center">
                                    <div className="text-sm text-gray-500">
                                        Showing {winners.length} of {winners.length} winners
                                    </div>
                                    <div className="flex items-center space-x-2 mt-3 md:mt-0">
                                        <button className="px-3 py-1 rounded-md text-sm font-medium bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition-colors">
                                            Export to CSV
                                        </button>
                                        <button className="px-3 py-1 rounded-md text-sm font-medium bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 transition-colors">
                                            Print List
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Success Story Modal */}
                        {selectedWinner && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                                <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                                    <div className="p-6">
                                        <div className="flex justify-between items-center mb-4">
                                            <h3 className="text-xl font-semibold text-gray-800">
                                                Success Story: {selectedWinner.name}
                                            </h3>
                                            <button
                                                onClick={() => setSelectedWinner(null)}
                                                className="text-gray-500 hover:text-gray-700"
                                            >
                                                <FiX size={24} />
                                            </button>
                                        </div>

                                        <div className="flex items-center gap-4 mb-6">
                                            <img
                                                src={selectedWinner.avatar}
                                                alt={selectedWinner.name}
                                                className="w-16 h-16 rounded-full border-2 border-indigo-200"
                                            />
                                            <div>
                                                <h4 className="font-bold text-gray-900 text-lg">{selectedWinner.name}</h4>
                                                <p className="text-gray-500">{selectedWinner.date}</p>
                                                <p className={`text-sm font-bold ${certificationLevels.find(l => l.name.toLowerCase() === selectedWinner.level)?.textColor}`}>
                                                    {selectedWinner.achievement}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                                            <p className="text-gray-700 italic mb-4">
                                                "{selectedWinner.testimonial}"
                                            </p>
                                            <div className="space-y-4">
                                                <h4 className="font-semibold text-gray-800">Success Story:</h4>
                                                <p className="text-gray-700 whitespace-pre-line">
                                                    {selectedWinner.successStory}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-6 flex justify-end">
                                            <button
                                                onClick={() => setSelectedWinner(null)}
                                                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md"
                                            >
                                                Close
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </motion.section>
                    {/* Final CTA */}
                    {/* <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                        className="text-center bg-white rounded-3xl p-10 shadow-lg border border-gray-100"
                    >
                        <div className="max-w-2xl mx-auto">
                            <h2 className="text-3xl font-bold text-gray-800 mb-4">Ready to Join Our Hall of Fame?</h2>
                            <p className="text-gray-600 mb-8 text-lg">
                                Consistently perform at high levels and you could be our next featured achiever with rewards and recognition!
                            </p>
                            <div className="flex flex-col sm:flex-row justify-center gap-4">
                                <motion.button
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all text-lg"
                                >
                                    View Performance Criteria
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    className="px-8 py-4 bg-white text-indigo-600 border border-indigo-200 rounded-xl font-medium shadow-sm hover:shadow-md transition-all text-lg"
                                >
                                    Contact Our Team
                                </motion.button>
                            </div>
                        </div>
                    </motion.div> */}

                </div>
            </div>
        </div>
    );
};

export default Prizes;