import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const Dashboard: React.FC = () => {
  const performanceData = [
    { mois: 'Jan', vitesse: 65, bugs: 12, optimisations: 8 },
    { mois: 'F?v', vitesse: 70, bugs: 10, optimisations: 12 },
    { mois: 'Mar', vitesse: 75, bugs: 8, optimisations: 15 },
    { mois: 'Avr', vitesse: 80, bugs: 6, optimisations: 18 },
    { mois: 'Mai', vitesse: 85, bugs: 4, optimisations: 22 },
    { mois: 'Juin', vitesse: 92, bugs: 2, optimisations: 28 },
  ];

  const bugData = [
    { categorie: 'Corrig?s', valeur: 45, color: '#4CAF50' },
    { categorie: 'En cours', valeur: 8, color: '#FF9800' },
    { categorie: '? traiter', valeur: 3, color: '#F44336' },
  ];

  const optimisationData = [
    { domaine: 'Frontend', valeur: 85 },
    { domaine: 'Backend', valeur: 78 },
    { domaine: 'Base de donn?es', valeur: 92 },
    { domaine: 'Images', valeur: 88 },
    { domaine: 'Cache', valeur: 95 },
  ];

  const statsCards = [
    {
      title: 'Vitesse Globale',
      value: '92%',
      change: '+12%',
      icon: '?',
      color: 'from-green-400 to-green-600',
    },
    {
      title: 'Bugs R?solus',
      value: '45',
      change: '+8',
      icon: '??',
      color: 'from-blue-400 to-blue-600',
    },
    {
      title: 'Optimisations',
      value: '28',
      change: '+6',
      icon: '??',
      color: 'from-purple-400 to-purple-600',
    },
    {
      title: 'Performance UI',
      value: '88%',
      change: '+15%',
      icon: '?',
      color: 'from-yellow-400 to-orange-600',
    },
  ];

  const recentActivities = [
    {
      action: 'Optimisation du temps de chargement',
      date: 'Il y a 2 heures',
      status: 'Termin?',
      color: 'bg-green-500',
    },
    {
      action: 'Correction bug interface mobile',
      date: 'Il y a 5 heures',
      status: 'Termin?',
      color: 'bg-green-500',
    },
    {
      action: 'Am?lioration responsive design',
      date: 'Il y a 1 jour',
      status: 'En cours',
      color: 'bg-yellow-500',
    },
    {
      action: 'Migration base de donn?es',
      date: 'Il y a 2 jours',
      status: 'En cours',
      color: 'bg-yellow-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-24 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-2">
            Tableau de bord
          </h1>
          <p className="text-gray-600 text-lg">
            Vue d&apos;ensemble de vos optimisations et performances
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8"
        >
          {statsCards.map((card, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`bg-gradient-to-br ${card.color} rounded-2xl p-6 shadow-xl text-white relative overflow-hidden`}
            >
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 360, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: 'loop',
                }}
                className="absolute -top-4 -right-4 text-6xl opacity-20"
              >
                {card.icon}
              </motion.div>
              <div className="relative z-10">
                <p className="text-sm font-medium mb-2 opacity-90">{card.title}</p>
                <p className="text-4xl font-bold mb-2">{card.value}</p>
                <p className="text-sm font-semibold">{card.change} ce mois</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-2xl p-6 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              ?volution des Performances
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorVitesse" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00AEEF" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#00AEEF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="mois" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: 'none',
                    borderRadius: '10px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="vitesse"
                  stroke="#00AEEF"
                  fillOpacity={1}
                  fill="url(#colorVitesse)"
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-2xl p-6 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              ?tat des Bugs
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={bugData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ categorie, valeur }) =>
                    `${categorie}: ${valeur}`
                  }
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="valeur"
                >
                  {bugData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
            className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Optimisations par Domaine
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={optimisationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="domaine" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: 'none',
                    borderRadius: '10px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  }}
                />
                <Bar dataKey="valeur" fill="#00AEEF" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
            className="bg-white rounded-2xl p-6 shadow-xl"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Activit?s R?centes
            </h2>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className={`w-3 h-3 rounded-full ${activity.color} mt-1 flex-shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">
                      {activity.action}
                    </p>
                    <p className="text-xs text-gray-500">{activity.date}</p>
                  </div>
                  <span className="text-xs font-medium text-gray-600 whitespace-nowrap">
                    {activity.status}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 bg-gradient-to-r from-[#002D62] to-[#00AEEF] rounded-2xl p-8 shadow-2xl text-white"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h2 className="text-3xl font-bold mb-2">
                Besoin d&apos;optimisations suppl?mentaires ?
              </h2>
              <p className="text-lg opacity-90">
                Notre ?quipe est pr?te ? am?liorer encore plus votre plateforme
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-[#002D62] rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              Demander une analyse
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
