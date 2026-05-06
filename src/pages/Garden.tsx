import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sun, Cloud, CloudRain, Snowflake, Umbrella, Tent } from 'lucide-react';
import { Pet, PET_DATA_CONFIG } from '../types/pet';
import { getPets } from '../lib/petStore';
import { cn } from '../lib/utils';

type Weather = 'sunny' | 'cloudy' | 'rainy' | 'snowy';

interface GardenPet extends Pet {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  state: 'idle' | 'walk' | 'jump' | 'sniff';
  facingLeft: boolean;
  lastTalk: string;
}

const GARDEN_W = 1000;
const GARDEN_H = 500;

export default function Garden() {
  const [pets, setPets] = useState<GardenPet[]>([]);
  const [weather, setWeather] = useState<Weather>('sunny');
  const [showRains, setShowRains] = useState(false);

  const PAVILIONS = [
    { name: '春风亭', x: 200, y: 150 },
    { name: '听雨亭', x: 500, y: 350 },
    { name: '赏花亭', x: 800, y: 180 }
  ];

  useEffect(() => {
    const rawPets = getPets();
    setPets(rawPets.map(p => ({
      ...p,
      x: Math.random() * GARDEN_W,
      y: Math.random() * GARDEN_H,
      targetX: Math.random() * GARDEN_W,
      targetY: Math.random() * GARDEN_H,
      state: 'idle',
      facingLeft: false,
      lastTalk: ''
    })));

    // 随机切换天气
    const weatherTimer = setInterval(() => {
      const weathers: Weather[] = ['sunny', 'cloudy', 'rainy', 'snowy'];
      setWeather(prev => weathers[(weathers.indexOf(prev) + 1) % weathers.length]);
    }, 15000);

    return () => clearInterval(weatherTimer);
  }, []);

  // AI Logic Loop
  useEffect(() => {
    const tick = setInterval(() => {
      setPets(prev => prev.map(pet => {
        let { x, y, targetX, targetY, state, facingLeft } = pet;
        
        // 如果下雨/雪，强制前往最近的亭子
        if (weather === 'rainy' || weather === 'snowy') {
          const nearest = PAVILIONS.reduce((prev, curr) => {
            const d1 = Math.sqrt((prev.x - x)**2 + (prev.y - y)**2);
            const d2 = Math.sqrt((curr.x - x)**2 + (curr.y - y)**2);
            return d1 < d2 ? prev : curr;
          });
          targetX = nearest.x;
          targetY = nearest.y;
        }

        const dist = Math.sqrt((targetX - x)**2 + (targetY - y)**2);
        
        if (dist < 5) {
          // 到达目标，切换状态
          if (state === 'walk') {
            state = Math.random() > 0.5 ? 'idle' : 'sniff';
            // 设置新的随机目标
            if (weather === 'sunny' || weather === 'cloudy') {
               targetX = Math.random() * GARDEN_W;
               targetY = Math.random() * GARDEN_H;
            }
          } else {
             state = 'walk';
          }
        } else {
          // 移动
          const speed = 1.5;
          const dx = (targetX - x) / dist;
          const dy = (targetY - y) / dist;
          x += dx * speed;
          y += dy * speed;
          facingLeft = dx < 0;
          state = 'walk';
        }

        return { ...pet, x, y, targetX, targetY, state, facingLeft };
      }));
    }, 50);

    return () => clearInterval(tick);
  }, [weather]);

  const getWeatherIcon = () => {
    switch(weather) {
      case 'sunny': return <Sun className="text-yellow-500" />;
      case 'cloudy': return <Cloud className="text-slate-400" />;
      case 'rainy': return <CloudRain className="text-blue-500" />;
      case 'snowy': return <Snowflake className="text-white" />;
    }
  };

  const getWeatherName = () => {
    switch(weather) {
      case 'sunny': return '晴天';
      case 'cloudy': return '多云';
      case 'rainy': return '有雨';
      case 'snowy': return '有雪';
    }
  };

  return (
    <div className="h-screen w-full flex flex-col bg-sky-100 overflow-hidden relative">
      {/* 顶部导航 */}
      <div className="absolute top-6 left-6 z-50 flex items-center gap-6">
        <Link to="/" className="btn-push bg-white p-3 rounded-2xl flex items-center gap-2 font-black shadow-xl">
          <ArrowLeft size={20} />
          离开花园
        </Link>
        <div className="bg-white/80 backdrop-blur-sm px-6 py-3 rounded-2xl flex items-center gap-3 font-black shadow-xl border-2 border-white">
          <span className="text-2xl">{getWeatherIcon()}</span>
          <span>当前天气：{getWeatherName()}</span>
        </div>
      </div>

      {/* 草地背景 */}
      <div 
        className="flex-1 mt-20 mx-6 mb-6 rounded-[3rem] relative shadow-2xl border-8 border-white overflow-hidden"
        style={{ background: 'linear-gradient(to bottom, #86efac, #4ade80)' }}
      >
        {/* 装饰物：亭子 */}
        {PAVILIONS.map(p => (
          <div key={p.name} className="absolute flex flex-col items-center" style={{ left: p.x, top: p.y }}>
            <div className="relative">
              <Tent size={120} className="text-white/40" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <Umbrella size={40} className="text-white/20" />
              </div>
            </div>
            <span className="bg-white/40 px-3 py-1 rounded-full text-xs font-bold text-white mt-1">{p.name}</span>
          </div>
        ))}

        {/* 天气特效粒子 */}
        <AnimatePresence>
          {weather === 'rainy' && (
            <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
               {Array.from({ length: 40 }).map((_, i) => (
                 <motion.div 
                   key={i}
                   initial={{ y: -20, opacity: 0 }}
                   animate={{ y: GARDEN_H + 200, opacity: 1 }}
                   transition={{ repeat: Infinity, duration: 1, delay: i * 0.05, ease: 'linear' }}
                   className="absolute w-0.5 h-4 bg-blue-400"
                   style={{ left: `${(i / 40) * 100}%` }}
                 />
               ))}
            </div>
          )}
          {weather === 'snowy' && (
             <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
               {Array.from({ length: 30 }).map((_, i) => (
                 <motion.div 
                   key={i}
                   initial={{ y: -20, opacity: 0, x: 0 }}
                   animate={{ y: GARDEN_H + 200, opacity: 0.8, x: [0, 10, -10, 0] }}
                   transition={{ repeat: Infinity, duration: 3, delay: i * 0.1, ease: 'linear' }}
                   className="absolute w-2 h-2 bg-white rounded-full blur-[1px]"
                   style={{ left: `${(i / 30) * 100}%` }}
                 />
               ))}
            </div>
          )}
        </AnimatePresence>

        {/* 宠物模型 */}
        {pets.map(pet => (
          <motion.div
            key={pet.id}
            className="absolute z-20 cursor-pointer"
            animate={{ x: pet.x, y: pet.y }}
            transition={{ type: 'tween', ease: 'linear', duration: 0.05 }}
          >
             <Link to={`/pet/${pet.id}`} className="block relative group">
                {/* 名字标签 */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full bg-white/90 shadow-sm border-2 border-white flex items-center gap-1">
                   <span className={cn(
                     "w-2 h-2 rounded-full",
                     pet.mood > 80 ? 'bg-green-500' : pet.mood > 50 ? 'bg-blue-500' : pet.mood > 30 ? 'bg-yellow-500' : 'bg-red-500'
                   )} />
                   <span className="text-[10px] font-black">{pet.petName}</span>
                </div>

                {/* 状态 Emoji */}
                <div className="absolute -top-6 -right-4 text-xl">
                   {weather === 'rainy' && (Math.sqrt((pet.x - pet.targetX)**2 + (pet.y - pet.targetY)**2) > 10) ? '☂️' : (pet.state === 'sniff' ? '🌸' : (pet.state === 'jump' ? '⭐' : ''))}
                </div>

                {/* 宠物本体组件 */}
                <div className={cn("transition-transform", pet.facingLeft ? 'scale-x-1' : '-scale-x-1')}>
                   <div className={cn("text-5xl select-none transition-all", pet.state === 'walk' ? 'animate-bounce' : '')}>
                      {PET_DATA_CONFIG[pet.petType].emoji}
                   </div>
                </div>

                {/* 对话提示 */}
                {Math.random() > 0.999 && (
                  <div className="absolute -top-20 bg-white p-2 rounded-xl text-[10px] font-bold shadow-xl">
                    {weather === 'rainy' ? '下雨啦！快躲起来！' : '这里真亮堂～'}
                  </div>
                )}
             </Link>
          </motion.div>
        ))}
      </div>

      {/* 底部浮云背景装饰 */}
      <div className="absolute bottom-0 left-0 w-full h-24 overflow-hidden pointer-events-none">
         <motion.div 
           animate={{ x: [-200, 200] }}
           transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
           className="flex gap-40 text-8xl text-white/20"
         >
           <span>☁️</span><span>☁️</span><span>☁️</span><span>☁️</span>
         </motion.div>
      </div>
    </div>
  );
}
