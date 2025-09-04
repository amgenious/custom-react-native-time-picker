# ⏰ React Native Custom Time Picker

A lightweight and customizable **time picker component** for React Native, built with `FlatList` for smooth scrolling and snapping.  

Perfect for apps that need a simple, intuitive way for users to select hours and minutes.  

---

## 🚀 Installation

```sh
npm install react-native-custom-time-picker

---

## 📦 Usage
```sh
import React, { useState } from "react";
import { View, Text } from "react-native";
import CustomTimePicker from "react-native-custom-time-picker";

export default function App() {
  const [time, setTime] = useState("");

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        Selected Time: {time}
      </Text>

      <CustomTimePicker onTimeSelected={(t) => setTime(t)} />
    </View>
  );
}

---

## ⚙️ Props
```sh
| Prop             | Type                     | Default     | Description                                                                                                  |
| ---------------- | ------------------------ | ----------- | ------------------------------------------------------------------------------------------------------------ |
| `onTimeSelected` | `(time: string) => void` | `undefined` | Callback fired when the user presses **Confirm**. Returns the selected time as a string in `"HH:mm"` format. |
