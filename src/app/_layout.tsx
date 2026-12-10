import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs.native';
import {
  EmailContext,
  PhoneContext,
  UpdateEmailContext,
  UpdateNameContext,
  UpdatePhoneContext,
  UserContext,
} from '@/context/user-context';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useState } from 'react';
import { useColorScheme } from 'react-native';
import LoginScreen from './login';
import SignupScreen from './signup';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('John Doe');
  const [userEmail, setUserEmail] = useState('john.doe@example.com');
  const [userPhone, setUserPhone] = useState('+968 0000 0000');
  const [showSignup, setShowSignup] = useState(false);

 return (
  <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
    <UserContext.Provider value={userName}>
      <EmailContext.Provider value={userEmail}>
        <PhoneContext.Provider value={userPhone}>
          <UpdateNameContext.Provider value={setUserName}>
            <UpdateEmailContext.Provider value={setUserEmail}>
              <UpdatePhoneContext.Provider value={setUserPhone}>
                <AnimatedSplashOverlay />

                {isLoggedIn ? (
                  <AppTabs />
                ) : showSignup ? (
                  <SignupScreen
                    onBackToLogin={() => setShowSignup(false)}
                    onCreateAccount={(name, email, phone) => {
                      setUserName(name);
                      setUserEmail(email);
                      setUserPhone(phone);
                      setIsLoggedIn(true);
                    }}
                  />
                ) : (
                  <LoginScreen
                    onLogin={() => setIsLoggedIn(true)}
                    onSignUp={() => setShowSignup(true)}
                  />
                )}
              </UpdatePhoneContext.Provider>
            </UpdateEmailContext.Provider>
          </UpdateNameContext.Provider>
        </PhoneContext.Provider>
      </EmailContext.Provider>
    </UserContext.Provider>
  </ThemeProvider>
);
}