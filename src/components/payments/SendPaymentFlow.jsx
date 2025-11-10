
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { useData } from '@/contexts/DataContext';
import { useNavigate } from 'react-router-dom';
import { Check, Send, UserPlus, Bot } from 'lucide-react';

const SendPaymentFlow = () => {
    const { toast } = useToast();
    const { addTransaction, paymentMethods, wallets } = useData();
    const navigate = useNavigate();

    const [step, setStep] = useState(1);
    const [recipient, setRecipient] = useState('');
    const [paymentMethod, setPaymentMethod] = useState(null);
    const [amount, setAmount] = useState('');
    const [note, setNote] = useState('');

    const allPaymentOptions = [
        ...paymentMethods,
        ...wallets.map(w => ({ id: w.id, name: w.name, icon: 'wallet' }))
    ];
    
    const iconMap = {
        'google': () => <img alt="Google logo" class="h-6 w-6" src="https://images.unsplash.com/photo-1678483789111-3a04c4628bd6" />,
        'apple': () => <img alt="Apple logo" class="h-6 w-6" src="https://images.unsplash.com/photo-1646640889939-9ce432a1f6b7" />,
        'wallet': Bot,
    };

    const handleNext = () => setStep(prev => prev + 1);
    
    const handleSend = (e) => {
        e.preventDefault();
        if (!recipient || !amount || !paymentMethod) {
            toast({
                title: "Uh oh!",
                description: "Please complete all fields before sending.",
                variant: "destructive",
            });
            return;
        }
        setStep(4); // Confirmation step
    };
    
    const handleConfirm = () => {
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
    }

    return (
        <div className="p-4 bg-gray-800/50 rounded-2xl space-y-6">
            <AnimatePresence mode="wait">
                {step === 1 && (
                     <motion.div key="step1" exit={{ opacity: 0, x: -50 }} className="space-y-4">
                        <h3 className="font-bold text-lg">1. Choose Recipient</h3>
                        <Input placeholder="Enter name, @tag, or address" value={recipient} onChange={e => setRecipient(e.target.value)} />
                        <Button onClick={handleNext} disabled={!recipient} className="w-full">Next</Button>
                    </motion.div>
                )}
                 {step === 2 && (
                     <motion.div key="step2" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ opacity: 0, x: -50 }} className="space-y-4">
                        <h3 className="font-bold text-lg">2. Select Payment Method</h3>
                        <div className="grid grid-cols-2 gap-3">
                        {allPaymentOptions.map(option => {
                            const Icon = iconMap[option.icon];
                            return (
                                <div key={option.id} onClick={() => setPaymentMethod(option)} 
                                    className={`p-4 rounded-lg cursor-pointer border-2 ${paymentMethod?.id === option.id ? 'border-purple-500 bg-purple-500/10' : 'border-gray-700 bg-gray-700/50'}`}>
                                    <Icon />
                                    <p className="font-semibold mt-2">{option.name}</p>
                                </div>
                            )
                        })}
                        </div>
                        <Button onClick={handleNext} disabled={!paymentMethod} className="w-full">Next</Button>
                    </motion.div>
                )}
                {step === 3 && (
                     <motion.form key="step3" onSubmit={handleSend} initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ opacity: 0, x: -50 }} className="space-y-4">
                        <h3 className="font-bold text-lg">3. Enter Amount</h3>
                        <Input type="number" placeholder="$0.00" value={amount} onChange={e => setAmount(e.target.value)} />
                        <Input placeholder="Add a note (optional)" value={note} onChange={e => setNote(e.target.value)} />
                        <Button type="submit" className="w-full">Review Payment</Button>
                    </motion.form>
                )}
                 {step === 4 && (
                     <motion.div key="step4" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="space-y-4 text-center">
                        <h3 className="font-bold text-2xl text-purple-300">Confirm Payment</h3>
                        <p className="text-gray-400">You are sending</p>
                        <p className="text-5xl font-bold">${amount}</p>
                        <p className="text-gray-400">to <span className="font-bold text-white">{recipient}</span></p>
                        {note && <p className="text-gray-400">Note: "{note}"</p>}
                        <p className="text-gray-400">from <span className="font-bold text-white">{paymentMethod.name}</span></p>
                        <Button onClick={handleConfirm} className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-lg h-12">
                            <Check className="mr-2"/> Confirm & Pay
                        </Button>
                     </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SendPaymentFlow;
