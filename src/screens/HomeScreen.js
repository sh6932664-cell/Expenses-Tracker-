import React, { useState, useContext, } from 'react';
import TransactionCard from '../components/transactionCard';
import { TransactionContext } from '../context/TransactionContext';
import { useRouter } from 'expo-router';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Button,
  TextInput,
  Alert,
  FlatList,
  Pressable,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function HomeScreen() {

  const router = useRouter();
  const {transactions, setTransactions} = useContext(TransactionContext);

  // plus for title, more for amount...
  const [search, setSearch] = useState('');
  const [Id, setId] = useState(null);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [categ, setCateg] = useState('All');

  //modal and budget
  const [model, setModel] = useState(false);
  const [budget, setBudget] = useState('3000');
  const [budgetAmount, setBudgetAmount] = useState(30000);
  
  const add = () => {
   if(title.trim() === '' || amount.trim() === '') return;
   if(Id === null) {
    setTransactions(prev => [...prev, {id : `${Date.now()}-${Math.random()}`,
                             title:title, amount:Number(amount), type:type},]);
    setTitle('');
    setAmount('');
   }
  else {
    
    setTransactions(prev => prev.map(trans => trans.id === Id ? ({...trans,
                   id:Id, title:title, amount: Number(amount), type:type}) : trans )
);
    setTitle('');
    setAmount('');
    setId(null);
      }
  };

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

  const save = () => {
    if(budget.trim() === '') return;
    setBudgetAmount(Number(budget));
    setBudget('')
  };

  /*const filtered = transactions.filter(item => {
  if(categ === 'All' || item.type === categ) {
     return item.title.toLowerCase().includes(search.toLowerCase());
  }
    return false;
});*/

  
  const income = transactions
    .filter(item => item.type === 'income')
    .reduce((total, item) => total + item.amount, 0);

  const expenses = transactions
    .filter(item => item.type === 'expense')
    .reduce((total, item) => total + item.amount, 0);

  const balance = income - expenses ;
  
  const progress = budgetAmount > 0 ? Math.min((expenses / balance) * 100, 100): 0;

  const remaining = Math.max(budgetAmount - expenses, 0);
  const overspent = Math.max(expenses - budgetAmount, 0);

  const remainingPercentage = budgetAmount > 0
  ? (remaining / budgetAmount) * 100 : 0;
  
  return (
    <KeyboardAvoidingView
      style={{flex:1, justifyContent:'flex-end'}}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0} // Adjust if you have a top navigation header
    >
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Expense Tracker</Text>

      <View style={styles.balanceCard}>
        <Text style={styles.label}>Total Balance</Text>
        <Text style={styles.balance}>
          Rs. {balance.toLocaleString()}
        </Text>
      </View>

      <View style={styles.row}>

        <View style={styles.summaryCard}>
          <Text style={styles.label}>Income</Text>
          <Text style={styles.income}>
            + Rs. {income.toLocaleString()}
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.label}>Expenses</Text>
          <Text style={styles.expense}>
            - Rs. {expenses.toLocaleString()}
          </Text>
        </View>
      </View>

      <View style={{backgroundColor:'#3e3e3eeb',flex:'flex-end', flexDirection:'column', gap:15, borderRadius:10, padding:20}}>
       <View style={{flexDirection:'row', justifyContent:'space-between', gap:15,}}>
        <Text style={{color:'#fff'}}>Monthly Overview</Text>
        <Text style={{color:'#fff'}}>This month</Text>
      </View>
        <View style={{backgroundColor:'#ddd',flexDirection:'row', justifyContent:'space-between', gap:15, padding:3, borderRadius:5,}}>
         <Text style={{color:'#3f3f3fe4', marginLeft:10,}}>Monthly Budget</Text>
          <Text style={{color:'#3f3f3f', marginRight:10}}>Rs. {budgetAmount.toLocaleString()}</Text>
        </View>
        <View style={{flexDirection:'row', justifyContent:'space-between', gap:15}}>
         <Text style={{color:'#fff'}}></Text>
           <Pressable
             onPress={() => setModel(true)}>
               <Text style={{color:'#3f3f3f',backgroundColor:'#ddd', padding:6, borderRadius:4}}>Set Budget</Text>
           </Pressable>
        </View>

        <View style={{gap:10}}>
          <View style={{flexDirection:'row', justifyContent:'space-between'}}>
          <Text style={{color:'#fff'}}>Remaining</Text>
          <Text style={{color:'#fff', marginRight:15}}> Rs. {(remaining - expenses).toLocaleString()}</Text>
          </View>
          <View style={{
          height: 10,
          backgroundColor: '#ddd',
          borderRadius: 10,}}>
        
     <View style={{
        height: 10,
        width: `${overspent > 0 ? 100 : remainingPercentage }%`,
        backgroundColor:`${overspent  > 0 ? '#a91C1C' : 'green'}`,
        borderRadius: 10,
        overflow:'hidden'}} />
     </View> 
      

        <View style={{flexDirection:'row', justifyContent:'space-between'}}>
          <Text style={{color:'#fff'}}>Expense</Text>
          <Text style={{color:'#fff', marginRight:15}}>Rs. {expenses.toLocaleString()}</Text>
         </View>
        <View style={{
          height: 10,
          backgroundColor: '#ddd',
          borderRadius: 10,}}>
        
     <View style={{
        height: 10,
        width: `${progress}%`,
        backgroundColor: '#D11c1c',
        borderRadius: 10,}} />
     </View> 
    </View>
      </View>
      
      {/* Modal */}
    <Modal transparent animationType="slide" visible={model}>
   <View style={{
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      padding:10,
      margin:30,}}>

    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}>

      <View style={{
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,}}>

        {/* Keep your existing Budget Amount TextInput here */}

        <View>
         <View style={{backgroundColor:'#ddd', gap:10, padding:10, margin:5, borderRadius:10}}>
         <Text style={{fontWeight:'bold', margin:5,color:'black'}}>Budget Amount (Rs.)</Text>
          <TextInput
            style={{backgroundColor:'#ffffff', justifyContent:'center', padding:10, margin:10, marginTop:0, borderRadius:5}}
            value={budget}
            placeholder="Enter your budget"
            placeholderTextColor='#rgba(0,0,0,0.5)'
            onChangeText={setBudget}/>
         </View>
          
       <View style={{ flexDirection:'row' , justifyContent:'space-between', margin:10}}>
         <Pressable
           onPress={() => setModel(false)}
           style={{backgroundColor:'#c00707', borderRadius:5,padding:10, justifyContent:'center', alignItems:'center', width:'40%'}}>
              <Text style={{color:'#fff', fontWeight:'bold'}}>Cancel</Text>
          </Pressable>
           
         <Pressable
           onPress={save}
           style={{backgroundColor:'green', borderRadius:5,padding:10, justifyContent:'center', alignItems:'center', width:'40%'}}>
              <Text style={{color:'#fff', fontWeight:'bold'}}>Save</Text>
          </Pressable>
         </View>
        </View>
        
        {/* Keep your Cancel and Save buttons here */}

      </View>
    </KeyboardAvoidingView>
  </View>
