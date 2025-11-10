
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useData } from '@/contexts/DataContext';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, ArrowDownLeft, Plus, History, MonitorPlay, ShoppingCart, Coffee, Landmark, Bot } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';

const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " years ago";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " months ago";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " days ago";
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + " hours ago";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + " minutes ago";
  return Math.floor(seconds) + " seconds ago";
};

const iconMap = {
  'google': () => <img alt="Google logo" class="h-6 w-6" src="https://images.unsplash.com/photo-1678483789111-3a04c4628bd6" />,
  'apple': () => <img alt="Apple logo" class="h-6 w-6" src="https://images.unsplash.com/photo-1646640889939-9ce432a1f6b7" />,
  'wallet': Bot,
  'arrow-down-left': ArrowDownLeft,
  'landmark': Landmark,
  'monitor-play': MonitorPlay,
  'shopping-cart': ShoppingCart,
  'coffee': Coffee,
};

const HomePage = () => {
    const { balance, transactions, user, paymentMethods, wallets } = useData();
    const navigate = useNavigate();
    const { toast } = useToast();

    const handleAddMoney = () => {
        toast({
            title: "Feature coming soon!",
            description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
            variant: "destructive",
        });
    }

    const allPaymentOptions = [
        ...paymentMethods,
        ...wallets.map(w => ({ id: w.id, name: w.name, icon: 'wallet' }))
    ];

    return (
        <>
            <Helmet>
                <title>Home - PayApp</title>
                <meta name="description" content="Your payment dashboard" />
            </Helmet>
            <div className="space-y-6">
                 {/* Header */}
                <header className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <img className="h-12 w-12 rounded-full border-2 border-purple-500" alt="User avatar" src={user.avatar} />
                        <div>
                            <p className="text-md text-gray-400">Welcome back,</p>
                            <p className="font-bold text-xl">{user.name}</p>
                        </div>
                    </div>
                </header>
                
                {/* Balance Card */}
                <motion.div 
                    className="p-6 rounded-2xl bg-gradient-to-br from-purple-700 to-indigo-800 text-white shadow-lg shadow-purple-900/40"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="text-md font-light text-indigo-200">Available Balance</p>
                    <p className="text-4xl font-bold tracking-tighter">${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                    <div className="mt-6 grid grid-cols-3 gap-2">
                        <Button className="bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 flex-col h-auto py-2" onClick={() => navigate('/payments')}>
                            <ArrowUpRight className="h-5 w-5 mb-1" /> <span className="text-xs">Send</span>
                        </Button>
                        <Button className="bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 flex-col h-auto py-2" onClick={() => navigate('/payments')}>
                            <ArrowDownLeft className="h-5 w-5 mb-1" /> <span className="text-xs">Request</span>
                        </Button>
                        <Button className="bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 flex-col h-auto py-2" onClick={handleAddMoney}>
                            <Plus className="h-5 w-5 mb-1" /> <span className="text-xs">Add Money</span>
                        </Button>
                    </div>
                </motion.div>

                {/* Linked Payment Options */}
                <div>
                     <h2 className="text-xl font-bold mb-3">Payment Methods</h2>
                     <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4">
                        {allPaymentOptions.map((item, index) => {
                            const Icon = iconMap[item.icon];
                            return (
                                <motion.div key={item.id} className="flex-shrink-0 w-40 p-4 rounded-xl bg-gray-800/50 flex flex-col items-start gap-3"
                                    initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }}>
                                    <div className="h-10 w-10 bg-gray-700 rounded-full flex items-center justify-center">
                                       <Icon />
                                    </div>
                                    <span className="font-semibold text-sm">{item.name}</span>
                                </motion.div>
                            )
                        })}
                     </div>
                </div>

                {/* Recent Transactions */}
                <div>
                    <div className="flex justify-between items-center mb-3">
                        <h2 className="text-xl font-bold">Recent Transactions</h2>
                        <Button variant="ghost" className="text-purple-400 hover:text-purple-300 text-sm p-2">
                           View All
                        </Button>
                    </div>
                    <div className="space-y-3">
                        {transactions.slice(0, 4).map((tx, index) => {
                            const TransactionIcon = tx.type === 'sent' ? ArrowUpRight : iconMap[tx.icon] || ArrowDownLeft;
                            const color = tx.type === 'sent' ? 'text-red-400' : 'text-green-400';
                            const sign = tx.type === 'sent' ? '-' : '+';

                            return (
                                <motion.div
                                    key={tx.id}
                                    className="flex items-center justify-between p-3 rounded-xl bg-gray-800/50"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: index * 0.1 }}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded-full bg-gray-700 flex items-center justify-center">
                                          <TransactionIcon className={`h-5 w-5 ${tx.type === 'sent' ? 'text-white' : color}`} />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-sm">{tx.to || tx.from}</p>
                                            <p className="text-xs text-gray-400">{timeAgo(tx.date)}</p>
                                        </div>
                                    </div>
                                    <p className={`font-bold text-md ${color}`}>
                                        {sign}${tx.amount}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </>
    );
};

export default HomePage;
