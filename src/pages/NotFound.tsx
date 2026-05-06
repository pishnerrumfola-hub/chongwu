import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center"
      >
        <span className="text-9xl mb-8 block">🔍</span>
        <h1 className="text-4xl font-black mb-4">哎呀，地方找不到了</h1>
        <p className="text-muted-foreground mb-8">我们的宠物可能把它叼走了...</p>
        <Link to="/" className="btn-push bg-primary text-primary-foreground font-bold px-8 py-4 rounded-2xl flex items-center gap-2 mx-auto w-fit">
          <Home size={20} />
          回到教室首页
        </Link>
      </motion.div>
    </div>
  );
}
