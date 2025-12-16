import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import * as Animatable from "react-native-animatable";
import Ionicons from "react-native-vector-icons/Ionicons";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import { BlurView } from "expo-blur";

const { width, height } = Dimensions.get("window");

export default function HomeScreen() {
  const avatarRef = useRef(null);
  const waveRef = useRef(null);

  useEffect(() => {
    // Create continuous wave animation
    const animateWave = () => {
      if (waveRef.current) {
        waveRef.current.animate({
          0: { scale: 1, opacity: 0.5 },
          1: { scale: 1.5, opacity: 0 },
        }, 3000).then(() => {
          if (waveRef.current) {
            waveRef.current.transitionTo({ scale: 1, opacity: 0.5 });
            animateWave();
          }
        });
      }
    };
    animateWave();
  }, []);

  const skills = [
    { name: "React", icon: "react", color: "#61DAFB" },
    { name: "Node.js", icon: "node-js", color: "#339933" },
    { name: "JavaScript", icon: "js-square", color: "#F7DF1E" },
    { name: "Java", icon: "java", color: "#3776AB" },
  ];

  return (
    <LinearGradient
      colors={["#0f0c29", "#1a1a2e", "#16213e"]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {/* Animated Background Elements */}
      <View style={styles.backgroundContainer}>
        {[...Array(5)].map((_, i) => (
          <Animatable.View
            key={i}
            animation="pulse"
            duration={2000 + i * 500}
            iterationCount="infinite"
            style={[styles.floatingCircle, {
              top: `${20 + i * 15}%`,
              left: `${i * 20}%`,
              width: 80 + i * 20,
              height: 80 + i * 20,
            }]}
          />
        ))}
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.headerContainer}>
          {/* Animated Wave Effect */}
          <Animatable.View
            ref={waveRef}
            style={styles.wave}
          />
          
          {/* Profile Avatar with Glow */}
          <View style={styles.avatarContainer}>
            <Animatable.Image
              ref={avatarRef}
              animation="bounceIn"
              duration={2000}
              source={require("../assets/profile.jpg")}
              style={styles.avatar}
            />
            <View style={styles.avatarGlow} />
          </View>

          <Animatable.Text 
            animation="fadeInDown" 
            delay={500} 
            style={styles.name}
          >
            Akash D
          </Animatable.Text>
          
          <Animatable.Text 
            animation="fadeInDown" 
            delay={800} 
            style={styles.role}
          >
            <Ionicons name="flash-outline" size={20} color="#6366f1" /> 
            Full Stack Developer Deve
          </Animatable.Text>

          {/* Location */}
          <Animatable.View animation="fadeIn" delay={1000} style={styles.locationContainer}>
            <Ionicons name="location-outline" size={18} color="#c7d2fe" />
            <Text style={styles.location}>Sakaleshapur, Hassan</Text>
          </Animatable.View>
        </View>

        {/* Bio Section */}
        <Animatable.View animation="fadeInUp" delay={1200} style={styles.card}>
          <BlurView intensity={80} tint="dark" style={styles.blurCard}>
            <Text style={styles.cardTitle}>About Me</Text>
            <Text style={styles.bio}>
              Passionate full-stack developer with expertise in modern web technologies. 
              I build scalable applications with clean code and intuitive user experiences.
            </Text>
          </BlurView>
        </Animatable.View>

        {/* Skills Section */}
        <Animatable.View animation="fadeInUp" delay={1400} style={styles.card}>
          <BlurView intensity={80} tint="dark" style={styles.blurCard}>
            <Text style={styles.cardTitle}>Tech Stack</Text>
            <View style={styles.skillsContainer}>
              {skills.map((skill, index) => (
                <Animatable.View
                  key={skill.name}
                  animation="fadeInUp"
                  delay={1600 + index * 100}
                  style={styles.skillItem}
                >
                  <FontAwesome5 
                    name={skill.icon} 
                    size={20} 
                    color={skill.color} 
                    style={styles.skillIcon}
                  />
                  <Text style={styles.skillText}>{skill.name}</Text>
                </Animatable.View>
              ))}
            </View>
          </BlurView>
        </Animatable.View>

        {/* Social Links with Hover Effect */}
        <Animatable.View animation="fadeInUp" delay={1800} style={styles.socialCard}>
          <BlurView intensity={90} tint="dark" style={styles.blurCard}>
            <Text style={styles.cardTitle}>Connect With Me</Text>
            <View style={styles.socialContainer}>
              <Animatable.View 
                animation="pulse" 
                delay={2000}
                iterationCount="infinite"
              >
                <TouchableOpacity 
                  style={styles.socialButton}
                  onPress={() => Linking.openURL("https://github.com/papuakash146-debug")}
                >
                  <LinearGradient
                    colors={["#333", "#000"]}
                    style={styles.gradientButton}
                  >
                    <Ionicons name="logo-github" size={28} color="#fff" />
                    <Text style={styles.socialText}>GitHub</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </Animatable.View>

              <Animatable.View 
                animation="pulse" 
                delay={2200}
                iterationCount="infinite"
              >
                <TouchableOpacity 
                  style={styles.socialButton}
                  onPress={() => Linking.openURL("https://linkedin.com/in/yourusername")}
                >
                  <LinearGradient
                    colors={["#e4f3fcff", "#0a66c2"]}
                    style={styles.gradientButton}
                  >
                    <Ionicons name="logo-linkedin" size={28} color="#fff" />
                    <Text style={styles.socialText}>LinkedIn</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </Animatable.View>

              <Animatable.View 
                animation="pulse" 
                delay={2400}
                iterationCount="infinite"
              >
                <TouchableOpacity 
                  style={styles.socialButton}
                  onPress={() => Linking.openURL("mailto:papuakash146@gmail.com")}
                >
                  <LinearGradient
                    colors={["#fad5d1ff", "#f51c08ff"]}
                    style={styles.gradientButton}
                  >
                    <Ionicons name="mail-outline" size={28} color="#fff" />
                    <Text style={styles.socialText}>Email</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </Animatable.View>
            </View>
          </BlurView>
        </Animatable.View>

        {/* Footer */}
        <Animatable.Text 
          animation="fadeIn" 
          delay={2600} 
          style={styles.footer}
        >
          Made with ❤️ using React Expo n 
        </Animatable.Text>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity 
        style={styles.fab}
        onPress={() => Linking.openURL("https://drive.google.com/your-resume")}
      >
        <LinearGradient
          colors={["#6366f1", "#8b5cf6"]}
          style={styles.fabGradient}
        >
          <Ionicons name="document-text-outline" size={24} color="#fff" />
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundContainer: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  floatingCircle: {
    position: "absolute",
    backgroundColor: "rgba(99, 102, 241, 0.1)",
    borderRadius: 1000,
  },
  scrollContent: {
    paddingTop: 60,
    paddingBottom: 100,
    alignItems: "center",
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 30,
  },
  wave: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: "rgba(99, 102, 241, 0.3)",
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 20,
  },
  avatar: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 4,
    borderColor: "#fff",
    zIndex: 2,
  },
  avatarGlow: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(99, 102, 241, 0.3)",
    top: -10,
    left: -10,
    zIndex: 1,
  },
  name: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#fff",
    textShadowColor: "#6366f1",
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 10,
    letterSpacing: 1,
    marginBottom: 8,
  },
  role: {
    color: "#c7d2fe",
    fontSize: 22,
    marginBottom: 10,
    textAlign: "center",
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(99, 102, 241, 0.2)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 5,
  },
  location: {
    color: "#c7d2fe",
    fontSize: 16,
    marginLeft: 8,
  },
  card: {
    width: width * 0.9,
    marginBottom: 20,
    borderRadius: 25,
    overflow: "hidden",
    shadowColor: "#6366f1",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  blurCard: {
    padding: 25,
    borderRadius: 25,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 15,
    textAlign: "center",
  },
  bio: {
    color: "#d1d5db",
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 20,
  },
  skillItem: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    padding: 15,
    borderRadius: 15,
    width: 80,
  },
  skillIcon: {
    marginBottom: 8,
  },
  skillText: {
    color: "#f7f3f3ff",
    fontSize: 11,
    fontWeight: "600",
  },
  socialCard: {
    width: width * 0.9,
    marginBottom: 30,
    borderRadius: 25,
    overflow: "hidden",
  },
  socialContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    gap: 10,
  },

gradientButton: {
  width: 60,
  height: 80,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: 30,
}
,
  socialText: {
    color: "#fff",
    marginTop: 8,
    fontSize: 16,
    fontWeight: "600",
  },
  footer: {
    color: "rgba(255, 255, 255, 0.5)",
    fontSize: 14,
    marginTop: 20,
  },
fab: {
  position: "absolute",
  top: 10,          // aligns with header
  left: 20,
  borderRadius: 30,
  shadowColor: "#6366f1",
  shadowOffset: { width: 0, height: 5 },
  shadowOpacity: 0.5,
  shadowRadius: 10,
  elevation: 10,
  zIndex: 10,
},
  fabGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  
});