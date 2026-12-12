import React, { useState, useContext, } from 'react';
import { View, Text } from 'react-native';
import { TransactionContext } from '../context/TransactionContext';

export default function TransactionScreen() {

 const {transactions, setTransactions} = useContext(TransactionContext);
    
}