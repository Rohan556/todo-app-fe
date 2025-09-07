import { Text, TouchableOpacity, View } from "react-native";
import ButtonComponent from "../common/Button";

const TodoCard = ({
  title,
  completed,
  handleOpenModal,
  handleMarkCompleteOrIncomplete,
  handleDeleteTask,
}: {
  title: string;
  completed: boolean;
  handleOpenModal: () => void;
  handleMarkCompleteOrIncomplete: () => void;
  handleDeleteTask?: () => void;
}) => {
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: completed ? "#d4edda" : "white" },
      ]}
    >
      <View>
        <Text style={styles.title}>{title}</Text>
        <Text>{completed ? "Completed" : "Pending"}</Text>
        <TouchableOpacity onPress={handleMarkCompleteOrIncomplete}>
          <Text style={{ color: "#007AFF", marginTop: 5, fontWeight: "700" }}>
            {completed ? "Mark as Incomplete" : "Mark as Complete"}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={{ display: "flex", gap: 5 }}>
        <ButtonComponent
          title="Edit"
          customStyles={styles.buttons}
          handleButtonClick={handleOpenModal}
        />
        <ButtonComponent
          title="Delete"
          customStyles={styles.buttons}
          type="Secondary"
          handleButtonClick={handleDeleteTask}
        />
      </View>
    </View>
  );
};

const styles = {
  card: {
    backgroundColor: "white",
    padding: 15,
    marginVertical: 6,
    marginHorizontal: 8,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
    maxWidth: 250,
  },
  buttons: {
    height: 30,
    fontSize: 10,
  },
};

export default TodoCard;
