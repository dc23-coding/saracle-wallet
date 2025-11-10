
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useData } from '@/contexts/DataContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { Check, Edit, Save, ShieldCheck } from 'lucide-react';

const ProfilePage = () => {
    const { user, updateUser } = useData();
    const { toast } = useToast();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState(user);

    const handleEditToggle = () => {
        if (isEditing) {
            updateUser(formData);
            toast({
                title: 'Profile Updated',
                description: 'Your information has been saved successfully.',
            });
        }
        setIsEditing(!isEditing);
    };

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };
    
    const handleVerify = () => {
         toast({
            title: "Feature coming soon!",
            description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
            variant: "destructive",
        });
    }

    return (
        <>
            <Helmet>
                <title>Profile - PayApp</title>
                <meta name="description" content="Manage your profile and settings." />
            </Helmet>
            <motion.div
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <div className="flex justify-between items-start">
                    <div>
                         <h1 className="text-3xl font-bold">Profile</h1>
                         <p className="text-gray-400">View and edit your personal information.</p>
                    </div>
                    <Button onClick={handleEditToggle} size="icon" variant="ghost">
                        {isEditing ? <Save className="h-6 w-6 text-purple-400" /> : <Edit className="h-6 w-6 text-gray-400" />}
                    </Button>
                </div>

                <div className="flex flex-col items-center space-y-3 p-6 bg-gray-800/50 rounded-2xl">
                    <div className="relative">
                        <img className="h-24 w-24 rounded-full border-4 border-purple-500" alt="User avatar large" src={user.avatar} />
                        {isEditing && (
                             <motion.div whileHover={{ scale: 1.1 }} className="absolute -bottom-1 -right-1 h-8 w-8 bg-purple-600 rounded-full flex items-center justify-center cursor-pointer">
                                <Edit className="h-4 w-4 text-white"/>
                            </motion.div>
                        )}
                    </div>
                    <h2 className="text-2xl font-bold">{user.name}</h2>
                    <p className="text-gray-400 font-mono">{user.username}</p>
                </div>
                
                <div className="space-y-4 p-6 bg-gray-800/50 rounded-2xl">
                    <ProfileField label="Phone" id="phone" value={formData.phone} isEditing={isEditing} onChange={handleChange} />
                    <ProfileField label="Email" id="email" value={formData.email} isEditing={isEditing} onChange={handleChange} />
                    <ProfileField label="Preferred Currency" id="preferredCurrency" value={formData.preferredCurrency} isEditing={isEditing} onChange={handleChange} />
                </div>

                <motion.div whileHover={{ scale: 1.02 }}>
                    <Button onClick={handleVerify} className="w-full text-lg py-6 bg-gradient-to-r from-green-500 to-teal-500 hover:opacity-90 transition-opacity">
                        <ShieldCheck className="mr-3 h-6 w-6" /> Verify Identity
                    </Button>
                </motion.div>
            </motion.div>
        </>
    );
};

const ProfileField = ({ label, id, value, isEditing, onChange }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
        {isEditing ? (
            <Input id={id} value={value} onChange={onChange} className="bg-gray-700" />
        ) : (
            <p className="text-lg p-3">{value}</p>
        )}
    </div>
);


export default ProfilePage;
