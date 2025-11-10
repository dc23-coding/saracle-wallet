
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Shield, Lock, Palette, Bell, CreditCard, History, LogOut } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Switch } from "@/components/ui/switch";
import { useData } from '@/contexts/DataContext';


const SettingsPage = () => {
    const { toast } = useToast();
    const { settings, updateSettings } = useData();

    const handleNotImplemented = () => {
        toast({
          title: "Feature coming soon!",
          description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
          variant: "destructive",
        });
    };

    const securityItems = [
        { icon: Shield, text: 'Security', action: () => <Switch checked={settings.biometricLogin} onCheckedChange={(checked) => updateSettings({ biometricLogin: checked })} /> },
        { icon: Lock, text: 'Privacy', actionType: 'button' },
    ];
    
    const appItems = [
        { icon: CreditCard, text: 'Payment Methods', actionType: 'button' },
        { icon: History, text: 'Transaction History', actionType: 'button' },
        { icon: Bell, text: 'Notifications', actionType: 'button' },
        { icon: Palette, text: 'Dark Mode', action: () => <Switch checked={settings.darkMode} onCheckedChange={(checked) => updateSettings({ darkMode: checked })} /> },
    ];

    return (
        <>
            <Helmet>
                <title>Settings - PayApp</title>
                <meta name="description" content="Manage your app settings." />
            </Helmet>
            <motion.div
                className="space-y-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="text-3xl font-bold">Settings</h1>
                
                <SettingsSection title="Security" items={securityItems} onNotImplemented={handleNotImplemented} />
                <SettingsSection title="Application" items={appItems} onNotImplemented={handleNotImplemented} />
                
                <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                    <Button variant="destructive" className="w-full p-6 text-lg" onClick={handleNotImplemented}>
                        <LogOut className="mr-4 h-6 w-6" />
                        Log Out
                    </Button>
                </motion.div>

            </motion.div>
        </>
    );
};

const SettingsSection = ({ title, items, onNotImplemented }) => (
    <div className="space-y-2">
        <h2 className="text-xl font-semibold px-4 text-purple-300">{title}</h2>
        <div className="bg-gray-800/50 rounded-xl">
        {items.map((item, index) => (
             <motion.div
                key={item.text}
                className="flex items-center justify-between p-4"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
             >
                <div className="flex items-center gap-4">
                    <item.icon className="h-6 w-6 text-gray-400" />
                    <span className="text-lg">{item.text}</span>
                </div>
                {item.actionType === 'button' ? (
                     <Button variant="ghost" size="sm" onClick={onNotImplemented}>Manage</Button>
                ) : item.action}
            </motion.div>
        ))}
        </div>
    </div>
);

export default SettingsPage;
