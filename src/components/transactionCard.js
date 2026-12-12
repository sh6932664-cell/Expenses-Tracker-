import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function TransactionCard({ item, del, edit , showAction=true }) {
  return (
    <View style={styles.transaction}>

      <View style={{ flex: 1, minWidth: 0, marginTop: 5 }}>
        <Text
          style={styles.transactionTitle}
          numberOfLines={1}
          ellipsizeMode="tail">
          {item.title.length > 13
            ? item.title.slice(0, 13) + '...'
            : item.title}
        </Text>

        <Text style={{
          marginBottom: 20,
          color: item.type === 'income' ? '#166534' : '#991B1B',
          marginLeft: 10,
          opacity: 0.6,
        }}>
          {item.type}
        </Text>
      </View>

      <View style={{
        flex: 1,
        alignItems: 'flex-end',
        marginRight: 10,
        marginTop: 10,}}>
        
        <Text style={{
          color: item.type === 'income' ? 'green' : 'red',
          fontWeight: 'bold',
          flexShrink: 0,
          textAlign: 'right',
          marginLeft: 10,}}>
          {item.type === 'income' ? '+' : '-'}
          Rs. {item.amount.toLocaleString()}
        </Text>

        <View style={{
          flexDirection: 'row',
          gap: 15,
          marginTop: 20,
          marginBottom: 5,}}>
          
          {showAction && (
             <>
          <Pressable
            hitSlop={{ top: 15, bottom: 15, left: 10, right: 10 }}
            onPress={() => del(item.id)}>
            <Text style={{
              backgroundColor: '#000',
              fontWeight: 'bold',
              fontSize: 12,
              padding: 5,
              borderRadius: 5,}}>❌</Text>
          </Pressable>

          <Pressable
            hitSlop={{ top: 15, bottom: 5, right: 10 }}
            onPress={() => edit(item.id)}>
            <Text style={{
              backgroundColor: '#000',
              padding: 5,
              borderRadius: 5,
              fontWeight: 'bold',
              fontSize: 12,
            }}>📝</Text>
          </Pressable>
      </>  )}
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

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
  
});