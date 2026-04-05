import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

type TodoItem = {
  id: string;
  title: string;
  completed: boolean;
};

export default function TodoApp() {
  const [inputValue, setInputValue] = useState('');
  const [list, setList] = useState<TodoItem[]>([]);

  const handleAdd = () => {
    if (!inputValue.trim()) return;

    const newItem: TodoItem = {
      id: Math.random().toString(),
      title: inputValue,
      completed: false,
    };

    setList(prev => [newItem, ...prev]); // add on top
    setInputValue('');
  };

  const toggleComplete = (id: string) => {
    setList(prev =>
      prev.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setList(prev => prev.filter(item => item.id !== id));
  };

  const renderTodo = ({ item }: { item: TodoItem }) => (
    <View style={styles.card}>
      <Pressable onPress={() => toggleComplete(item.id)}>
        <Text style={[styles.text, item.completed && styles.done]}>
          {item.title}
        </Text>
      </Pressable>

      <Pressable style={styles.removeBtn} onPress={() => removeItem(item.id)}>
        <Text style={styles.removeTxt}>X</Text>
      </Pressable>
    </View>
  );

  return (
    <View style={styles.wrapper}>
      <Text style={styles.heading}>Task Manager</Text>

      <View style={styles.inputRow}>
        <TextInput
          placeholder="Add something..."
          value={inputValue}
          onChangeText={setInputValue}
          style={styles.field}
        />
        <Pressable style={styles.addBtn} onPress={handleAdd}>
          <Text style={styles.addTxt}>ADD</Text>
        </Pressable>
      </View>

      <FlatList
        data={list}
        keyExtractor={item => item.id}
        renderItem={renderTodo}
        ListEmptyComponent={
          <Text style={styles.empty}>No tasks yet</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    padding: 18,
    marginTop: 50,
    backgroundColor: '#eef2f5',
  },
  heading: {
    fontSize: 26,
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 15,
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  field: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#fff',
  },
  addBtn: {
    marginLeft: 10,
    backgroundColor: '#28a745',
    paddingHorizontal: 15,
    justifyContent: 'center',
    borderRadius: 8,
  },
  addTxt: {
    color: '#fff',
    fontWeight: 'bold',
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 14,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
  },
  done: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
  removeBtn: {
    backgroundColor: '#dc3545',
    paddingHorizontal: 10,
    borderRadius: 6,
    justifyContent: 'center',
  },
  removeTxt: {
    color: '#fff',
    fontWeight: 'bold',
  },
  empty: {
    textAlign: 'center',
    marginTop: 20,
    color: '#777',
  },
});