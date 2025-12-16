import React, { useState, useRef } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Dimensions, 
  TouchableOpacity, 
  Animated,
  Modal,
  Pressable
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

import { LinearGradient } from "expo-linear-gradient";
import * as Animatable from "react-native-animatable";
import Ionicons from "react-native-vector-icons/Ionicons";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { BlurView } from "expo-blur";

const { width, height } = Dimensions.get("window");

export default function SkillsScreen() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const scrollY = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const categories = [
    { id: "all", name: "All", icon: "apps", color: "#6366f1" },
    { id: "frontend", name: "Frontend", icon: "desktop", color: "#3B82F6" },
    { id: "backend", name: "Backend", icon: "server", color: "#10B981" },
    { id: "mobile", name: "Mobile", icon: "phone-portrait", color: "#8B5CF6" },
    { id: "tools", name: "Tools", icon: "hammer", color: "#F59E0B" },
  ];

  const skills = {
    frontend: [
      { 
        name: "HTML5", 
        icon: "logo-html5", 
        color: "#E34F26", 
        level: 95,
        experience: "1 year",
        description: "Semantic markup, accessibility, modern HTML5 APIs",
        projects: ["Portfolio Website", "E-commerce Platform", "Admin Dashboardd"]
      },
      { 
        name: "CSS3", 
        icon: "logo-css3", 
        color: "#1572B6", 
        level: 90,
        experience: "1 year",
        description: "Flexbox, Grid, animations, responsive design",
        projects: ["Responsive Layouts", "CSS Animations ", "Design Systems"]
      },
      { 
        name: "JavaScript", 
        icon: "logo-javascript", 
        color: "#F7DF1E", 
        level: 75,
        experience: "1 year",
        description: "ES6+, async/await, DOM manipulation",
        projects: ["Interactive Web Apps "]
      },
      { 
        name: "React", 
        icon: "logo-react", 
        color: "#61DAFB", 
        level: 80,
        experience: "2.5 years",
        description: "Hooks, Context API, React Router, state management",
        projects: ["SPA Applications", "Component Libraries", "Dashboards"]
      },
    ],
    backend: [
      { 
        name: "Node.js", 
        icon: "logo-nodejs", 
        color: "#339933", 
        level: 80,
        experience: "1 year",
        description: "Express.js, REST APIs, authentication, middleware",
        projects: ["Backend APIs", "Real-time Apps", "Microservices"]
      },
      {
  name: "Java",
  icon: "layers-outline",
  iconLib: "FontAwesome",
  color: "#007396",
  level: 70,
  experience: "1.5 years",
  description: "Core Java, OOP concepts, collections, exception handling",
  projects: [
    "Student Management System",
    "Console-Based Applications",
    "Mini Java Projects"
  ]
}
,
      { 
        name: "MongoDB", 
        icon: "leaf", 
        color: "#47A248", 
        level: 78,
        experience: "1 year",
        description: "Database design, aggregation, indexing, Mongoose ODM",
        projects: ["NoSQL Databases", "Data Modeling", "Query Optimization"]
      },
      { 
        name: "PostgreSQL", 
        icon: "server", 
        color: "#336791", 
        level: 40,
        experience: "0+ year",
        description: "SQL queries, database design, optimization",
        projects: ["Relational Databases", "Complex Queries"]
      },
    ],
    mobile: [
      { 
        name: "Expo", 
        icon: "rocket", 
        color: "#000020", 
        level: 60,
        experience: "1.5 years",
        description: "Expo SDK, EAS, development workflow",
        projects: ["Quick Prototypes", "Production Apps", "Over-the-air Updates"]
      },
    ],
    tools: [
      { 
        name: "Git", 
        icon: "git-branch", 
        color: "#F05032", 
        level: 85,
        experience: "1 year",
        description: "Version control, branching strategies, GitHub/GitLab",
        projects: ["Team Collaboration", "CI/CD Pipelines", "Code Reviews"]
      },
      { 
        name: "Figma", 
        icon: "color-palette", 
        color: "#F24E1E", 
        level: 55,
        experience: "0+ years",
        description: "UI/UX design, prototyping, design systems",
        projects: ["Wireframes", "Mockups", "Design Systems"]
      },
    ]
  };

  const allSkills = Object.values(skills).flat();
  const filteredSkills = selectedCategory === "all" 
    ? allSkills 
    : skills[selectedCategory] || [];

  const handleSkillPress = (skill) => {
    setSelectedSkill(skill);
    setModalVisible(true);
    
    // Animation on press
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const headerHeight = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [250, 150],
    extrapolate: 'clamp'
  });

  const titleOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [1, 0],
    extrapolate: 'clamp'
  });
  

  return (
    <LinearGradient
      colors={["#0f0c29", "#1e1b4b", "#312e81"]}
      style={styles.container}
    >
      {/* Animated Header */}
      <Animated.View style={[styles.header, { height: headerHeight }]}>
        <LinearGradient
          colors={["rgba(99, 102, 241, 0.3)", "transparent"]}
          style={styles.headerGradient}
        />
        
        <Animated.View style={{ opacity: titleOpacity }}>
          <Text style={styles.title}>My Skills</Text>
          <Text style={styles.subtitle}>Technologies & Tools I Work With </Text>
        </Animated.View>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Category Filters */}
        <Animatable.View animation="fadeInDown" delay={300} style={styles.categoriesContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryButton,
                  selectedCategory === category.id && styles.categoryButtonActive
                ]}
                onPress={() => setSelectedCategory(category.id)}
              >
                <LinearGradient
                  colors={
                    selectedCategory === category.id 
                      ? [category.color, "#8B5CF6"]
                      : ["rgba(255,255,255,0.1)", "rgba(255,255,255,0.05)"]
                  }
                  style={styles.categoryGradient}
                >
                  <Ionicons 
                    name={category.icon} 
                    size={20} 
                    color={selectedCategory === category.id ? "#fff" : category.color} 
                  />
                  
                  
                  <Text style={[
                    styles.categoryText,
                    selectedCategory === category.id && styles.categoryTextActive
                  ]}>
                    {category.name}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animatable.View>

        {/* Skills Grid */}
        <Animatable.View animation="fadeInUp" delay={500} style={styles.skillsGrid}>
          {filteredSkills.map((skill, index) => (
            <TouchableOpacity
              key={skill.name}
              onPress={() => handleSkillPress(skill)}
              activeOpacity={0.7}
            >
              <Animatable.View
                animation="zoomIn"
                delay={600 + index * 50}
                style={styles.skillCard}
              >
                <BlurView intensity={80} tint="dark" style={styles.skillBlur}>
                  {/* Skill Icon */}
                  <LinearGradient
                    colors={[`${skill.color}30`, `${skill.color}10`]}
                    style={styles.skillIconContainer}
                  >
                    <Ionicons name={skill.icon} size={40} color={skill.color} />
                  </LinearGradient>

                  {/* Skill Info */}
                  <Text style={styles.skillName}>{skill.name}</Text>
                  
                  {/* Experience Badge */}
                  <View style={styles.experienceBadge}>
                    <Text style={styles.experienceText}>{skill.experience}</Text>
                  </View>

                  {/* Progress Bar */}
                  <View style={styles.progressContainer}>
                    <Text style={styles.progressLabel}>Knowledge</Text>
                    <View style={styles.progressBar}>
                      <Animatable.View
                        animation="slideInLeft"
                        duration={1000}
                        delay={800 + index * 50}
                        style={[
                          styles.progressFill,
                          { 
                            width: `${skill.level}%`,
                            backgroundColor: skill.color 
                          }
                        ]}
                      />
                    </View>
                    <Text style={styles.progressPercentage}>{skill.level}%</Text>
                  </View>
                </BlurView>
              </Animatable.View>
            </TouchableOpacity>
          ))}
        </Animatable.View>

        {/* Statistics Section */}
        <Animatable.View animation="fadeInUp" delay={1000} style={styles.statsCard}>
          <BlurView intensity={90} tint="dark" style={styles.statsBlur}>
            <Text style={styles.statsTitle}>Skills Summary</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{allSkills.length}</Text>
                <Text style={styles.statLabel}>Total Skills </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>4</Text>
                <Text style={styles.statLabel}>Categories </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>75%</Text>
                <Text style={styles.statLabel}>Avg. Knowledge </Text>
              </View>
            </View>
          </BlurView>
        </Animatable.View>
      </ScrollView>

      {/* Skill Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
          <BlurView intensity={80} tint="dark" style={styles.modalBlur}>
            <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
              {selectedSkill && (
                <>
                  <View style={styles.modalHeader}>
                    <LinearGradient
                      colors={[selectedSkill.color, `${selectedSkill.color}80`]}
                      style={styles.modalIconContainer}
                    >
                      <Ionicons name={selectedSkill.icon} size={50} color="#fff" />
                    </LinearGradient>
                    <View style={styles.modalTitleContainer}>
                      <Text style={styles.modalTitle}>{selectedSkill.name}</Text>
                      <Text style={styles.modalExperience}>
                        <Ionicons name="time-outline" size={16} color="#c7d2fe" /> 
                        {selectedSkill.experience} experience
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.modalDescription}>{selectedSkill.description}</Text>

                  <View style={styles.modalSection}>
                    <Text style={styles.sectionTitle}>Proficiency Level</Text>
                    <View style={styles.modalProgressBar}>
                      <View style={[styles.modalProgressFill, { width: `${selectedSkill.level}%`, backgroundColor: selectedSkill.color }]} />
                    </View>
                    <Text style={styles.proficiencyText}>{selectedSkill.level}% Mastery</Text>
                  </View>

                  <View style={styles.modalSection}>
                    <Text style={styles.sectionTitle}>Related Projects</Text>
                    {selectedSkill.projects.map((project, index) => (
                      <View key={index} style={styles.projectItem}>
                        <Ionicons name="checkmark-circle" size={20} color={selectedSkill.color} />
                        <Text style={styles.projectText}>{project}</Text>
                      </View>
                    ))}
                  </View>

                  <TouchableOpacity
                    style={styles.closeButton}
                    onPress={() => setModalVisible(false)}
                  >
                    <LinearGradient
                      colors={["#6366f1", "#8B5CF6"]}
                      style={styles.closeButtonGradient}
                    >
                      <Text style={styles.closeButtonText}>Close</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </>
              )}
            </Pressable>
          </BlurView>
        </Pressable>
      </Modal>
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
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  headerGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    textShadowColor: 'rgba(99, 102, 241, 0.8)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 15,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#c7d2fe',
    textAlign: 'center',
    letterSpacing: 1,
  },
  scrollContent: {
    paddingTop: 260,
    paddingBottom: 100,
    paddingHorizontal: 15,
  },
  categoriesContainer: {
    marginBottom: 25,
  },
  categoriesScroll: {
    paddingHorizontal: 10,
  },
  categoryButton: {
    marginHorizontal: 6,
    borderRadius: 20,
    overflow: 'hidden',
  },
  categoryButtonActive: {
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
  },
  categoryGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  categoryText: {
    color: '#c7d2fe',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  categoryTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  skillCard: {
    width: width * 0.45 - 20,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  skillBlur: {
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
  },
  skillIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  skillName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  experienceBadge: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 15,
  },
  experienceText: {
    color: '#c7d2fe',
    fontSize: 12,
    fontWeight: '600',
  },
  progressContainer: {
    width: '100%',
  },
  progressLabel: {
    color: '#c7d2fe',
    fontSize: 12,
    marginBottom: 6,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 6,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressPercentage: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'right',
  },
  statsCard: {
    borderRadius: 25,
    overflow: 'hidden',
    marginTop: 20,
  },
  statsBlur: {
    padding: 25,
    borderRadius: 25,
  },
  statsTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  statLabel: {
    color: '#c7d2fe',
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBlur: {
    width: width * 0.9,
    maxHeight: height * 0.8,
    borderRadius: 30,
    overflow: 'hidden',
  },
  modalContent: {
    padding: 30,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  modalIconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  },
  modalTitleContainer: {
    flex: 1,
  },
  modalTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  modalExperience: {
    color: '#c7d2fe',
    fontSize: 14,
  },
  modalDescription: {
    color: '#d1d5db',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 25,
  },
  modalSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  modalProgressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  modalProgressFill: {
    height: '100%',
    borderRadius: 4,
  },
  proficiencyText: {
    color: '#c7d2fe',
    fontSize: 14,
    textAlign: 'right',
  },
  projectItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  projectText: {
    color: '#d1d5db',
    fontSize: 15,
    marginLeft: 10,
  },
  closeButton: {
    borderRadius: 20,
    overflow: 'hidden',
    marginTop: 10,
  },
  closeButtonGradient: {
    paddingVertical: 15,
    alignItems: 'center',
    borderRadius: 20,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});