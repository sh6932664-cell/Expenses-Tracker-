import React, { createContext, useState } from 'react';
export const TransactionContext = createContext();
import { View,Text,ScrollView,StyleSheet,Button,TextInput,Alert,FlatList,Pressable, } from 'react-native';

export function TransactionProvider({ children }) {
  //TransactionContext
  const [transactions, setTransactions] = useState([
    { id: '1', title: 'Salary', amount: 50000, type: 'income', Category:'Food'},
    { id: '2', title: 'Food', amount: 1500, type: 'expense', Category:'Entertainment'},
    { id: '3', title: 'Transport', amount: 500, type: 'expense', Category:'Bills' },
    { id: '4', title: 'Freelance', amount: 10000, type: 'income', Category:'Shopping'},
  ]);

  const [Id, setId] = useState(null);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [categ, setKateg] = useState('All');
  const [search, setSearch] = useState('');
  

  const del = (idItem) => {
    Alert.alert('Deleting items','Are you sure ?', [
      {text :'Cancel'},
      {text : 'Delete',
      onPress:() => setTransactions(prev => prev.filter(item => item.id !== idItem)),}
    ]);
    setTitle('');
    setAmount('');
    setType('income');
    setId(null);
  };

  const delAll = () => {
    if(transactions.length !== 0) {
      Alert.alert('Deleting All','Are you sure ?', [
      {text :'Cancel'},
      {text : 'Delete',
      onPress:() => setTransactions([]),}
    
    ]);
      setTitle('');
      setAmount('');
      setType('income');
      setId(null);
    }
    else {
      Alert.alert('Items not existed','Add items to delete')
    }
  };

  const edit = (item) => {
    let found = transactions.find(num => num.id === item);
    setId(found.id);
    setType(found.type);
    setTitle(found.title);
    setAmount(found.amount.toString());
  };

  const discard = () => {
      setTitle('');
      setAmount('');
      setType('income');
      setId(null);
  };

  const filtered = transactions.filter(item => {
  if(categ === 'All' || item.type === categ) {
     return item.title.toLowerCase().includes(search.toLowerCase());
  }
    return false;
});

  return (
    <TransactionContext.Provider value={{ transactions, setTransactions,categ, setKateg, search, setSearch, title, setTitle, amount, setAmount, Id, setId, del, edit, discard, filtered}}>
      {children}
    </TransactionContext.Provider>
  );
}