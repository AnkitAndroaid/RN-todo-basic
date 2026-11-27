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
   <View></View>
  );
}
