import { Pet, XP_PER_LEVEL, EVOLUTION_LEVELS } from '../types/pet';

const STORAGE_KEY = 'classroom-pets';

export const getPets = (): Pet[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const savePets = (pets: Pet[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pets));
};

export const addPet = (pet: Omit<Pet, 'id' | 'level' | 'xp' | 'xpToNext' | 'mood' | 'hunger' | 'energy' | 'createdAt'>) => {
  const pets = getPets();
  const newPet: Pet = {
    ...pet,
    id: crypto.randomUUID(),
    level: 1,
    xp: 0,
    xpToNext: XP_PER_LEVEL,
    mood: 80,
    hunger: 80,
    energy: 80,
    createdAt: Date.now()
  };
  savePets([...pets, newPet]);
  return newPet;
};

export const updatePetAction = (id: string, updateFn: (pet: Pet) => Pet) => {
  const pets = getPets();
  const updatedPets = pets.map(p => p.id === id ? updateFn(p) : p);
  savePets(updatedPets);
  return updatedPets.find(p => p.id === id);
};

export const addXp = (pet: Pet, amount: number): Pet => {
  let newXp = pet.xp + amount;
  let newLevel = pet.level;
  
  while (newXp >= pet.xpToNext) {
    newXp -= pet.xpToNext;
    newLevel++;
  }

  return {
    ...pet,
    level: newLevel,
    xp: newXp,
    xpToNext: XP_PER_LEVEL,
    mood: Math.min(100, pet.mood + amount / 2),
    hunger: Math.max(0, pet.hunger - amount / 4),
    energy: Math.max(0, pet.energy - amount / 5),
  };
};

export const feedPet = (pet: Pet): Pet => ({
  ...pet,
  hunger: Math.min(100, pet.hunger + 25),
  energy: Math.min(100, pet.energy + 10)
});

export const playWithPet = (pet: Pet): Pet => ({
  ...pet,
  mood: Math.min(100, pet.mood + 20),
  energy: Math.max(0, pet.energy - 15)
});

export const restPet = (pet: Pet): Pet => ({
  ...pet,
  energy: Math.min(100, pet.energy + 30),
  mood: Math.min(100, pet.mood + 5)
});
