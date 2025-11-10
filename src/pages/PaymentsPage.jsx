
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Send, Download } from 'lucide-react';
import SendPaymentFlow from '@/components/payments/SendPaymentFlow';
import RequestPaymentFlow from '@/components/payments/RequestPaymentFlow';

const PaymentsPage = () => {
    return (
        <>
            <Helmet>
                <title>Payments - PayApp</title>
                <meta name="description" content="Send, request, or receive money." />
            </Helmet>
            <motion.div
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
                    Payments
                </h1>
                
                <Tabs defaultValue="send" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 bg-gray-800 h-14 p-2">
                        <TabsTrigger value="send" className="text-md flex gap-2">
                            <Send className="h-5 w-5" /> Send
                        </TabsTrigger>
                        <TabsTrigger value="request" className="text-md flex gap-2">
                            <Download className="h-5 w-5" /> Request
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="send" className="mt-6">
                        <SendPaymentFlow />
                    </TabsContent>
                    <TabsContent value="request" className="mt-6">
                        <RequestPaymentFlow />
                    </TabsContent>
                </Tabs>
            </motion.div>
        </>
    );
};

export default PaymentsPage;
