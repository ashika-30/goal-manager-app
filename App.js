import { useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

export default function App() {

  const [goal, setGoal] = useState("");
  const [goals, setGoals] = useState([]);
  const [editId, setEditId] = useState(null);

  const addGoal = () => {
    if(goal.trim() === "") return;

    if(editId !== null){
      const updatedGoals = goals.map(item =>
        item.id === editId ? {...item, text: goal} : item
      );
      setGoals(updatedGoals);
      setEditId(null);
    }
    else{
      const newGoal = {
        id: Date.now().toString(),
        text: goal,
        done: false
      };
      setGoals([...goals, newGoal]);
    }

    setGoal("");
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter(item => item.id !== id));
  };

  const markDone = (id) => {
    const updatedGoals = goals.map(item =>
      item.id === id ? {...item, done: !item.done} : item
    );
    setGoals(updatedGoals);
  };

  const editGoal = (item) => {
    setGoal(item.text);
    setEditId(item.id);
  };

  const renderItem = ({item}) => (
    <View style={styles.goalItem}>
      
      <Text style={[styles.goalText, item.done && styles.done]}>
        {item.text}
      </Text>

      <View style={styles.buttons}>

        <TouchableOpacity onPress={() => markDone(item.id)}>
          <Text style={styles.btn}>Done</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => editGoal(item)}>
          <Text style={styles.btn}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => deleteGoal(item.id)}>
          <Text style={styles.btn}>Delete</Text>
        </TouchableOpacity>

      </View>

    </View>
  );

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Goal Manager</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Goal"
        value={goal}
        onChangeText={setGoal}
      />

      <TouchableOpacity style={styles.addBtn} onPress={addGoal}>
        <Text style={styles.addBtnText}>
          {editId ? "Update Goal" : "Add Goal"}
        </Text>
      </TouchableOpacity>

      <FlatList
        data={goals}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:20,
    marginTop:50
  },

  title:{
    fontSize:28,
    fontWeight:"bold",
    marginBottom:20
  },

  input:{
    borderWidth:1,
    borderColor:"#ccc",
    padding:10,
    marginBottom:10,
    borderRadius:6
  },

  addBtn:{
    backgroundColor:"#007bff",
    padding:12,
    alignItems:"center",
    borderRadius:6,
    marginBottom:20
  },

  addBtnText:{
    color:"#fff",
    fontSize:16
  },

  goalItem:{
    padding:15,
    borderWidth:1,
    borderColor:"#ddd",
    borderRadius:6,
    marginBottom:10
  },

  goalText:{
    fontSize:16
  },

  done:{
    textDecorationLine:"line-through",
    color:"gray"
  },

  buttons:{
    flexDirection:"row",
    marginTop:10,
    justifyContent:"space-between"
  },

  btn:{
    color:"blue",
    fontWeight:"bold"
  }

});