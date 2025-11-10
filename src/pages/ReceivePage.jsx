
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Copy, Share2 } from 'lucide-react';

const ReceivePage = () => {
    const { toast } = useToast();
    const myTag = '@alex';

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
        toast({
            title: 'Copied to clipboard!',
            description: `${text} is ready to be shared.`,
        });
    };
    
    const handleNotImplemented = () => {
        toast({
          title: "Feature coming soon!",
          description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
          variant: "destructive",
        });
    };

    return (
        <>
            <Helmet>
                <title>Receive Money - PayApp</title>
                <meta name="description" content="Receive money using your QR code or tag." />
            </Helmet>
            <motion.div
                className="text-center space-y-8 flex flex-col items-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-cyan-500">
                    Receive Payment
                </h1>

                <div className="p-8 bg-white rounded-3xl shadow-lg">
                    <img className="h-52 w-52" alt="QR code for payment" src="https://images.unsplash.com/photo-1665292591084-e8524e64f918" />
                </div>
                
                <p className="text-gray-300">Scan this code to pay me</p>

                <div className="w-full space-y-4">
                    <div 
                        className="p-4 bg-gray-800/50 rounded-lg flex justify-between items-center cursor-pointer"
                        onClick={() => handleCopy(myTag)}
                    >
                        <p className="font-mono text-lg text-gray-300">{myTag}</p>
                        <Copy className="h-5 w-5 text-purple-400"/>
                    </div>
                     <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button onClick={handleNotImplemented} className="w-full text-lg py-6 bg-gray-700 hover:bg-gray-600">
                            <Share2 className="mr-2 h-5 w-5" /> Share My Code
                        </Button>
                    </motion.div>
                </div>
            </motion.div>
        </>
    );
};

export default ReceivePage;
