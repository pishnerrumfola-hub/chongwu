import { Pet, CostumeId, EVOLUTION_LEVELS, PET_DATA_CONFIG } from '../types/pet';
import { motion } from 'motion/react';

interface PetSpriteProps {
  pet: Pet;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  isFloating?: boolean;
}

export default function PetSprite({ pet, size = 'md', className, isFloating = true }: PetSpriteProps) {
  const stage = pet.level >= EVOLUTION_LEVELS.evo2 ? 'evo2' : pet.level >= EVOLUTION_LEVELS.evo1 ? 'evo1' : 'base';
  const config = PET_DATA_CONFIG[pet.petType];
  
  // 决定显示的名称
  const evolveName = stage === 'evo2' ? config.evo2 : stage === 'evo1' ? config.evo1 : config.base;
  
  // 尺寸映射
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-48 h-48',
    xl: 'w-64 h-64'
  };

  // 生成一个基于类型的 Placeholder 样式或图片
  // 实际项目中这里使用真正的资产路径：`/assets/pets/${pet.petType}-${stage}-${pet.activeCostume}.png`
  // 此处使用 emoji 配合背景模拟，确保视觉效果
  const getBackgroundColor = () => {
    switch(pet.petType) {
      case 'cat': return 'bg-orange-100';
      case 'dog': return 'bg-blue-100';
      case 'rabbit': return 'bg-pink-100';
      case 'hamster': return 'bg-yellow-100';
      case 'bird': return 'bg-cyan-100';
      case 'turtle': return 'bg-green-100';
      default: return 'bg-gray-100';
    }
  };

  return (
    <motion.div
      className={cn("relative flex items-center justify-center rounded-full", sizeClasses[size], getBackgroundColor(), className)}
      animate={isFloating ? { y: [0, -8, 0] } : {}}
      transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <span className={cn("select-none", size === 'sm' ? 'text-2xl' : size === 'md' ? 'text-4xl' : size === 'lg' ? 'text-7xl' : 'text-9xl')}>
        {config.emoji}
      </span>

      {/* 进化徽章 */}
      {stage !== 'base' && (
        <div className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-[10px] px-2 py-0.5 rounded-full font-bold border-2 border-white shadow-sm">
          {stage === 'evo2' ? '⭐ 传说' : '⚡ 觉醒'}
        </div>
      )}

      {/* 服装装饰 (简化逻辑) */}
      {pet.activeCostume && pet.activeCostume !== 'none' && stage === 'base' && (
        <div className="absolute -bottom-2 bg-primary/20 backdrop-blur-sm px-2 py-0.5 rounded-md text-[10px] text-primary font-bold border border-primary/30">
          {pet.activeCostume === 'costume1' ? '潮流装 ✨' : '皇家装 👑'}
        </div>
      )}
    </motion.div>
  );
}

import { cn } from '../lib/utils';
