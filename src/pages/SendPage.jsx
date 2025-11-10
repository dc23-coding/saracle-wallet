
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { useData } from '@/contexts/DataContext';
import { useNavigate } from 'react-router-dom';

const SendPage = () => {
    const { toast } = useToast();
    const { addTransaction } = useData();
    const navigate = useNavigate();
    const [recipient, setRecipient] = useState('');
    const [amount, setAmount] = useState('');
    
    const handleSend = (e) => {
        e.preventDefault();
        if (!recipient || !amount) {
            toast({
                title: "Uh oh!",
                description: "Please fill in all fields.",
                variant: "destructive",
            });
            return;
        }

        addTransaction({
            type: 'sent',
            amount: parseFloat(amount).toFixed(2),
            to: recipient,
            icon: 'arrow-up-right'
        });

        toast({
            title: "Success! ✨",
            description: `You sent $${amount} to ${recipient}.`,
        });

        navigate('/');
    };

    return (
        <>
            <Helmet>
                <title>Send Money - PayApp</title>
                <meta name="description" content="Send money to anyone instantly." />
            </Helmet>
            <motion.div
                className="space-y-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                    Send Money
                </h1>

                <form onSubmit={handleSend} className="space-y-6 p-6 bg-gray-800/50 rounded-2xl">
                    <div>
                        <label htmlFor="recipient" className="block text-sm font-medium text-gray-300 mb-2">Recipient</label>
                        <Input 
                            id="recipient" 
                            placeholder="Enter name, @tag, or phone" 
                            value={recipient}
                            onChange={(e) => setRecipient(e.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="amount" className="block text-sm font-medium text-gray-300 mb-2">Amount</label>
                        <Input 
                            id="amount" 
                            type="number" 
                            placeholder="$0.00" 
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />
                    </div>
                     <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button type="submit" className="w-full text-lg font-bold py-6 bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 transition-opacity">
                            Send Now
                        </Button>
                    </motion.div>
                </form>
            </motion.div>
        </>
    );
};

export default SendPage;
