import { useState } from "react";
import {
  View,
  Modal,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
} from "react-native";

const { height } = Dimensions.get("window");
const ITEM_HEIGHT = 50; // for snapping

const generateHours = () => Array.from({ length: 24 }, (_, i) => (i + 1).toString().padStart(2, "0"));
const generateMinutes = () => Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, "0"));

export default function CustomTimePicker({ onTimeSelected }) {
  const [visible, setVisible] = useState(false);
  const [hour, setHour] = useState("12");
  const [minute, setMinute] = useState("00");

  const handleConfirm = () => {
    const time = `${hour}:${minute}`;
    setVisible(false);
    onTimeSelected?.(time);
  };

  const renderItem = ({ item }, onSelect, selected) => (
    <TouchableOpacity onPress={() => onSelect(item)} style={styles.item}>
      <Text style={[styles.itemText, item === selected && styles.selectedText]}>{item}</Text>
    </TouchableOpacity>
  );

  return (
    <View>
      {/* Open button */}
      <TouchableOpacity onPress={() => setVisible(true)} style={styles.input}>
        <Text>{`${hour}:${minute}`}</Text>
      </TouchableOpacity>

      {/* Modal */}
      <Modal visible={visible} animationType="slide">
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Select Time</Text>

          <View style={styles.pickerRow}>
            {/* Hour picker */}
            <FlatList
              data={generateHours()}
              keyExtractor={(item) => item}
              renderItem={(props) => renderItem(props, setHour, hour)}
              showsVerticalScrollIndicator={false}
              snapToInterval={ITEM_HEIGHT}
              decelerationRate="fast"
              getItemLayout={(_, index) => ({
                length: ITEM_HEIGHT,
                offset: ITEM_HEIGHT * index,
                index,
              })}
              style={styles.list}
            />

            <Text style={styles.separator}>:</Text>

            {/* Minute picker */}
            <FlatList
              data={generateMinutes()}
              keyExtractor={(item) => item}
              renderItem={(props) => renderItem(props, setMinute, minute)}
              showsVerticalScrollIndicator={false}
              snapToInterval={ITEM_HEIGHT}
              decelerationRate="fast"
              getItemLayout={(_, index) => ({
                length: ITEM_HEIGHT,
                offset: ITEM_HEIGHT * index,
                index,
              })}
              style={styles.list}
            />

          </View>

          {/* Confirm / Close */}
          <TouchableOpacity onPress={handleConfirm} style={styles.confirmButton}>
            <Text style={{ color: "white", fontSize: 18 }}>Confirm</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setVisible(false)}
            style={styles.closeButton}
          >
            <Text style={{ color: "white", fontSize: 18 }}>Close</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    marginVertical: 10,
  },
  modalContainer: {
    flex: 1,
    padding: 20,
    marginTop: 60,
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
  },
  pickerRow: {
    flexDirection: "row",
    alignItems: "center",
    height: height * 0.3,
  },
  list: {
    height: "100%",
    width: 60,
  },
  item: {
    height: ITEM_HEIGHT,
    justifyContent: "center",
    alignItems: "center",
  },
  itemText: {
    fontSize: 18,
    color: "#555",
  },
  selectedText: {
    color: "#6495ED",
    fontWeight: "bold",
    fontSize: 20,
  },
  selected1Text: {
    color: "white",
    fontWeight: "bold",
    fontSize: 20,
  },
  separator: {
    fontSize: 22,
    fontWeight: "bold",
    marginHorizontal: 10,
  },
  ampmContainer: {
    marginLeft: 15,
    justifyContent: "center",
  },
  ampmButton: {
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
    backgroundColor: "#eee",
  },
  ampmSelected: {
    backgroundColor: "#6495ED",
  },
  confirmButton: {
    marginTop: 30,
    backgroundColor: "#6495ED",
    padding: 12,
    borderRadius: 8,
  },
  closeButton: {
    marginTop: 10,
    backgroundColor: "#999",
    padding: 12,
    borderRadius: 8,
  },
});
