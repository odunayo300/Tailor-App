import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ email: "", password: "" });

  // onchange value of email
  // validate email and set error message if any
  const validateEmail = (text: string) => {
    const trimmed = text.trim();
    setEmail(trimmed);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setErrors((prev) => ({
      ...prev,
      email: emailRegex.test(trimmed) ? "" : "Enter a valid email",
    }));
  };
  // onchange value of password
  // validate password and set error message if any
  const validatePassword = (text: string) => {
    setPassword(text.trim());
    setErrors((prev) => ({
      ...prev,
      password:
        text.length >= 6 ? "" : "Password must be at least 6 characters",
    }));
  };

  const handleSignIn = () => {
    if (!email.trim()) {
      setErrors((prev) => ({ ...prev, email: "Email is required" }));
    }
    if (!password.trimStart()) {
      setErrors((prev) => ({ ...prev, password: "Password is required" }));
    }

    if (!errors.email && !errors.password && email && password) {
      Alert.alert(" Api intetgration for login will be implemented here");
      router.push("../home");
    }
  };

  // navigate to forgot password page
  const toForgetPassword = () => {
    router.push("../forgetPassword");
  };
  // navigate to signup page for users who do not have an account
  const toSignUp = () => {
    router.push("../signup");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.formBox}>
        <Text style={styles.heading}>Welcome Back</Text>

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={validateEmail}
          keyboardType="email-address"
          placeholder="Enter Brand Email"
        />
        {errors.email ? (
          <Text style={styles.errorText}>{errors.email}</Text>
        ) : null}

        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            value={password}
            onChangeText={validatePassword}
            secureTextEntry={!showPassword}
            placeholder="Enter password"
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-off" : "eye"}
              size={22}
              color="#B0B0B0"
            />
          </TouchableOpacity>
        </View>
        {errors.password ? (
          <Text style={styles.errorText}>{errors.password}</Text>
        ) : null}

        <TouchableOpacity
          onPress={toForgetPassword}
          style={styles.forgetButton}
        >
          <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleSignIn}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>
        <Text style={{ color: "#b0b0b0", marginTop: 10 }}>
          Dont have an account?{" "}
          <Text style={{ color: "#417BEB" }} onPress={toSignUp}>
            Sign up
          </Text>
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#D3D3D3", // Light ash background
    justifyContent: "center",
    alignItems: "center",
  },
  formBox: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    elevation: 5,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 20,
  },
  label: {
    alignSelf: "flex-start",
    fontWeight: "500",
    color: "#000",
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    borderColor: "#B0B0B0",
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    color: "#000",
    backgroundColor: "#fff",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderColor: "#B0B0B0",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: "#fff",
    height: 50,
    width: "100%",
    justifyContent: "space-between",
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
    color: "#000",
  },
  forgetButton: {
    width: "100%",
    alignSelf: "flex-start",
  },
  forgotText: {
    alignSelf: "flex-start",
    marginTop: 10,
    color: "#417BEB",
    fontSize: 14,
  },
  button: {
    backgroundColor: "#417BEB",
    width: "100%",
    paddingVertical: 15,
    borderRadius: 8,
    marginTop: 25,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  errorText: {
    alignSelf: "flex-start",
    fontSize: 12,
    color: "red",
    marginTop: 4,
  },
});

export default login;
