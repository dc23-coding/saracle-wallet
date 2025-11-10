
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { Copy, Share2 } from 'lucide-react';

const RequestPaymentFlow = () => {
    const { toast } = useToast();
    const [amount, setAmount] = useState('');
    const [note, setNote] = useState('');
    const [recipient, setRecipient] = useState('');
    const [linkGenerated, setLinkGenerated] = useState(false);
    
    const paymentLink = `https://payapp.example/pay?to=@alex&amount=${amount}&note=${note}`;

    const handleGenerate = (e) => {
        e.preventDefault();
        if (!amount) {
            toast({ title: "Amount is required", variant: "destructive" });
            return;
        }
        setLinkGenerated(true);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(paymentLink);
        toast({ title: "Payment link copied!" });
    };

    return (
        <div className="p-4 bg-gray-800/50 rounded-2xl space-y-6">
            {!linkGenerated ? (
                <motion.form key="form" onSubmit={handleGenerate} exit={{ opacity: 0, x: -50 }} className="space-y-4">
                    <h3 className="font-bold text-lg">Request a Payment</h3>
                    <Input type="number" placeholder="Amount ($)" value={amount} onChange={e => setAmount(e.target.value)} />
                    <Input placeholder="For (e.g. Lunch, Rent)" value={note} onChange={e => setNote(e.target.value)} />
                    <Input placeholder="From (optional)" value={recipient} onChange={e => setRecipient(e.target.value)} />
                    <Button type="submit" className="w-full">Generate Link / QR Code</Button>
                </motion.form>
            ) : (
                <motion.div key="result" initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-4 text-center flex flex-col items-center">
                    <h3 className="font-bold text-2xl text-green-400">Payment Request Ready!</h3>
                    <p className="text-gray-300">Requesting <span className="font-bold text-white">${amount}</span> {recipient && `from ${recipient}`}.</p>
                    <div className="p-4 bg-white rounded-xl shadow-lg my-4">
                        <img className="h-40 w-40" alt="QR code for payment request" src="https://images.unsplash.com/photo-1595079676339-1534801ad6cf" />
                    </div>
                    <div className="w-full p-3 bg-gray-900 rounded-lg flex items-center justify-between gap-2">
                        <p className="text-xs text-gray-400 truncate ">{paymentLink}</p>
                        <Button size="icon" variant="ghost" onClick={handleCopy}>
                            <Copy className="h-5 w-5 text-purple-400" />
                        </Button>
                    </div>
                     <Button className="w-full"><Share2 className="mr-2 h-4 w-4"/> Share</Button>
                </motion.div>
            )}
        </div>
    );
};

export default RequestPaymentFlow;
