import { motion } from 'framer-motion';
import { Rocket, TrendingUp, Wallet, BarChart3, Zap } from 'lucide-react';

interface Props { lang: 'en' | 'fr'; }

const PHASES_EN = [
  { phase: 'January 2026', title: 'Development Phase', status: 'completed', icon: Rocket, items: ['Project conception & design', 'Telegram mini app development', 'Smart contract deployment on Solana'] },
  { phase: 'October 2026', title: 'Official Launch', status: 'completed', icon: TrendingUp, items: ['Website goes live publicly', 'Community platform opens to members', 'Mining bot becomes active on Telegram'] },
  { phase: 'November 2026', title: 'Active Withdrawals', status: 'in_progress', icon: Wallet, items: ['First withdrawal cycle begins this November 2026 to Solana wallets', 'KYC-free wallet verification process', 'Wallet linkage validation for all users'] },
  { phase: 'March 2027', title: 'Exchange Listing', status: 'planned', icon: BarChart3, items: ['Official listing on exchange platforms', 'Liquidity pool initialization', 'Trading pairs activation starts'] },
  { phase: '2027+', title: 'Ecosystem Expansion', status: 'planned', icon: Zap, items: ['NFT marketplace launch', 'DeFi protocol integrations', 'ELI DAO governance activation'] },
];

const PHASES_FR = [
  { phase: 'Janvier 2026', title: 'Phase de Développement', status: 'completed', icon: Rocket, items: ['Conception et design du projet', 'Développement de la mini-app Telegram', 'Déploiement des contrats intelligents sur Solana'] },
  { phase: 'Octobre 2026', title: 'Lancement Officiel', status: 'completed', icon: TrendingUp, items: ['Mise en ligne publique du site', 'Ouverture de la plateforme communautaire', 'Activation du bot de minage sur Telegram'] },
  { phase: 'Novembre 2026', title: 'Retraits Actifs', status: 'in_progress', icon: Wallet, items: ['Premier cycle de retraits ce mois de novembre vers portefeuilles Solana', 'Processus de vérification sans KYC', 'Validation du lien portefeuille pour tous les utilisateurs'] },
  { phase: 'Mars 2027', title: 'Listing sur Plateformes d\'Échange', status: 'planned', icon: BarChart3, items: ['Listing officiel sur les plateformes d\'échange', 'Initialisation des pools de liquidité', 'Démarrage des paires de trading'] },
  { phase: '2027+', title: 'Expansion Écosystème', status: 'planned', icon: Zap, items: ['Lancement marketplace NFT', 'Intégrations protocoles DeFi', 'Activation gouvernance DAO ELY'] },
];

export default function RoadmapPage({ lang }: Props) {
  const phases = lang === 'en' ? PHASES_EN : PHASES_FR;
  const isEn = lang === 'en';

  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black text-[#172033] dark:text-[#f1f5f9] mb-6">
          {isEn ? 'Roadmap' : 'Feuille de Route'}
        </h1>
        <p className="text-lg text-[#475467] dark:text-slate-300">
          {isEn
            ? 'Key milestones for the ElyNova ecosystem development and growth.'
            : 'Jalons clés pour le développement et la croissance de l\'écosystème ElyNova.'}
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#1746D2] via-[#D12B9A] to-transparent hidden md:block" />

        <div className="space-y-8">
          {phases.map((phase, i) => {
            const Icon = phase.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative flex gap-6 md:gap-12 items-start"
              >
                <div className={`hidden md:flex absolute left-8 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-white shadow-lg z-10 ${
                  phase.status === 'completed' ? 'bg-emerald-500' :
                  phase.status === 'in_progress' ? 'bg-blue-500 animate-pulse' : 'bg-slate-300'
                }`} />
                <div className={`md:hidden w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  phase.status === 'completed' ? 'bg-emerald-500' :
                  phase.status === 'in_progress' ? 'bg-blue-500' : 'bg-slate-300'
                }`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>

                <div className="ml-16 md:ml-0 flex-1 card-white p-6 hover:border-[#1746D2]/30 transition-all">
                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      phase.status === 'completed' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300' :
                      phase.status === 'in_progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}>
                      {phase.status === 'completed' ? `✓ ${isEn ? 'Completed' : 'Terminé'}` :
                       phase.status === 'in_progress' ? `◌ ${isEn ? 'In Progress' : 'En cours'}` :
                       `○ ${isEn ? 'Planned' : 'Prévu'}`}
                    </span>
                    <h2 className="font-bold text-[#172033] dark:text-[#f1f5f9]">{phase.title}</h2>
                  </div>
                  <p className="text-xs text-[#475467] dark:text-slate-300 font-mono mb-4">{phase.phase}</p>
                  <ul className="space-y-2">
                    {phase.items.map(item => (
                      <li key={item} className="flex items-center gap-2 text-sm text-[#475467] dark:text-slate-300">
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          phase.status === 'completed' ? 'bg-emerald-500' :
                          phase.status === 'in_progress' ? 'bg-blue-500' : 'bg-slate-400'
                        }`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
