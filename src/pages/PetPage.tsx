import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Utensils, Gamepad2, Bed, GraduationCap, Star, Heart, Zap, Coffee, Handshake, TrendingUp } from 'lucide-react';
import { Pet, EVOLUTION_LEVELS, PET_DATA_CONFIG } from '../types/pet';
import { getPets, updatePetAction, addXp, feedPet, playWithPet, restPet } from '../lib/petStore';
import PetSprite from '../components/PetSprite';
import { cn } from '../lib/utils';

export default function PetPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pet, setPet] = useState<Pet | null>(null);
  const [showEvoDialog, setShowEvoDialog] = useState(false);
  const [speech, setSpeech] = useState("你好呀！今天要做什么呢？");

  useEffect(() => {
    const pets = getPets();
    const found = pets.find(p => p.id === id);
    if (!found) navigate('/');
    else setPet(found);
  }, [id, navigate]);

  const handleAction = (action: (p: Pet) => Pet, say?: string) => {
    if (!pet) return;
    const oldLevel = pet.level;
    const updated = updatePetAction(pet.id, action);
    if (updated) {
      setPet(updated);
      if (say) setSpeech(say);
      
      // 检查进化
      if ((oldLevel < EVOLUTION_LEVELS.evo1 && updated.level >= EVOLUTION_LEVELS.evo1) ||
          (oldLevel < EVOLUTION_LEVELS.evo2 && updated.level >= EVOLUTION_LEVELS.evo2)) {
        setShowEvoDialog(true);
      }
    }
  };

  if (!pet) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 relative">
      <Link to="/" className="inline-flex items-center gap-2 font-bold text-muted-foreground hover:text-primary mb-8 group">
        <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-1" />
        返回班级
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* 左侧：宠物形象展示 */}
        <div className="flex flex-col items-center">
          <div className="relative mb-12">
            <PetSprite pet={pet} size="xl" className="z-10" />
            
            {/* 对话气泡 */}
            <motion.div 
              key={speech}
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="absolute -top-16 -right-16 bg-white rounded-3xl p-4 shadow-xl border-4 border-muted max-w-[200px] z-20"
            >
              <div className="text-sm font-bold text-foreground leading-snug">
                {speech}
              </div>
              <div className="absolute -bottom-2 left-4 w-4 h-4 bg-white border-b-4 border-r-4 border-muted rotate-45" />
            </motion.div>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-4xl font-black mb-2 flex items-center justify-center gap-2">
              {pet.petName}
              <span className="text-xl bg-accent/20 text-accent-foreground px-3 py-1 rounded-full">Lv.{pet.level}</span>
            </h1>
            <p className="text-xl font-bold text-muted-foreground">👤 {pet.studentName} 的伙伴</p>
          </div>

          {/* 状态栏 */}
          <div className="w-full space-y-4 px-6">
            <StatBar icon={<Heart className="text-rose-500" size={16} />} label="心情" color="bg-rose-500" value={pet.mood} />
            <StatBar icon={<Utensils className="text-amber-600" size={16} />} label="饱食" color="bg-amber-500" value={pet.hunger} />
            <StatBar icon={<Zap className="text-cyan-500" size={16} />} label="体力" color="bg-cyan-500" value={pet.energy} />
            
            <div className="pt-4">
              <div className="flex justify-between text-sm font-bold mb-2">
                <span className="flex items-center gap-1"><Star size={14} className="text-accent fill-accent" /> 经验值</span>
                <span>{pet.xp} / {pet.xpToNext}</span>
              </div>
              <div className="h-4 w-full bg-muted rounded-full overflow-hidden border-2 border-white shadow-inner">
                <motion.div 
                  className="h-full bg-accent"
                  animate={{ width: `${(pet.xp / pet.xpToNext) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 右侧：动作按钮 */}
        <div className="space-y-8">
          <section>
            <h3 className="text-lg font-black mb-4 flex items-center gap-2">🌟 课堂表现奖励</h3>
            <div className="grid grid-cols-1 gap-3">
              <XpButton onClick={() => handleAction(p => addXp(p, 20), "作业写得太棒啦！")} icon={<GraduationCap />} label="完成作业" xp="+20" />
              <XpButton onClick={() => handleAction(p => addXp(p, 15), "我也要一起学习！")} icon={<Star />} label="课堂表现" xp="+15" />
              <XpButton onClick={() => handleAction(p => addXp(p, 10), "新的一天开始了～")} icon={<Coffee />} label="早起签到" xp="+10" />
              <XpButton onClick={() => handleAction(p => addXp(p, 15), "你真有爱心！")} icon={<Handshake />} label="帮助同学" xp="+15" />
              <XpButton onClick={() => handleAction(p => addXp(p, 30), "哇！进步真快！")} icon={<TrendingUp />} label="考试进步" xp="+30" />
            </div>
          </section>

          <section>
            <h3 className="text-lg font-black mb-4 flex items-center gap-2">🦴 宠物照护</h3>
            <div className="grid grid-cols-3 gap-4">
              <CareButton 
                onClick={() => handleAction(feedPet, "呼噜呼噜...美味！")} 
                icon={<Utensils />} 
                label="喂食" 
                color="bg-amber-500" 
              />
              <CareButton 
                onClick={() => handleAction(playWithPet, "太好玩啦，再来一次！")} 
                icon={<Gamepad2 />} 
                label="玩耍" 
                color="bg-rose-500" 
              />
              <CareButton 
                onClick={() => handleAction(restPet, "呼...睡个好觉...")} 
                icon={<Bed />} 
                label="休息" 
                color="bg-cyan-500" 
              />
            </div>
          </section>

          {/* 服装切换 (Lv 5+ 解锁) */}
          {pet.level >= 5 && pet.level < EVOLUTION_LEVELS.evo1 && (
            <section>
              <h3 className="text-lg font-black mb-4 flex items-center gap-2">👕 换装间</h3>
              <div className="flex gap-4">
                <button 
                  onClick={() => handleAction(p => ({ ...p, activeCostume: 'none' }))}
                  className={cn("px-4 py-2 rounded-xl font-bold border-2 transition-all", pet.activeCostume === 'none' || !pet.activeCostume ? "border-primary bg-primary/10" : "border-muted")}
                >
                  经典
                </button>
                <button 
                  onClick={() => handleAction(p => ({ ...p, activeCostume: 'costume1' }))}
                  className={cn("px-4 py-2 rounded-xl font-bold border-2 transition-all", pet.activeCostume === 'costume1' ? "border-primary bg-primary/10" : "border-muted")}
                >
                  潮流 ✨
                </button>
                {pet.level >= 10 && (
                  <button 
                    onClick={() => handleAction(p => ({ ...p, activeCostume: 'costume2' }))}
                    className={cn("px-4 py-2 rounded-xl font-bold border-2 transition-all", pet.activeCostume === 'costume2' ? "border-primary bg-primary/10" : "border-muted")}
                  >
                    皇家 👑
                  </button>
                )}
              </div>
            </section>
          )}
        </div>
      </div>

      <AnimatePresence>
        {showEvoDialog && (
          <EvolutionCelebration 
            pet={pet} 
            onClose={() => setShowEvoDialog(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function StatBar({ icon, label, color, value }: { icon: React.ReactNode, label: string, color: string, value: number }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[11px] font-black uppercase tracking-wider text-muted-foreground mb-0.5 px-1">
        <span className="flex items-center gap-1">{icon} {label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2.5 w-full bg-muted rounded-full overflow-hidden border border-white shadow-sm">
        <motion.div 
          className={cn("h-full", color)}
          animate={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function XpButton({ onClick, icon, label, xp }: { onClick: () => void, icon: React.ReactNode, label: string, xp: string }) {
  return (
    <button 
      onClick={onClick}
      className="btn-push-accent bg-white border-2 border-accent/20 p-4 rounded-2xl flex items-center justify-between group hover:border-accent transition-colors"
    >
      <div className="flex items-center gap-4">
        <div className="bg-accent/10 p-2 rounded-xl text-accent-foreground group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <span className="font-black text-lg">{label}</span>
      </div>
      <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full font-black text-sm">{xp} XP</span>
    </button>
  );
}

function CareButton({ onClick, icon, label, color }: { onClick: () => void, icon: React.ReactNode, label: string, color: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn("btn-push min-h-[100px] flex flex-col items-center justify-center gap-2 p-4 rounded-2xl text-white font-black", color)}
    >
      <div className="bg-white/20 p-2 rounded-full">
        {icon}
      </div>
      <span>{label}</span>
    </button>
  );
}

function EvolutionCelebration({ pet, onClose }: { pet: Pet, onClose: () => void }) {
  const config = PET_DATA_CONFIG[pet.petType];
  const stage = pet.level >= EVOLUTION_LEVELS.evo2 ? config.evo2 : config.evo1;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-primary/20 backdrop-blur-md"
      />
      <motion.div
        initial={{ scale: 0.5, rotate: -10, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        exit={{ scale: 1.5, opacity: 0 }}
        className="relative bg-card rounded-[3rem] p-12 text-center shadow-2xl border-t-8 border-white max-w-lg"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          className="absolute inset-0 flex items-center justify-center -z-10"
        >
          <div className="w-[120%] h-[120%] bg-gradient-to-tr from-accent/0 via-accent/30 to-accent/0 rounded-full blur-3xl" />
        </motion.div>

        <div className="text-8xl mb-8">✨</div>
        <h2 className="text-5xl font-black mb-4">进化成功！</h2>
        <p className="text-2xl font-bold text-muted-foreground mb-12">
          {pet.petName} 觉醒成为了 <span className="text-primary">{stage}</span>！
        </p>
        
        <div className="flex justify-center mb-12">
          <PetSprite pet={pet} size="lg" isFloating={false} className="scale-125" />
        </div>

        <button 
          onClick={onClose}
          className="btn-push-accent bg-accent text-accent-foreground font-black px-12 py-5 rounded-2xl text-2xl"
        >
          太棒啦！
        </button>
      </motion.div>
    </div>
  );
}
