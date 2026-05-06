
export type PetType = 'cat' | 'dog' | 'rabbit' | 'hamster' | 'bird' | 'turtle';
export type CostumeId = 'none' | 'costume1' | 'costume2';
export type EvolutionStage = 'base' | 'evo1' | 'evo2';

export interface Pet {
  id: string;
  studentName: string;
  petName: string;
  petType: PetType;
  level: number;
  xp: number;
  xpToNext: number;
  mood: number;          // 0-100
  hunger: number;        // 0-100
  energy: number;        // 0-100
  activeCostume?: CostumeId;
  createdAt: number;
}

export const XP_PER_LEVEL = 100;

export const PET_DATA_CONFIG: Record<PetType, {
  name: string;
  base: string;
  evo1: string;
  evo2: string;
  emoji: string;
}> = {
  cat: { name: '小猫', base: '小猫咪', evo1: '天使猫', evo2: '仙灵猫', emoji: '🐱' },
  dog: { name: '小狗', base: '小狗狗', evo1: '超能犬', evo2: '黄金战犬', emoji: '🐶' },
  rabbit: { name: '兔子', base: '小兔兔', evo1: '魔法兔', evo2: '月光守护兔', emoji: '🐰' },
  hamster: { name: '仓鼠', base: '小仓鼠', evo1: '探险鼠', evo2: '太空仓鼠', emoji: '🐹' },
  bird: { name: '小鸟', base: '小鸟儿', evo1: '火焰鸟', evo2: '雷霆神鸟', emoji: '🐦' },
  turtle: { name: '乌龟', base: '小乌龟', evo1: '龙翼龟', evo2: '黄金龙龟', emoji: '🐢' }
};

export const EVOLUTION_LEVELS = {
  evo1: 8,
  evo2: 15
};
