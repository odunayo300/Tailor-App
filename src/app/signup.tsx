import { Ionicons } from '@expo/vector-icons';
import { router } from "expo-router";
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

function Signup() {
  const [brandName, setBrandName] = useState('');
  const [email, setEmail] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({
    brandName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  // navigate to login page for users who already have an account
  const toLogin = () => {
    router.push('../login')
  }

  // sign up functionlity when users press sign up
  const handleSignUp = () => {
    let isValid = true;
    let tempErrors = { ...errors };

    if (!brandName) {
      tempErrors.brandName = 'Brand name is required';
      isValid = false;
    } else {
      tempErrors.brandName = '';
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(email)) {
      tempErrors.email = 'Please enter a valid email address';
      isValid = false;
    } else if (!email) {
      tempErrors.email = 'Email is required'
      isValid = false
    } 
    else {
      tempErrors.email = '';
    }

    if (!password) {
      tempErrors.password = 'Password is required';
      isValid = false;
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be atleast 6 characters long'
      isValid = false
    } 
     else {
      tempErrors.password = '';
    }

    if (confirmPassword !== password) {
      tempErrors.confirmPassword = 'Passwords do not match';
      isValid = false;
    } else {
      tempErrors.confirmPassword = '';
    }

    setErrors(tempErrors);

    if (isValid) {
      Alert.alert(' Api integration here');
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.heading}>
          Create your <Text style={styles.brandText}>brand</Text> account
        </Text>
        <Text style={styles.subheading}>
          Sign up your brand to start managing your fashion business
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Brand name"
          value={brandName}
          onChangeText={(text) =>setBrandName(text.trimStart())}
        />
        {errors.brandName ? <Text style={styles.errorText}>{errors.brandName}</Text> : null}
      
        <TextInput
          style={styles.input}
          placeholder="Brand email"
          keyboardType="email-address"
          value={email}
          onChangeText={(text) => setEmail(text.trim())}
        />
        {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}

       <View style={styles.passwordInputContainer}>
         <TextInput
          style={styles.passwordInput}
          placeholder="Password"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={(text) =>setPassword(text.trim())}
        />
         <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
          <Ionicons name={showPassword ? 'eye-off' : 'eye'} size={22} color="#B0B0B0" />
        </TouchableOpacity>
       </View>
        {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}

        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          secureTextEntry={!showPassword}
          value={confirmPassword}
          onChangeText={(text) =>setConfirmPassword(text.trim()) }
        />
        {errors.confirmPassword ? <Text style={styles.errorText}>{errors.confirmPassword}</Text> : null}

        <TouchableOpacity style={styles.button} onPress={handleSignUp}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>
        <Text style={{color:"#B0B0B0", marginTop:10}}>Already have an account? <Text style={{color:"#417BEB"}} onPress={toLogin}> sign in</Text></Text>
      </View>
    </SafeAreaView>
  );
};
  
 const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D3D3D3', // Light gray background color
    justifyContent: 'center',
    alignItems: 'center',
  },
  formContainer: {
    width: '80%',
    padding: 20,
    backgroundColor: '#FFFFFF', // White background for the form
    borderRadius: 10,
    alignItems: 'center',
    elevation: 5,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 10,
  },
  brandText: {
    color: '#417BEB', // Hexadecimal blue color
  },
  subheading: {
    fontSize: 14,
    color: '#B0B0B0', // Light gray color for subheading
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#B0B0B0',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
    paddingLeft: 15,
    fontSize: 16,
    color: '#000000',
  },
  errorText: {
    fontSize: 12,
    color: '#FF0000', // Red error text
    marginBottom: 10,
    alignSelf: 'flex-start',
  },
  passwordInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#B0B0B0',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 10,
    backgroundColor: '#FFFFFF', // White background for password input
    justifyContent: 'center',
    height: 50,
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  eyeIcon: {
    position: 'absolute',
    right: 20,
    top: '35%',
  },
  button: {
    width: '100%',
    backgroundColor: '#417BEB', // Blue button
    borderRadius: 8,
    paddingVertical: 15,
    marginTop: 20,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF', // White text on button
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Signup