</Modal>
      {/* Transactions List */}
      <View style={{flex:1, marginTop:10}}>
        <Pressable hitSlop={10} onPress={() => router.push('/transactions')}>
           <Text style={{padding:5, textAlign:'right'}}>See All</Text>
        </Pressable>
      <FlatList
        data={transactions.slice(-5).reverse()}
        keyExtractor={(item) => item.id}
        renderItem={({item}) => (
          <TransactionCard
               item={item}
                  del={del}
                   edit={() => openEdit(item.id)} 
                    showAction={false}/> )}
                    /> 
      </View>
    
    </ScrollView>
    </KeyboardAvoidingView>
    
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 20,
  },

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 35,
    marginBottom: 20,
    color: '#111827',
  },

  balanceCard: {
    backgroundColor: '#1E293B',
    padding: 25,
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

  row: {
    flexDirection: 'row',
    gap: 12,
  },

  summaryCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 16,
    marginBottom:20,
    
  },

  input: {
    flex: 1,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom:5,
    marginTop:10,
    
  },

  income: {
    color: '#16A34A',
    fontWeight: 'bold',
    fontSize: 18,
    marginTop: 8,
  },

  expense: {
    color: '#DC2626',
    fontWeight: 'bold',
    fontSize: 18,
    marginTop: 8,
  },
  
  rent: {
    color: '#DC2626',
    fontWeight: 'bold',
    fontSize: 18,
    marginTop: 8,
  },
  

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 12,
  },

  transaction: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 14,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2, },
    shadowOpacity: 0.12,
    shadowRadius: 4,
  },

  transactionTitle: {
  width:'90%',
  flex: 1,
  flexShrink: 1,
  marginLeft:10,
  marginRight: 10,
  marginTop:10,
  fontSize:16,
  fontWeight:'bold',
  color:'#000',
  },

  circle: {
    margin:8,
    borderRadius: 50,
    borderWidth: 2,
    width: 22,
    height: 22,
    flex:'row',
    justifyContent:'center',
    alignItems:'center',
  },
  
  pressedcircle: {
    backgroundColor:'green',
    borderRadius: 50,
    borderWidth: 2,
    width: 15,
    height: 15,
  },

  pressedcircle2: {
    backgroundColor:'#ff0808',
    borderRadius: 50,
    borderWidth: 2,
    width: 15,
    height: 15,
  },

  button: {
    flex: 1,
    backgroundColor: '#03a9f4',
    padding: 12,
    borderRadius: 5,
    marginBottom:5,
    marginTop:10,
  },

  button2: {
    backgroundColor: '#03a9f4',
    width:'45%',
    padding: 12,
    borderRadius: 5,
    marginBottom:5,
    marginTop:10,
  },

});
