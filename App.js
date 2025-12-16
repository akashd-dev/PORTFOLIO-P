import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { View, Text, StyleSheet, ActivityIndicator, LogBox } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import * as Animatable from "react-native-animatable";
import * as SplashScreen from "expo-splash-screen";
import Ionicons from "react-native-vector-icons/Ionicons";

import TabNavigator from "./navigation/TabNavigator";

// Ignore specific warnings (optional)
LogBox.ignoreLogs([
  "ViewPropTypes will be removed",
  "ColorPropType will be removed",
]);

// Keep splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

// Error Boundary Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("App Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <LinearGradient
          colors={["#0f0c29", "#302b63", "#24243e"]}
          style={styles.errorContainer}
        >
          <Animatable.View 
            animation="bounceIn" 
            duration={1000}
            style={styles.errorContent}
          >
            <Ionicons name="warning-outline" size={80} color="#ff6b6b" />
            <Text style={styles.errorTitle}>Oops! Something went wrong</Text>
            <Text style={styles.errorText}>
              The app encountered an unexpected error
            </Text>
            <Text style={styles.errorDetails}>
              {this.state.error?.message || "Unknown error"}
            </Text>
            <Animatable.View
              animation="pulse"
              iterationCount="infinite"
              style={styles.retryButton}
            >
              <Ionicons name="refresh" size={24} color="#fff" />
              <Text style={styles.retryText} onPress={() => this.setState({ hasError: false })}>
                Tap to retry
              </Text>
            </Animatable.View>
          </Animatable.View>
        </LinearGradient>
      );
    }

    return this.props.children;
  }
}

// Splash Screen Component
function SplashScreenComponent() {
  return (
    <LinearGradient
      colors={["#0f0c29", "#302b63", "#24243e"]}
      style={styles.splashContainer}
    >
      <Animatable.View
        animation="pulse"
        iterationCount="infinite"
        style={styles.splashContent}
      >
        <Animatable.View
          animation="bounceIn"
          duration={1500}
          style={styles.logoContainer}
        >
          <LinearGradient
            colors={["#6366f1", "#8B5CF6"]}
            style={styles.logo}
          >
            <Ionicons name="code-slash" size={60} color="#fff" />
          </LinearGradient>
        </Animatable.View>
        
        <Animatable.Text
          animation="fadeIn"
          delay={500}
          style={styles.splashTitle}
        >
          Akash D
        </Animatable.Text>
        
        <Animatable.Text
          animation="fadeIn"
          delay={800}
          style={styles.splashSubtitle}
        >
          Full Stack Developer
        </Animatable.Text>

        <Animatable.View
          animation="fadeIn"
          delay={1200}
          style={styles.loadingContainer}
        >
          <ActivityIndicator size="large" color="#6366f1" />
          <Text style={styles.loadingText}>Loading portfolio...</Text>
        </Animatable.View>
      </Animatable.View>

      <Animatable.Text
        animation="fadeIn"
        delay={1500}
        style={styles.splashFooter}
      >
        Crafted with ❤️ using React Native
      </Animatable.Text>
    </LinearGradient>
  );
}

// Main App Component
export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading resources
    const loadResources = async () => {
      try {
        // Simulate API calls, asset loading, etc.
        await new Promise(resolve => setTimeout(resolve, 2500));
      } catch (error) {
        console.warn("Error loading resources:", error);
      } finally {
        setIsLoading(false);
        await SplashScreen.hideAsync();
      }
    };

    loadResources();
  }, []);

  // Navigation theme configuration
  const navigationTheme = {
    dark: true,
    colors: {
      primary: '#6366f1',
      background: '#0f172a',
      card: '#1e293b',
      text: '#ffffff',
      border: '#334155',
      notification: '#f43f5e',
    },
  };

  if (isLoading) {
    return <SplashScreenComponent />;
  }

  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeArea} edges={['top']}>
          <NavigationContainer 
            theme={navigationTheme}
            onReady={() => {
              console.log('Navigation container ready');
            }}
          >
            <StatusBar 
              style="light" 
              backgroundColor="transparent"
              translucent={true}
            />
            <TabNavigator />
          </NavigationContainer>
        </SafeAreaView>
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
  splashContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  splashContent: {
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 30,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: "#6366f1",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 15,
  },
  splashTitle: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textShadowColor: 'rgba(99, 102, 241, 0.8)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
  },
  splashSubtitle: {
    fontSize: 18,
    color: '#c7d2fe',
    marginBottom: 40,
    letterSpacing: 1,
  },
  loadingContainer: {
    alignItems: 'center',
    marginTop: 30,
  },
  loadingText: {
    color: '#94a3b8',
    marginTop: 15,
    fontSize: 14,
  },
  splashFooter: {
    position: 'absolute',
    bottom: 40,
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorContent: {
    alignItems: 'center',
    padding: 30,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    width: '90%',
    maxWidth: 400,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 20,
    marginBottom: 10,
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#c7d2fe',
    textAlign: 'center',
    marginBottom: 5,
  },
  errorDetails: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
    marginTop: 10,
    fontFamily: 'monospace',
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    marginTop: 25,
  },
  retryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
});