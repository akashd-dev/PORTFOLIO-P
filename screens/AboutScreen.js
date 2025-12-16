import React, { useRef } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Dimensions, 
  TouchableOpacity, 
  Animated 
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import * as Animatable from "react-native-animatable";
import Ionicons from "react-native-vector-icons/Ionicons";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { BlurView } from "expo-blur";

const { width, height } = Dimensions.get("window");

export default function AboutScreen() {
  const scrollY = useRef(new Animated.Value(0)).current;
  const headerHeight = scrollY.interpolate({
    inputRange: [0, 300],
    outputRange: [300, 150],
    extrapolate: 'clamp'
  });
  const avatarScale = scrollY.interpolate({
    inputRange: [0, 300],
    outputRange: [1, 0.7],
    extrapolate: 'clamp'
  });
  const avatarOpacity = scrollY.interpolate({
    inputRange: [0, 200],
    outputRange: [1, 0],
    extrapolate: 'clamp'
  });

  const skills = [
    { icon: "logo-html5", name: "HTML5", color: "#E34F26", level: 95 },
    { icon: "logo-css3", name: "CSS3", color: "#1572B6", level: 90 },
    { icon: "logo-javascript", name: "JavaScript", color: "#F7DF1E", level: 75 },
    { icon: "logo-react", name: "React", color: "#61DAFB", level: 80 },
    { icon: "logo-nodejs", name: "Node.js", color: "#339933", level: 80 },
    { icon: "server-outline", name: "MongoDB", color: "#47A248", level: 78 },
    { icon: "cloud", name: "Firebase", color: "#FFCA28", level: 75 },
    { icon: "git-branch", name: "GitHub", color: "#F05032", level: 70 },
  ];

  const education = [
    {
  year: "2023–2026",
  degree: "Diploma in Computer Engineering",
  institution: "Sree Bahubali Polytechnic"
},
{
  year: "2023",
  degree: "SSLC Completion (94%)",
  institution: "Junior High School"
}
,
  ];

  const hobbies = [
    { icon: "code", name: "Codingg", color: "#8B5CF6" },
    { icon: "book", name: "Readingg", color: "#10B981" },
    { icon: "game-controller", name: "Gamingg", color: "#EF4444" },
    { icon: "headset", name: "Musicc", color: "#3B82F6" },
    { icon: "film-outline", name: "Moviess", color: "#F59E0B" },
  ];

  return (
    <LinearGradient
      colors={["#0f0c29", "#1e1b4b", "#312e81"]}
      style={styles.container}
    >
      {/* Animated Header */}
      <Animated.View style={[styles.header, { height: headerHeight }]}>
        <LinearGradient
          colors={["rgba(99, 102, 241, 0.8)", "transparent"]}
          style={styles.headerGradient}
        />
        
        <Animated.View 
          style={[
            styles.avatarContainer, 
            { 
              transform: [{ scale: avatarScale }],
              opacity: avatarOpacity 
            }
          ]}
        >
          <Animatable.Image
            animation="bounceIn"
            duration={1500}
            source={require("../assets/profile.jpg")}
            style={styles.avatar}
          />
          <View style={styles.avatarGlow} />
        </Animated.View>
      </Animated.View>

      <Animated.ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        <View style={styles.content}>
          {/* Title */}
          <Animatable.View animation="fadeInUp" delay={300}>
            <Text style={styles.title}>About Me</Text>
            <Text style={styles.subtitle}>Aspiring Software Developer</Text>
          </Animatable.View>

          {/* Intro Card */}
          <Animatable.View animation="fadeInUp" delay={500} style={styles.card}>
            <BlurView intensity={80} tint="dark" style={styles.blurCard}>
              <View style={styles.cardHeader}>
                <MaterialCommunityIcons name="account-details" size={28} color="#6366f1" />
                <Text style={styles.cardTitle}>Introduction</Text>
              </View>
              <Text style={styles.introText}>
                I'm a passionate full-stack developer with a strong foundation in modern web technologies. 
                I specialize in building responsive, user-friendly applications using React, Node.js, and cloud services. 
                Continuously learning and adapting to new technologies is what drives me.
              </Text>
              
              <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>3+</Text>
                  <Text style={styles.statLabel}>Projects </Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
  <Text style={styles.statNumber}>0+</Text>
  <Text style={styles.statLabel}>Fresherr</Text>
</View>



                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>100%</Text>
                  <Text style={styles.statLabel}>Passionn</Text>
                </View>
              </View>
            </BlurView>
          </Animatable.View>

          {/* Skills Section */}
          <Animatable.View animation="fadeInUp" delay={700} style={styles.card}>
            <BlurView intensity={80} tint="dark" style={styles.blurCard}>
              <View style={styles.cardHeader}>
                <Ionicons name="terminal-outline" size={28} color="#10B981" />
                <Text style={styles.cardTitle}>Technical Skills</Text>
              </View>
              
              <View style={styles.skillsGrid}>
                {skills.map((skill, index) => (
                  <Animatable.View
                    key={skill.name}
                    animation="fadeInRight"
                    delay={900 + index * 100}
                    style={styles.skillItem}
                  >
                    <View style={styles.skillIconContainer}>
                      <Ionicons name={skill.icon} size={24} color={skill.color} />
                    </View>
                    <View style={styles.skillInfo}>
                      <Text style={styles.skillName}>{skill.name}</Text>
                      <View style={styles.progressBar}>
                        <Animatable.View 
                          animation="slideInLeft" 
                          duration={1000}
                          delay={1200 + index * 100}
                          style={[
                            styles.progressFill,
                            { 
                              width: `${skill.level}%`,
                              backgroundColor: skill.color 
                            }
                          ]}
                        />
                      </View>
                      <Text style={styles.skillLevel}>{skill.level}%</Text>
                    </View>
                  </Animatable.View>
                ))}
              </View>
            </BlurView>
          </Animatable.View>

          {/* Education */}
          <Animatable.View animation="fadeInUp" delay={1100} style={styles.card}>
            <BlurView intensity={80} tint="dark" style={styles.blurCard}>
              <View style={styles.cardHeader}>
                <Ionicons name="school" size={28} color="#3B82F6" />
                <Text style={styles.cardTitle}>Education</Text>
              </View>
              
              {education.map((item, index) => (
                <Animatable.View
                  key={index}
                  animation="fadeInLeft"
                  delay={1300 + index * 200}
                  style={styles.educationItem}
                >
                  <View style={styles.timelineDot}>
                    <View style={[styles.innerDot, { backgroundColor: "#6366f1" }]} />
                  </View>
                  <View style={styles.educationContent}>
                    <Text style={styles.educationYear}>{item.year}</Text>
                    <Text style={styles.educationDegree}>{item.degree}</Text>
                    <Text style={styles.educationInstitution}>{item.institution}</Text>
                  </View>
                </Animatable.View>
              ))}
            </BlurView>
          </Animatable.View>

          {/* Hobbies */}
          <Animatable.View animation="fadeInUp" delay={1500} style={styles.card}>
            <BlurView intensity={80} tint="dark" style={styles.blurCard}>
              <View style={styles.cardHeader}>
                <Ionicons name="heart" size={28} color="#EF4444" />
                <Text style={styles.cardTitle}>Hobbies & Interests</Text>
              </View>
              
              <View style={styles.hobbiesContainer}>
                {hobbies.map((hobby, index) => (
                  <Animatable.View
                    key={hobby.name}
                    animation="zoomIn"
                    delay={1700 + index * 100}
                    style={styles.hobbyItem}
                  >
                    <LinearGradient
                      colors={[`${hobby.color}20`, `${hobby.color}40`]}
                      style={styles.hobbyIconContainer}
                    >
                      <Ionicons name={hobby.icon} size={28} color={hobby.color} />
                    </LinearGradient>
                    <Text style={styles.hobbyName}>{hobby.name}</Text>
                  </Animatable.View>
                ))}
              </View>
            </BlurView>
          </Animatable.View>

          {/* Quote */}
          <Animatable.View animation="fadeIn" delay={1900} style={styles.quoteCard}>
            <BlurView intensity={90} tint="dark" style={styles.quoteBlur}>
              <Ionicons name="chatbox-ellipses-outline" size={32} color="#6366f1" style={styles.quoteIcon} />
              <Text style={styles.quoteText}>
                “Eager to learn, ready to build, and excited to grow as a developer.”

              </Text>
              <Text style={styles.quoteAuthor}>- Akash D</Text>
            </BlurView>
          </Animatable.View>
        </View>
      </Animated.ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  headerGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  avatarContainer: {
    alignItems: 'center',
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: '#fff',
    zIndex: 2,
  },
  avatarGlow: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(99, 102, 241, 0.3)',
    top: -10,
    zIndex: 1,
  },
  scrollContent: {
    paddingTop: 320,
    paddingBottom: 100,
  },
  content: {
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(99, 102, 241, 0.8)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#c7d2fe',
    textAlign: 'center',
    marginBottom: 30,
    letterSpacing: 1,
  },
  card: {
    borderRadius: 25,
    overflow: 'hidden',
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  blurCard: {
    padding: 25,
    borderRadius: 25,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 12,
  },
  introText: {
    color: '#d1d5db',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 15,
    padding: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  statLabel: {
    color: '#c7d2fe',
    fontSize: 14,
  },
  statDivider: {
    width: 1,
    height: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  skillItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '48%',
    marginBottom: 20,
  },
  skillIconContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 12,
    borderRadius: 12,
    marginRight: 12,
  },
  skillInfo: {
    flex: 1,
  },
  skillName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  skillLevel: {
    color: '#c7d2fe',
    fontSize: 12,
  },
  educationItem: {
    flexDirection: 'row',
    marginBottom: 25,
  },
  timelineDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(99, 102, 241, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
    marginTop: 4,
  },
  innerDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  educationContent: {
    flex: 1,
  },
  educationYear: {
    color: '#6366f1',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  educationDegree: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  educationInstitution: {
    color: '#c7d2fe',
    fontSize: 14,
  },
  hobbiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  hobbyItem: {
    alignItems: 'center',
    width: '18%',
    marginBottom: 15,
  },
  hobbyIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  hobbyName: {
    color: '#fff',
    fontSize: 12,
    textAlign: 'center',
  },
  quoteCard: {
    borderRadius: 25,
    overflow: 'hidden',
    marginTop: 10,
    marginBottom: 50,
  },
  quoteBlur: {
    padding: 30,
    alignItems: 'center',
    borderRadius: 25,
  },
  quoteIcon: {
    marginBottom: 15,
  },
  quoteText: {
    color: '#fff',
    fontSize: 18,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 26,
  },
  quoteAuthor: {
    color: '#c7d2fe',
    fontSize: 14,
    fontWeight: '600',
  },
});