import React, { useState, useContext, } from 'react';
import { View, Text, FlatList, Button, Modal, KeyboardAvoidingView, Platform, Pressable, TextInput, Alert, StyleSheet,} from 'react-native';
import TransactionCard from '../components/transactionCard';
import { TransactionContext } from '../context/TransactionContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';


export default function TransactionScreen() {
  // TransactionScreen
const categories = [
  {id: '1', name: 'Food', icon: '🍔'},
  {id: '2', name: 'Transport', icon: '🚗'},
  {id: '3', name: 'Shopping', icon: '🛍️'},
  {id: '4', name: 'Bills', icon: '💡'},
  {id: '5', name: 'Entertainment', icon: '🎮'},
  {id: '6', name: 'Other', icon: '📦'},
];

  const [focus, setFocus] = useState(false);
  
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('');
  const [Id, setId] = useState(null);
  
  const {transactions, setTransactions, search, setSearch, categ, setKateg, del, edit,  item, showAction, } = useContext(TransactionContext);
  const [model, setModel] = useState(false);
  const [s_categ, setCateg] = useState(null);
  const [categMod, setCategMod] = useState(false);
  const [dated, setDated] = useState(false);

  // setCateg for category and setKateg for searching state
  const Add = () => {
     if(title.trim() === '' || amount.trim() === '') return;
     if(Id === null) {
     setTransactions(prev => [...prev, {id:`${Date.now()}-${Math.random()}`, title:title, amount:Number(amount), type:type, Category:s_categ}]);
     setTitle('');
     setAmount('');
     }
    else {
      setTransactions(prev => prev.map(trans => trans.id === Id ? ({...trans,
                   id:Id, title:title, amount: Number(amount), type:type, Category:s_categ}) : trans ));
      setTitle('');
      setAmount('');
      setId(null)
      setModel(false)
    }
  };

  const openEdit = (id) => {
    edit(id);
    setModel(true);
    let found = transactions.find(num => num.id === id);
    setId(found.id);
    setType(found.type);
    setTitle(found.title);
    setCateg(found.Category);
    setAmount(found.amount.toString());
  };

  const filtered = transactions.filter(item => {
 // if(categ === 'All' || item.type === categ) {
     return item.title.toLowerCase().includes(search.toLowerCase());
 // }
  //  return false;
 });
  
  return (
    <KeyboardAvoidingView
      style={{flex:1, justifyContent:'flex-end'}}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0} // Adjust if you have a top navigation header
    >
    <View style={{backgroundColor:'#fff', flex:1,}}>
      <Modal visible={model} transparent animationType="slide">
    <View
      style={{
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      padding: 20, marginTop:-30}}>
        
    <View
      style={{
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 15,}}>
     <View style={{flexDirection:'row', justifyContent:'space-between'}}>   
       
      <Text style={styles.heading}>Add Transaction</Text>
       {/* Close button in Modal */}
   <Pressable
    hitSlop={{top:10, left:10, right:10, bottom:10}}
    onPress={() => {setModel(false); setTitle(''); setAmount(''); setCateg(null);}}
    style={{
    backgroundColor: '#b7d2d5',
    height:25,
    borderRadius: 3,
    padding:3,
    alignItems: 'center',}}>
  <Text style={{ color: 'black', fontSize: 15, fontWeight:'bold'}}>❌</Text>
   </Pressable>
    </View>

      
    <View style={{
      height: 1,
      backgroundColor: '#ccc',
      width: '100%',
      marginVertical: 15,}}></View>
        

      <View style={{
          flexDirection: 'row',
          alignItems:'center',
          borderWidth: 1,
          borderColor:'#ccc',
          borderRadius: 10,
          paddingHorizontal: 10, marginVertical:5,}}>
        <Text style={{fontSize:23, fontFamily: 'Times New Roman', fontWeight:'bold',}}>T</Text>
        <TextInput
          maxLength={20}
          style={{flex:1, marginLeft:6}}
          value={title}
          placeholder="Enter title (e.g. Salary, Groceries)"
          onChangeText={setTitle} />
      </View>
        

        <View style={{
          flexDirection: 'row',
          alignItems:'center',
          borderWidth: 1,
          borderColor:'#ccc',
          borderRadius: 10,
          paddingHorizontal: 10, marginVertical:5}}>
        <Text style={{fontSize:23, fontFamily: 'Times New Roman', fontWeight:'bold',}}>#</Text>
        <TextInput
          style={{flex:1, marginLeft:6}}
          value={amount}
          placeholder="Enter amount"
          onChangeText={setAmount} />
        </View>

      
      <View style={{flexDirection:'row', justifyContent:'space-between'}}>
      <Pressable
        onPress={() => setType('income')}
    style={{
    backgroundColor: type === 'income' ? 'green' : 'transparent',
    padding: 10,
    width:'40%',
    borderColor:'green',
    borderWidth:1,
    alignItems:'center',
    borderRadius: 5,
    marginTop: 10,}}>
  <Text style={{color: type === 'income' ? 'white' : 'green', fontSize: 15, fontWeight:'bold'}}>Income</Text>
   </Pressable>

        
  <Pressable
    onPress={() => setType('expense')}
    style={{
    backgroundColor: type==='expense' ? 'red' : 'transparent',
    padding: 10,
    width:'40%',
    borderColor:'red',
    borderWidth:1,
    alignItems:'center',
    borderRadius: 5,
    marginTop: 10,}}>
  <Text style={{color:type === 'expense' ? 'white' : 'red', fontSize: 15, fontWeight:'bold'}}>Expense</Text>
   </Pressable>
      </View>

      
    <View style={{
          flexDirection: 'row',
          alignItems:'center',
          borderWidth: 1,
          marginTop:15,
          borderColor:'#ccc',
          borderRadius: 10,
          paddingHorizontal: 10, marginVertical:5}}>
     {s_categ ? (<Text style={{flex:1, padding:10}}>{s_categ.icon} {s_categ.name}</Text>) : (
  <>
      <MaterialCommunityIcons name="shape-outline" size={24} color="#666"/>
      <TextInput
          editable={false}
          style={{flex:1, marginLeft:6, fontWeight:'bold'}}
          value={true}
          placeholder="Select Category"
          placeholderTextColor="#444"/>
  </>      )}
       <Pressable hitSlop={{left:250,}} onPress={() => setCategMod(!categMod)}>
       <MaterialCommunityIcons
         name={categMod ? "chevron-up" : "chevron-down"}
         size={24} color="#666"/>
         </Pressable>
         </View>
      
      <View style={{
          flexDirection: 'row',
          alignItems:'center',
          borderWidth: 1,
          marginTop:15,
          borderColor:'#ccc',
          borderRadius: 10,
          paddingHorizontal: 10, marginVertical:5}}>
        <MaterialCommunityIcons name="calendar-month-outline" size={24} color="#666"/>     
        <TextInput
          editable={false}
          style={{flex:1, marginLeft:6, fontWeight:'bold'}}
          value={true}
          placeholder="Select Date"
          placeholderTextColor="#444"/>
        <Pressable hitSlop={{left:250,}}onPress={() => setDated(!dated)}>
        <MaterialCommunityIcons
         name={dated ? "chevron-up" : "chevron-down"}
         size={24} color="#666"/>
         </Pressable>
      </View>

  <Pressable
    onPress={Add}
    style={({pressed}) => ({
    backgroundColor: pressed ? '#f7f7f7': 'green',
    padding: 10,
    alignItems:'center',
    borderRadius: 5,
    marginTop: 20,})}>
    {({pressed}) => (
    <Text style={{ color: pressed ? '#000000' : '#ffffff', 
    fontSize: 15, fontWeight:'bold'}}>{Id === null ? 'Save Transaction' : 'Update' }</Text>
    )}
      </Pressable>
    </View>
      </View>
  </Modal>

  <Modal visible={categMod}>
    <View
      style={{
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'center',
      padding: 20, marginTop:-30}}>
        
    <View
      style={{
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 15,}}>
     <View style={{flexDirection:'row', justifyContent:'space-between'}}>   
     <FlatList
      data={categories}
      ListEmptyComponent={<Text>No categories available</Text>}
      keyExtractor={item => item.id}
      renderItem={({item}) => (
      
        <Pressable
    onPress={() => {setCateg(item); setCategMod(false);}}
    style={{
    backgroundColor:'transparent',
    padding: 10,
    borderWidth:1,
    borderColor:'red',
    alignItems:'center',
    borderRadius: 5,
    marginTop: 10,}} >
        
        <Text>{item.icon} {item.name} {item.s_categ}</Text>
        </Pressable> 
      
      )}  />
        
    </View>
    <Pressable
      onPress={() => setCategMod(false)}
      style={{
    backgroundColor:'#03a9f4',
    padding: 10,
    alignItems:'center',
    borderRadius: 5,
    marginTop: 10,}}>
    <Text>Close</Text>
    </Pressable>
      </View>
       </View>
   </Modal>
    
  <View style={{flex:-3, padding:10, marginTop:40, marginBottom:5, gap:5, zIndex:10,}}>
     <Text style={styles.heading}>Transactions</Text>
     <Text style={{paddingLeft:20, marginTop:-8}}>Manage all your income and expenses</Text>
 </View>
      <View style={{ marginLeft:20, marginRight:30,}}>
      <TextInput 
       onFocus={() => setFocus(true)}
       onBlur={() => setFocus(false)}
       style={{borderColor: focus ? '#000000' : '#ddd', borderWidth:1, borderRadius:10, paddingLeft:20}}
       returnkeyType="search"
       value={search}
       placeholder="🔍 Search"
       placeholderTextColor="#444"
       onChangeText={setSearch}
       
       />
      </View>
      <View style={{flex:1, marginTop:10}}>
        <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({item}) => (
          <TransactionCard
            item={item}
            del={del}
            edit={() => openEdit(item.id)}
            showAction={true}/> )}/>
      </View>
     <View>
     <Pressable
    onPress={() => {setModel(true); setId(null); setType('');}}
    style={{
    backgroundColor: '#05478c',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    margin: 20, marginTop:40}}>
  <Text style={{color: 'white', fontWeight:'bold' }}>Add Transaction</Text>
   </Pressable>
     </View>
              </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
 
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginLeft:5,
    color: '#111827',
  },


  input: {
    backgroundColor: 'white',
    color: '#222',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    padding: 12,
    marginVertical:10,
  },
});