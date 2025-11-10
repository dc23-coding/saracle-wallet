
import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

const initialTransactions = [
  { id: 1, type: 'sent', amount: '50.00', to: 'Netflix', date: '2025-11-08T10:00:00Z', icon: 'monitor-play' },
  { id: 2, type: 'received', amount: '250.00', from: 'Jane Doe', date: '2025-11-07T14:30:00Z', icon: 'arrow-down-left' },
  { id: 3, type: 'sent', amount: '12.50', to: 'Starbucks', date: '2025-11-07T09:15:00Z', icon: 'coffee' },
  { id: 4, type: 'sent', amount: '120.45', to: 'Amazon', date: '2025-11-06T18:45:00Z', icon: 'shopping-cart' },
  { id: 5, type: 'top-up', amount: '500.00', from: 'Bank Transfer', date: '2025-11-05T12:00:00Z', icon: 'landmark' },
];

export const DataProvider = ({ children }) => {
  // Using localStorage to persist state
  const getInitialState = (key, defaultValue) => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.log(error);
      return defaultValue;
    }
  };

  const [balance, setBalance] = useState(() => getInitialState('balance', 1234.56));
  const [transactions, setTransactions] = useState(() => getInitialState('transactions', initialTransactions));
  const [user, setUser] = useState(() => getInitialState('user', {
    name: 'Alex',
    username: '@alex',
    phone: '123-456-7890',
    email: 'alex@example.com',
    preferredCurrency: 'USD',
    avatar: 'https://images.unsplash.com/photo-1683071765673-ff92ff1645dc'
  }));
  const [wallets, setWallets] = useState(() => getInitialState('wallets', [
    { id: 'meta1', name: 'MetaMask', chain: 'Ethereum', address: '0x1234...5678', balance: '1.23 ETH' },
    { id: 'phantom1', name: 'Phantom', chain: 'Solana', address: 'So11...2233', balance: '10.5 SOL' }
  ]));
  const [paymentMethods] = useState([
     { id: 'google', name: 'Google Pay', icon: 'google' },
     { id: 'apple', name: 'Apple Pay', icon: 'apple' }
  ]);
  const [settings, setSettings] = useState(() => getInitialState('settings', {
    biometricLogin: true,
    darkMode: true
  }));

  // Persist state to localStorage on change
  useEffect(() => {
    localStorage.setItem('balance', JSON.stringify(balance));
  }, [balance]);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);
  
  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('wallets', JSON.stringify(wallets));
  }, [wallets]);
  
  useEffect(() => {
    localStorage.setItem('settings', JSON.stringify(settings));
  }, [settings]);

  const addTransaction = (transaction) => {
    const newTransaction = { ...transaction, id: transactions.length + 1, date: new Date().toISOString()};
    setTransactions(prev => [newTransaction, ...prev]);
    if (transaction.type === 'sent') {
        setBalance(prev => prev - parseFloat(transaction.amount));
    } else if (transaction.type === 'received' || transaction.type === 'top-up') {
        setBalance(prev => prev + parseFloat(transaction.amount));
    }
  };

  const updateUser = (newUserData) => {
    setUser(prev => ({...prev, ...newUserData}));
  };
  
  const updateSettings = (newSettings) => {
    setSettings(prev => ({...prev, ...newSettings}));
  }

  const value = {
    balance,
    transactions,
    addTransaction,
    user,
    updateUser,
    wallets,
    setWallets,
    paymentMethods,
    settings,
    updateSettings
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
