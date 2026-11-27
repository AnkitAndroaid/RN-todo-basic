import { useState, useEffect } from "react";
import { View, Text, TextInput, Button, ScrollView} from "react-native";






interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function App() {
  const [todoText, setTodoText] = useState<string>("");
  const [todos, setTodos] = useState<Array<Todo>>([]);

  const addTodo = (): void => {
    if (todoText.trim() !== "") {
      const newTodo: Todo = {
        id: Date.now(),
        text: todoText,
        completed: false,
      };
      setTodos([...todos, newTodo]);
      setTodoText("");
    }
  };

  const toggleTodo = (id: number): void => {
    setTodos(
      todos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, completed: !todo.completed };
        }
        return todo;
      })
    );
  };

  return (
    <View>
      <Text>My To-do List</Text>
      <TextInput
        value={todoText}
        onChangeText={(text) => setTodoText(text)}
        placeholder="Enter new to-do"
      />
      <Button title="Add to-do" onPress={addTodo} />
      <Text> Tasks:</Text>
      <ScrollView style={{ maxHeight: 400 }}>
        {todos.length === 0 ? (
          <Text>No to-dos yet. Add one above!</Text>
        ) : (
          todos.map((todo) => (
            <View key={todo.id}>
              <Text onPress={() => toggleTodo(todo.id)}>
                {todo.completed ? 'x' : 'o'} {todo.text}
              </Text>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}
