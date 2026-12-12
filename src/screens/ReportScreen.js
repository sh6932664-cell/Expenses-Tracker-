import React, { useState, useContext, } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { TransactionContext } from '../context/TransactionContext';
//import Svg, { Circle } from 'react-native-svg';
import Svg, { Circle, Text as SvgText } from 'react-native-svg';
import { Animated, Easing } from 'react-native';
import { useRef, useEffect } from 'react';

export default function TransactionScreen() {

 const {transactions,} = useContext(TransactionContext);

 const expenses = transactions
   .filter(item => item.type === 'expense')
   .reduce((total, item) =>  total + item.amount, 0);

 const income = transactions
   .filter(item => item.type === 'income')
   .reduce((total, item) =>  total + item.amount, 0);

 const balance = (income - expenses).toLocaleString();
 const radius = 60;
 const circumference = 2 * Math.PI * radius; const incomePercentage = income + expenses > 0
  ? (income / (income + expenses)) * 100 : 0;

  const expensesPercentage = income + expenses > 0
  ? (expenses / (income + expenses)) * 100
  : 0; const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const incomeProgress = useRef(new Animated.Value(0)).current;
const expenseProgress = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
  incomeProgress.setValue(0);
  expenseProgress.setValue(0);

  Animated.parallel([
    Animated.timing(incomeProgress, {
      toValue: incomePercentage / 100,
      duration: 2000,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false,
    }),
    Animated.timing(expenseProgress, {
      toValue: expensesPercentage / 100,
      duration: 2000,
      easing: Easing.out(Easing.ease),
      useNativeDriver: false,
    }),
  ]).start();
}, [incomePercentage, expensesPercentage]);
  
  return (
    <ScrollView
      style={{ flex: 1,backgroundColor: '#F3F4F6',padding: 20,}}>
      <Text style={styles.heading}>Statistic</Text>

       <View>
         <View style={styles.balanceCard}>
        <Text style={styles.label}>Available Balance</Text>
        <Text style={styles.balance}>
          Rs. {balance}
        </Text>
      </View>

         
      <View style={styles.incomeCard}>
        <Text style={styles.label}>Current Income</Text>
        <Text style={styles.balance}>
          Rs. {income.toLocaleString()}
        </Text>
      </View>

        <View style={styles.expenseCard}>
        <Text style={styles.label}>Total Expenses</Text>
        <Text style={styles.balance}>
          Rs. {expenses.toLocaleString()}
        </Text>
      </View>

      <View style={{flexDirection:'row', justifyContent: 'space-around',alignItems: 'center',marginTop: 25}}>
       <View style={{alignItems:'center'}}>
        <Svg width={150} height={150}>
          <Circle
           cx={75}
           cy={75}
           r={60}
           stroke="#DDDDDD"
           strokeWidth={12}
           fill="none"
           />
     <AnimatedCircle
        cx={75}
        cy={75}
        r={60}
        stroke="#074504"
        strokeWidth={12}
        fill="none"
        strokeDasharray={circumference}
        strokeDashoffset={incomeProgress.interpolate({inputRange: [0, 1],outputRange: [circumference, 0]})}
        rotation="-90"
        origin="75, 75"/>
          <SvgText
            x="75"
            y="82"
            fontSize="20"
            fontWeight="bold"
            textAnchor="middle"
            fill="#074504">{`${incomePercentage.toFixed(2)}%`}
          </SvgText>
        </Svg>
         <Text style={{color:'#074504'}}>Income</Text>
        </View>
        
    <View style={{alignItems:'center'}}>
       <Svg width={150} height={150}>
         <Circle
    cx={75}
    cy={75}
    r={60}
    stroke="#DDDDDD"
    strokeWidth={12}
    fill="none" />
      <AnimatedCircle
      cx={75}
      cy={75}
      r={60}
      stroke="#800000"
      strokeWidth={12}
      fill="none"
      strokeDasharray={circumference}
      strokeDashoffset={expenseProgress.interpolate({inputRange: [0, 1],outputRange: [circumference, 0]})}
      rotation="-90"
      origin="75, 75"/>
       <SvgText
            x="75"
            y="82"
            fontSize="20"
            fontWeight="bold"
            textAnchor="middle"
            fill="#800000">{`${expensesPercentage.toFixed(2)}%`}</SvgText>
       </Svg>
      <Text style={{color:'#800000'}}>Expense</Text>
        </View>
      </View>
       </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 35,
    marginBottom: 20,
    color: '#111827',
  },

  balanceCard: {
    backgroundColor: '#06066f',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },

  label: {
    color: '#9CA3AF',
    fontSize: 14,
  },

  balance: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 10,
  },

  incomeCard : {
    backgroundColor: '#023e02',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },

  expenseCard : {
    backgroundColor: '#630404',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },
});