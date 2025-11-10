
import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Settings } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';

const AppHeader = () => {
  const { toast } = useToast();

  const handleNotImplemented = () => {
    toast({
      title: "Feature coming soon!",
      description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
      variant: "destructive",
    });
  };

  return (
    <header className="flex justify-between items-center p-6 bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10">
      <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.5 }}>
        <div className="flex items-center gap-3">
          <img className="h-10 w-10 rounded-full border-2 border-purple-500" alt="User avatar" src="https://images.unsplash.com/photo-1683071765673-ff92ff1645dc" />
          <div>
            <p className="text-sm text-gray-400">Welcome back,</p>
            <p className="font-bold text-lg">Alex</p>
          </div>
        </div>
      </motion.div>
      <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.5 }} className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={handleNotImplemented}>
          <Bell className="h-6 w-6 text-gray-300 hover:text-white transition-colors" />
        </Button>
        <Button variant="ghost" size="icon" onClick={handleNotImplemented}>
          <Settings className="h-6 w-6 text-gray-300 hover:text-white transition-colors" />
        </Button>
      </motion.div>
    </header>
  );
};

export default AppHeader;
