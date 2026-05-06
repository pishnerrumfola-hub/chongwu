import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Plus, Sprout } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Pet, PET_DATA_CONFIG } from '../types/pet';
import { getPets, addPet } from '../lib/petStore';
import PetSprite from '../components/PetSprite';
import { cn } from '../lib/utils';

export default function Index() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [isAddOpen, setIsAddOpen] = useState(false);

  useEffect(() => {
    setPets(getPets());
  }, []);

  const refreshPets = () => {
    setPets(getPets());
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-black tracking-tight mb-2 flex items-center gap-2"
          >
            <span className="text-primary text-5xl">🐾</span> 萌宠教室
          </motion.h1>
          <p className="text-muted-foreground font-medium text-lg">每位同学都有自己的专属小伙伴 ✨</p>
        </div>
        <div className="flex gap-4">
          <Link to="/garden" className="btn-push-secondary bg-secondary text-secondary-foreground font-bold px-6 py-3 rounded-2xl flex items-center gap-2">
            <Sprout size={20} />
            🌿 花草园
          </Link>
          <button 
            onClick={() => setIsAddOpen(true)}
            className="btn-push bg-primary text-primary-foreground font-bold px-6 py-3 rounded-2xl flex items-center gap-2"
          >
            <Plus size={20} />
            认养宠物
          </button>
        </div>
      </header>

      {pets.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card card-sticker rounded-[2.5rem] p-20 flex flex-col items-center justify-center text-center border-4 border-dashed border-muted"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-8xl mb-8"
          >
            🐣
          </motion.div>
          <h2 className="text-2xl font-bold mb-4">还没有小伙伴呢！</h2>
          <p className="text-muted-foreground mb-8 max-w-sm">
            点击右上角的“认养宠物”，让教室变得热闹起来吧～
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
          {pets.map((pet, index) => (
            <PetCard key={pet.id} pet={pet} index={index} />
          ))}
        </div>
      )}

      {isAddOpen && (
        <AddPetDialog 
          onClose={() => setIsAddOpen(false)} 
          onSuccess={() => { refreshPets(); setIsAddOpen(false); }} 
        />
      )}
    </div>
  );
}

function PetCard({ pet, index }: { pet: Pet, index: number }) {
  const config = PET_DATA_CONFIG[pet.petType];
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: index * 0.08, type: 'spring', stiffness: 300, damping: 25 }}
    >
      <Link 
        to={`/pet/${pet.id}`}
        className="block bg-card card-sticker rounded-[2rem] p-6 hover:ring-4 hover:ring-primary/20 transition-all group overflow-hidden relative"
      >
        <div className="flex flex-col items-center gap-4">
          <PetSprite pet={pet} size="md" />
          <div className="text-center">
            <div className="font-black text-xl mb-1 truncate max-w-full">
              {pet.petName}
            </div>
            <div className="text-sm font-bold text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">
              👤 {pet.studentName}
            </div>
          </div>
          
          {/* Mini XP Bar */}
          <div className="w-full mt-2">
            <div className="flex justify-between text-[10px] font-bold text-accent-foreground/60 mb-1 px-1">
              <span>Lv.{pet.level}</span>
              <span>{Math.floor((pet.xp / pet.xpToNext) * 100)}%</span>
            </div>
            <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-accent"
                initial={{ width: 0 }}
                animate={{ width: `${(pet.xp / pet.xpToNext) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function AddPetDialog({ onClose, onSuccess }: { onClose: () => void, onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    studentName: '',
    petName: '',
    petType: 'cat' as any
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.petName) return;
    addPet(formData);
    onSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      />
      <motion.div
        initial={{ scale: 0.9, y: 50, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="relative bg-card rounded-[2.5rem] p-8 w-full max-w-md border-b-8 border-muted shadow-2xl"
      >
        <h2 className="text-3xl font-black mb-8 flex items-center gap-2">
          🎉 认养新伙伴
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="font-bold text-sm ml-2">同学姓名</label>
            <input 
              required
              value={formData.studentName}
              onChange={e => setFormData({ ...formData, studentName: e.target.value })}
              className="w-full h-14 bg-muted/50 rounded-2xl px-6 font-bold focus:ring-4 focus:ring-primary/20 outline-none border-2 border-transparent focus:border-primary transition-all"
              placeholder="请输入姓名..."
            />
          </div>
          
          <div className="space-y-2">
            <label className="font-bold text-sm ml-2">宠物昵称</label>
            <input 
              required
              value={formData.petName}
              onChange={e => setFormData({ ...formData, petName: e.target.value })}
              className="w-full h-14 bg-muted/50 rounded-2xl px-6 font-bold focus:ring-4 focus:ring-primary/20 outline-none border-2 border-transparent focus:border-primary transition-all"
              placeholder="给它取个可爱的名字吧..."
            />
          </div>

          <div className="space-y-2">
            <label className="font-bold text-sm ml-2">选择物种</label>
            <div className="grid grid-cols-3 gap-3">
              {(Object.keys(PET_DATA_CONFIG) as (keyof typeof PET_DATA_CONFIG)[]).map(type => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData({ ...formData, petType: type })}
                  className={cn(
                    "flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all",
                    formData.petType === type 
                      ? "bg-primary/10 border-primary ring-2 ring-primary/20" 
                      : "bg-muted/30 border-transparent hover:bg-muted/50"
                  )}
                >
                  <span className="text-3xl mb-1">{PET_DATA_CONFIG[type].emoji}</span>
                  <span className="text-xs font-bold">{PET_DATA_CONFIG[type].name}</span>
                </button>
              ))}
            </div>
          </div>

          <button 
            type="submit"
            className="w-full btn-push bg-primary text-primary-foreground font-black h-16 rounded-2xl text-xl mt-4"
          >
            开始认养 🎉
          </button>
        </form>
      </motion.div>
    </div>
  );
}
