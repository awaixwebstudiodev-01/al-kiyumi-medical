
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen({
  onLogin,
  onSignUp,
}: {
  onLogin: () => void;
  onSignUp: () => void;
}) {
  const [email, setEmail] = useState('');
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.logoCircle}>
          <Text style={styles.logo}>AK</Text>
        </View>

        <Text style={styles.brand}>AL KIYUMI</Text>
        <Text style={styles.subtitle}>
          MEDICAL COMPLEX & PHARMACY
        </Text>

        <Text style={styles.heading}>Welcome Back!</Text>
        <Text style={styles.description}>
          Sign in to continue your healthcare journey.
        </Text>

        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          placeholderTextColor="#91A1B3"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordBox}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Enter your password"
            placeholderTextColor="#91A1B3"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
          >
            <Text style={styles.showText}>
              {showPassword ? 'Hide' : 'Show'}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.forgotButton}>
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity
  style={styles.loginButton}
  onPress={onLogin}
>
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

        <View style={styles.signupRow}>
          <Text style={styles.signupText}>Don't have an account? </Text>
         <TouchableOpacity onPress={onSignUp}>
  <Text style={styles.signupLink}>Sign Up</Text>
</TouchableOpacity>
        </View>

        <Text style={styles.footer}>
          Your Health, Our Priority.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
    paddingVertical: 20,
  },
  logoCircle: {
    width: 66,
    height: 66,
    borderRadius: 22,
    backgroundColor: '#1766A6',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 12,
  },
  logo: {
    fontSize: 25,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  brand: {
    fontSize: 23,
    fontWeight: '900',
    color: '#1766A6',
    letterSpacing: 2,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 9,
    color: '#6B8195',
    letterSpacing: 1.2,
    textAlign: 'center',
    marginTop: 4,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: '#173B5C',
    marginTop: 38,
  },
  description: {
    fontSize: 13,
    color: '#8192A3',
    marginTop: 7,
    marginBottom: 27,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#173B5C',
    marginBottom: 8,
    marginTop: 14,
  },
  input: {
    height: 53,
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#E5ECF3',
    color: '#173B5C',
  },
  passwordBox: {
    height: 53,
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E5ECF3',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  passwordInput: {
    flex: 1,
    color: '#173B5C',
  },
  showText: {
    color: '#1766A6',
    fontWeight: '700',
    fontSize: 12,
  },
  forgotButton: {
    alignSelf: 'flex-end',
    marginTop: 13,
  },
  forgotText: {
    color: '#1766A6',
    fontSize: 12,
    fontWeight: '700',
  },
  loginButton: {
    height: 53,
    backgroundColor: '#1766A6',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 27,
  },
  loginText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 23,
  },
  signupText: {
    color: '#8192A3',
    fontSize: 12,
  },
  signupLink: {
    color: '#1766A6',
    fontSize: 12,
    fontWeight: '800',
  },
  footer: {
    textAlign: 'center',
    color: '#91A1B3',
    fontSize: 11,
    marginTop: 35,
  },
});
