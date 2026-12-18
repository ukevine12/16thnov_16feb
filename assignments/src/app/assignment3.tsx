
import { useState } from "react";
import {
    Alert,
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { Expense } from "../types/expense";

export default function Assignment3() {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  const addExpense = () => {
    if (!description.trim() || !amount.trim()) {
      Alert.alert("Missing Information", "Please fill in all fields.");
      return;
    }

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      Alert.alert("Invalid Amount", "Enter an amount greater than zero.");
      return;
    }

    const newExpense: Expense = {
      id: Date.now().toString(),
      description: description.trim(),
      amount: amount.trim(),
    };

    setExpenses((current) => [...current, newExpense]);

    setDescription("");
    setAmount("");
  };

  const deleteExpense = (id: string) => {
    setExpenses((current) =>
      current.filter((expense) => expense.id !== id)
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Expense Calculator</Text>
        <Text style={styles.subtitle}>
          Track and manage your expenses
        </Text>
      </View>

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>Total Expenses</Text>

        <Text style={styles.totalAmount}>
          {total.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}{" "}
          RWF
        </Text>

        <Text style={styles.expenseCount}>
          {expenses.length} expense(s)
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.sectionTitle}>Add New Expense</Text>

        <Text style={styles.label}>Expense Description</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Transport"
          value={description}
          onChangeText={setDescription}
        />

        <Text style={styles.label}>Amount (RWF)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 5000"
          value={amount}
          onChangeText={setAmount}
          keyboardType="decimal-pad"
        />

        <TouchableOpacity
          style={styles.addButton}
          onPress={addExpense}
        >
          <Text style={styles.addButtonText}>+ Add Expense</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>My Expenses</Text>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No expenses added yet.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.expenseCard}>
            <View style={styles.expenseInfo}>
              <Text style={styles.expenseTitle}>
                {item.description}
              </Text>

              <Text style={styles.expenseAmount}>
                {Number(item.amount).toLocaleString("en-US")} RWF
              </Text>
            </View>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => deleteExpense(item.id)}
            >
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },
  header: {
    backgroundColor: "#1D4ED8",
    padding: 22,
    paddingTop: 25,
  },
  heading: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  subtitle: {
    fontSize: 14,
    color: "#DBEAFE",
    marginTop: 5,
  },
  totalCard: {
    backgroundColor: "#FFFFFF",
    margin: 15,
    padding: 22,
    borderRadius: 15,
    alignItems: "center",
    elevation: 3,
  },
  totalLabel: {
    color: "#64748B",
    fontSize: 15,
  },
  totalAmount: {
    color: "#1D4ED8",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 8,
  },
  expenseCount: {
    color: "#64748B",
    marginTop: 5,
  },
  form: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 15,
    padding: 17,
    borderRadius: 12,
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1E293B",
    marginHorizontal: 15,
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    padding: 12,
    borderRadius: 8,
    marginBottom: 13,
    fontSize: 15,
  },
  addButton: {
    backgroundColor: "#1D4ED8",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
  list: {
    paddingHorizontal: 15,
    paddingBottom: 25,
  },
  expenseCard: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  expenseInfo: {
    flex: 1,
  },
  expenseTitle: {
    color: "#1E293B",
    fontSize: 15,
    fontWeight: "bold",
  },
  expenseAmount: {
    color: "#64748B",
    marginTop: 5,
  },
  deleteButton: {
    backgroundColor: "#FEE2E2",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 7,
    marginLeft: 10,
  },
  deleteText: {
    color: "#DC2626",
    fontWeight: "bold",
  },
  emptyText: {
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 20,
  },
});
