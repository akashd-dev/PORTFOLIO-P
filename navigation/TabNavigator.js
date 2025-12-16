import React, { useRef, useEffect } from "react";
import { View, Text, StyleSheet, Animated, TouchableOpacity, Dimensions } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { LinearGradient } from "expo-linear-gradient";
import * as Animatable from "react-native-animatable";
import Ionicons from "react-native-vector-icons/Ionicons";
import HomeScreen from "../screens/HomeScreen";
import AboutScreen from "../screens/AboutScreen";
import SkillsScreen from "../screens/SkillsScreen";
import ProjectsScreen from "../screens/ProjectsScreen";
import ContactScreen from "../screens/ContactScreen";

const Tab = createBottomTabNavigator();
const { width } = Dimensions.get("window");

const CustomTabBarButton = ({ children, onPress, accessibilityState }) => {
  const scaleValue = useRef(new Animated.Value(1)).current;
  const translateYValue = useRef(new Animated.Value(0)).current;
  
  const isFocused = accessibilityState?.selected;

  useEffect(() => {
    if (isFocused) {
      Animated.parallel([
        Animated.spring(scaleValue, {
          toValue: 1.2,
          useNativeDriver: true,
          tension: 150,
          friction: 10,
        }),
        Animated.spring(translateYValue, {
          toValue: -10,
          useNativeDriver: true,
          tension: 150,
          friction: 10,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.spring(scaleValue, {
          toValue: 1,
          useNativeDriver: true,
          tension: 150,
          friction: 10,
        }),
        Animated.spring(translateYValue, {
          toValue: 0,
          useNativeDriver: true,
          tension: 150,
          friction: 10,
        }),
      ]).start();
    }
  }, [isFocused]);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={styles.customButton}
    >
      <Animated.View
        style={[
          styles.buttonWrapper,
          {
            transform: [
              { scale: scaleValue },
              { translateY: translateYValue }
            ]
          }
        ]}
      >
        {isFocused ? (
          <LinearGradient
            colors={["#6366f1", "#8B5CF6"]}
            style={styles.activeButton}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            {children}
          </LinearGradient>
        ) : (
          <View style={styles.inactiveButton}>
            {children}
          </View>
        )}
      </Animated.View>
    </TouchableOpacity>
  );
};

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: "#fff",
        tabBarInactiveTintColor: "#94a3b8",
        tabBarShowLabel: true,
        tabBarBackground: () => (
          <LinearGradient
            colors={["rgba(15, 23, 42, 0.95)", "rgba(15, 23, 42, 0.98)"]}
            style={styles.tabBarBackground}
          />
        ),
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          let label;

          switch (route.name) {
            case "Home":
              iconName = focused ? "home" : "home-outline";
              label = "Home";
              break;
            case "About":
              iconName = focused ? "person" : "person-outline";
              label = "About";
              break;
            case "Skills":
              iconName = focused ? "code-slash" : "code-slash-outline";
              label = "Skills";
              break;
            case "Projects":
              iconName = focused ? "folder" : "folder-outline";
              label = "Projects";
              break;
            case "Contact":
              iconName = focused ? "mail" : "mail-outline";
              label = "Contact";
              break;
          }
          
          return (
            <View style={styles.tabIconContainer}>
              <Ionicons 
                name={iconName} 
                size={focused ? 26 : 24} 
                color={color} 
              />
              <Text style={[
                styles.tabLabel,
                { 
                  color: color,
                  fontSize: focused ? 11 : 10,
                  fontWeight: focused ? "bold" : "600"
                }
              ]}>
                {label}
              </Text>
            </View>
          );
        },
      })}
      tabBar={props => (
        <View style={styles.tabBarContainer}>
          <LinearGradient
            colors={["transparent", "rgba(99, 102, 241, 0.1)"]}
            style={styles.topBorder}
          />
          <Animatable.View 
            animation="fadeInUp"
            duration={800}
            style={styles.tabBarWrapper}
          >
            <View style={styles.tabsContainer}>
              {props.state.routes.map((route, index) => {
                const { options } = props.descriptors[route.key];
                const label = options.tabBarLabel !== undefined
                  ? options.tabBarLabel
                  : options.title !== undefined
                  ? options.title
                  : route.name;

                const isFocused = props.state.index === index;

                const onPress = () => {
                  const event = props.navigation.emit({
                    type: 'tabPress',
                    target: route.key,
                    canPreventDefault: true,
                  });

                  if (!isFocused && !event.defaultPrevented) {
                    props.navigation.navigate(route.name);
                  }
                };

                const onLongPress = () => {
                  props.navigation.emit({
                    type: 'tabLongPress',
                    target: route.key,
                  });
                };

                return (
                  <CustomTabBarButton
                    key={route.key}
                    accessibilityState={isFocused ? { selected: true } : {}}
                    onPress={onPress}
                    onLongPress={onLongPress}
                  >
                    <View style={styles.tabContent}>
                      {options.tabBarIcon({
                        focused: isFocused,
                        color: isFocused ? "#fff" : "#94a3b8",
                        size: 24,
                      })}
                    </View>
                  </CustomTabBarButton>
                );
              })}
            </View>
            
            {/* Active Indicator */}
            <Animated.View 
              style={[
                styles.activeIndicator,
                {
                  transform: [{
                    translateX: Animated.multiply(
                      new Animated.Value(props.state.index),
                      width / 5
                    )
                  }]
                }
              ]} 
            >
              <View style={styles.indicatorDot} />
            </Animated.View>
          </Animatable.View>
        </View>
      )}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          tabBarLabel: "Home",
        }}
      />
      <Tab.Screen 
        name="About" 
        component={AboutScreen}
        options={{
          tabBarLabel: "About",
        }}
      />
      <Tab.Screen 
        name="Skills" 
        component={SkillsScreen}
        options={{
          tabBarLabel: "Skills",
        }}
      />
      <Tab.Screen 
        name="Projects" 
        component={ProjectsScreen}
        options={{
          tabBarLabel: "Projects",
        }}
      />
      <Tab.Screen 
        name="Contact" 
        component={ContactScreen}
        options={{
          tabBarLabel: "Contact",
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    shadowColor: "#6366f1",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 20,
  },
  topBorder: {
    height: 2,
    width: '100%',
  },
  tabBarWrapper: {
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    overflow: 'hidden',
    height: 80,
    justifyContent: 'center',
  },
  tabBarBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 10,
    height: '100%',
  },
  customButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  buttonWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: "#6366f1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 15,
    elevation: 10,
  },
  inactiveButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: {
    marginTop: 4,
    fontFamily: 'System',
    letterSpacing: 0.3,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 15,
    width: width / 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indicatorDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#6366f1',
  },
});

// For the tab bar style in screen options
const tabBarStyle = StyleSheet.create({
  tabBar: {
    backgroundColor: 'transparent',
    borderTopWidth: 0,
    elevation: 0,
    shadowOpacity: 0,
    height: 0,
    position: 'absolute',
  },
});