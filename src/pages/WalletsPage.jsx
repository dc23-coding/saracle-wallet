
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '@/contexts/DataContext';
import { Button } from '@/components/ui/button';
import { Plus, Wifi } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const WalletCard = ({ wallet, index }) => (
    <motion.div
        className="p-6 rounded-2xl bg-gray-800/50 flex flex-col justify-between"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
    >
        <div className="flex justify-between items-start">
            <div>
                <p className="text-lg font-bold text-white">{wallet.name}</p>
                <p className="text-sm text-purple-400">{wallet.chain}</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-gray-700 flex items-center justify-center">
              <img class="h-6 w-6" alt={`${wallet.name} logo`} src="https://images.unsplash.com/photo-1638913972776-873fc7af3fdf" />
            </div>
        </div>
        <div className="mt-6">
            <p className="text-xs text-gray-400">Address</p>
            <p className="font-mono text-sm break-all">{wallet.address}</p>
            <p className="text-2xl font-bold mt-2">{wallet.balance}</p>
        </div>
    </motion.div>
);

const WalletPlaceholder = () => (
    <motion.div
        className="p-6 rounded-2xl bg-gray-800/50 flex flex-col justify-center items-center gap-4 border-2 border-dashed border-gray-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
    >
        <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        >
            <Wifi className="h-10 w-10 text-purple-500" />
        </motion.div>
        <p className="text-gray-400">Connecting to WalletConnect...</p>
    </motion.div>
);

const WalletsPage = () => {
    const { wallets } = useData();
    const { toast } = useToast();
    const [isConnecting, setIsConnecting] = useState(false);

    const handleConnectWallet = () => {
        setIsConnecting(true);
        // Simulate connection
        setTimeout(() => {
            setIsConnecting(false);
            toast({
                title: "WalletConnect not available",
                description: "🚧 This feature isn't implemented yet. You can request it next!",
                variant: "destructive",
            });
        }, 3000);
    };

    return (
        <>
            <Helmet>
                <title>Wallets - PayApp</title>
                <meta name="description" content="Manage your connected crypto wallets." />
            </Helmet>
            <motion.div
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <div className="flex justify-between items-center">
                     <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
                        Wallets
                    </h1>
                    <Button onClick={handleConnectWallet} disabled={isConnecting}>
                        <Plus className="mr-2 h-4 w-4" /> Connect New
                    </Button>
                </div>
               
                <div className="space-y-4">
                    <AnimatePresence>
                        {isConnecting && <WalletPlaceholder />}
                    </AnimatePresence>
                    {wallets.map((wallet, index) => (
                        <WalletCard key={wallet.id} wallet={wallet} index={index} />
                    ))}
                </div>
            </motion.div>
        </>
    );
};

export default WalletsPage;
