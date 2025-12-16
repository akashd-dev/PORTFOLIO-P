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
  Pressable,
  Image,
  Linking
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import * as Animatable from "react-native-animatable";
import Ionicons from "react-native-vector-icons/Ionicons";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import { BlurView } from "expo-blur";

const { width, height } = Dimensions.get("window");

export default function ProjectsScreen() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const scrollY = useRef(new Animated.Value(0)).current;

  const categories = [
    { id: "all", name: "All Projects", icon: "apps", count: 6 },
    { id: "web", name: "Web Apps", icon: "desktop", count: 4 },
    { id: "mobile", name: "Mobile Apps", icon: "phone-portrait", count: 2 },
  ];

  const projects = [
    {
      id: 1,
      title: "Result Management System",
      category: "web",
      description: "A comprehensive platform for managing student results, grades, and academic performance with real-time analytics.",
      longDescription: "Developed a full-stack solution for educational institutions to manage student results efficiently. The system includes features like automated grade calculation, performance analytics, report generation, and secure data management.",
      technologies: ["React", "Node.js", "MongoDB", "Express", "Chart.js"],
      icon: "document-text-outline",
      color: "#6366f1",
      github: "https://github.com/yourusername/result-system",
      live: "https://result-system-demo.com",
      features: [
        "Real-time grade calculation",
        "Performance analytics dashboard",
        "PDF report generation",
        "Role-based access control",
        "Data export capabilities"
      ],
      status: "Completed"
    },
    {
      id: 2,
      title: "Quiz Application",
      category: "mobile",
      description: "Interactive quiz platform with multiple question types, timer, and instant scoring system.",
      longDescription: "Built an engaging quiz application that supports multiple question types including MCQ, true/false, and image-based questions. Features include timed quizzes, leaderboards, and progress tracking.",
      technologies: ["React","Firebase"],
      icon: "help-circle-outline",
      color: "#10B981",
      github: "https://github.com/yourusername/quiz-app",
      live: "https://quiz-app-demo.com",
      features: [
        "Multiple question types",
        "Timer and score tracking",
        "Leaderboard system",
        "Responsive design",
        "Offline capability"
      ],
      status: "In Progress"
    },
    {
      id: 3,
      title: "Attendance Management System",
      category: "web",
      description: "Mobile application for tracking attendance using QR codes and facial recognition.",
      longDescription: "Developed a cross-platform mobile app for attendance management using QR code scanning and facial recognition technology. Includes features like location tracking, automatic notifications, and detailed reports.",
      technologies: ["React", "Node.js", "MongoDB"],
      icon: "checkmark-done-outline",
      color: "#3B82F6",
      github: "https://github.com/yourusername/attendance-app",
      live: null,
      features: [
        "Location-based tracking",
        "Push notifications",
        "Offline sync"
      ],
      status: "In Progress"
    },
    {
  id: 4,
  title: "E-Commerce Platform",
  category: "web",
  description: "A dynamic online shopping platform for browsing products, managing cart, and completing secure transactions.",
  longDescription: "Developed a full-stack e-commerce platform with features like product catalog, shopping cart, user authentication, payment integration, and order tracking. The system is designed to provide a seamless shopping experience with responsive UI and secure backend management.",
  technologies: ["Html", "Css", "Javascript"],
  icon: "cart-outline",
  color: "#f59e0b",
  github: "https://github.com/yourusername/ecommerce-platform",
  live: "https://ecommerce-demo.com",
  features: [
    "User authentication and profile management",
    "Product catalog with search and filtering",
    "Shopping cart and checkout system",
    "Secure payment gateway integration",
    "Order history and tracking"
  ],
  status: "Completed"
},
{
  id: 5,
  title: "Personal Portfolio Website",
  category: "web",
  description: "My personal portfolio to showcase projects, skills, and experience in a clean, responsive design.",
  longDescription: "Developed a fully responsive personal portfolio website to showcase my skills, projects, and experience. Includes sections like About Me, Skills, Projects, Contact Form, and interactive elements built with modern web technologies.",
  technologies: ["Html","Css" , "Javascript"],
  icon: "person-outline",
  color: "#8B5CF6",
  github: "https://github.com/papuakash146-debug/portfolio",
  live: "https://portfolio-mine-flax.vercel.app/",
  features: [
    "Responsive design for desktop and mobile",
    "Interactive projects section",
    "Skills visualization",
    "Contact form with email integration",
    "Smooth animations and transitions"
  ],
  status: "Live"
},
{
  id: 6,
  title: "Personal Portfolio Mobile App",
  category: "mobile",
  description: "A mobile portfolio app to showcase my projects, skills, and experience on smartphones and tablets.",
  longDescription: "Developed a fully functional mobile portfolio application using Expo and React Native. The app displays my projects, skills, and contact information with smooth animations and responsive layouts. It includes interactive sections, dark/light mode, and seamless navigation for a professional presentation on mobile devices.",
  technologies: ["React Expo"],
  icon: "phone-portrait-outline",
  color: "#0EA5E9",
  github: "https://github.com/yourusername/portfolio-mobile",
  live: "https://expo.dev/@yourusername/portfolio-mobile",
  features: [
    "Responsive mobile layout",
    "Interactive projects and skills section",
    "Smooth animations and transitions",
    "Dark/Light mode support",
    "Contact section with email integration"
  ],
  status: "Live"
}
  ];

  const filteredProjects = activeCategory === "all" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  const headerHeight = scrollY.interpolate({
    inputRange: [0, 200],
    outputRange: [280, 120],
    extrapolate: 'clamp'
  });

  const titleScale = scrollY.interpolate({
    inputRange: [0, 200],
    outputRange: [1, 0.8],
    extrapolate: 'clamp'
  });

  const titleOpacity = scrollY.interpolate({
    inputRange: [0, 150],
    outputRange: [1, 0],
    extrapolate: 'clamp'
  });

  const openProjectDetails = (project) => {
    setSelectedProject(project);
    setModalVisible(true);
  };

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
        
        <Animated.View style={[
          styles.titleContainer,
          { 
            transform: [{ scale: titleScale }],
            opacity: titleOpacity 
          }
        ]}>
          <Text style={styles.title}>My Projects</Text>
          <Text style={styles.subtitle}>Showcasing my best work and innovations</Text>
        </Animated.View>
      </Animated.View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Stats Overview */}
        <Animatable.View animation="fadeInDown" delay={300} style={styles.statsContainer}>
          <BlurView intensity={80} tint="dark" style={styles.statsBlur}>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{projects.length}</Text>
                <Text style={styles.statLabel}>Total Projects </Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>4</Text>
                <Text style={styles.statLabel}>Completed </Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>2</Text>
                <Text style={styles.statLabel}>In Progress </Text>
              </View>
            </View>
          </BlurView>
        </Animatable.View>

        {/* Category Filter */}
        <Animatable.View animation="fadeInUp" delay={500} style={styles.categoriesContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {categories.map((category, index) => (
              <TouchableOpacity
                key={category.id}
                onPress={() => setActiveCategory(category.id)}
                style={styles.categoryButtonWrapper}
              >
                <LinearGradient
                  colors={
                    activeCategory === category.id 
                      ? ["#6366f1", "#8B5CF6"]
                      : ["rgba(255,255,255,0.05)", "rgba(255,255,255,0.02)"]
                  }
                  style={[
                    styles.categoryButton,
                    activeCategory === category.id && styles.categoryButtonActive
                  ]}
                >
                  <Ionicons 
                    name={category.icon} 
                    size={20} 
                    color={activeCategory === category.id ? "#fff" : "#c7d2fe"} 
                  />
                  <Text style={[
                    styles.categoryText,
                    activeCategory === category.id && styles.categoryTextActive
                  ]}>
                    {category.name}
                  </Text>
                  <View style={[
                    styles.categoryCount,
                    activeCategory === category.id && styles.categoryCountActive
                  ]}>
                    <Text style={[
                      styles.categoryCountText,
                      activeCategory === category.id && styles.categoryCountTextActive
                    ]}>
                      {category.count}
                    </Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animatable.View>

        {/* Projects Grid */}
        <Animatable.View animation="fadeInUp" delay={700} style={styles.projectsGrid}>
          {filteredProjects.map((project, index) => (
            <TouchableOpacity
              key={project.id}
              onPress={() => openProjectDetails(project)}
              activeOpacity={0.7}
            >
              <Animatable.View
                animation="zoomIn"
                delay={800 + index * 100}
                style={styles.projectCard}
              >
                <BlurView intensity={80} tint="dark" style={styles.projectBlur}>
                  {/* Project Image/Icon */}
                  <LinearGradient
                    colors={[project.color + "40", project.color + "20"]}
                    style={styles.projectIconContainer}
                  >
                    <Ionicons name={project.icon} size={40} color={project.color} />
                  </LinearGradient>

                  {/* Project Info */}
                  <View style={styles.projectInfo}>
                    <Text style={styles.projectTitle}>{project.title}</Text>
                    <Text style={styles.projectDescription} numberOfLines={2}>
                      {project.description}
                    </Text>
                    
                    {/* Technologies */}
                    <View style={styles.techContainer}>
                      {project.technologies.slice(0, 3).map((tech, techIndex) => (
                        <View key={techIndex} style={styles.techBadge}>
                          <Text style={styles.techText}>{tech}</Text>
                        </View>
                      ))}
                      {project.technologies.length > 3 && (
                        <View style={styles.moreTechBadge}>
                          <Text style={styles.moreTechText}>+{project.technologies.length - 3}</Text>
                        </View>
                      )}
                    </View>

                    {/* Status & Actions */}
                    <View style={styles.projectFooter}>
                      <View style={[
                        styles.statusBadge,
                        { backgroundColor: project.status === "Completed" ? "#10B98120" : "#F59E0B20" }
                      ]}>
                        <View style={[
                          styles.statusDot,
                          { backgroundColor: project.status === "Completed" ? "#10B981" : "#F59E0B" }
                        ]} />
                        <Text style={[
                          styles.statusText,
                          { color: project.status === "Completed" ? "#10B981" : "#F59E0B" }
                        ]}>
                          {project.status}
                        </Text>
                      </View>
                      
                      <View style={styles.actionButtons}>
                        {project.github && (
                          <TouchableOpacity 
                            onPress={() => Linking.openURL(project.github)}
                            style={styles.actionButton}
                          >
                            <Ionicons name="logo-github" size={20} color="#c7d2fe" />
                          </TouchableOpacity>
                        )}
                        {project.live && (
                          <TouchableOpacity 
                            onPress={() => Linking.openURL(project.live)}
                            style={styles.actionButton}
                          >
                            <Ionicons name="open-outline" size={20} color="#c7d2fe" />
                          </TouchableOpacity>
                        )}
                      </View>
                    </View>
                  </View>
                </BlurView>
              </Animatable.View>
            </TouchableOpacity>
          ))}
        </Animatable.View>
      </Animated.ScrollView>

      {/* Project Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
          <BlurView intensity={90} tint="dark" style={styles.modalBlur}>
            <ScrollView 
              style={styles.modalScroll}
              showsVerticalScrollIndicator={false}
            >
              <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
                {selectedProject && (
                  <>
                    <View style={styles.modalHeader}>
                      <LinearGradient
                        colors={[selectedProject.color, selectedProject.color + "80"]}
                        style={styles.modalIconContainer}
                      >
                        <Ionicons name={selectedProject.icon} size={50} color="#fff" />
                      </LinearGradient>
                      <View style={styles.modalTitleContainer}>
                        <Text style={styles.modalTitle}>{selectedProject.title}</Text>
                        <View style={styles.modalCategory}>
                          <Text style={styles.modalCategoryText}>
                            {categories.find(c => c.id === selectedProject.category)?.name}
                          </Text>
                        </View>
                      </View>
                    </View>

                    <Text style={styles.modalDescription}>{selectedProject.longDescription}</Text>

                    {/* Status & Links */}
                    <View style={styles.modalActions}>
                      <View style={[
                        styles.modalStatus,
                        { backgroundColor: selectedProject.status === "Completed" ? "#10B98120" : "#F59E0B20" }
                      ]}>
                        <Text style={[
                          styles.modalStatusText,
                          { color: selectedProject.status === "Completed" ? "#10B981" : "#F59E0B" }
                        ]}>
                          {selectedProject.status}
                        </Text>
                      </View>
                      
                      <View style={styles.modalLinks}>
                        {selectedProject.github && (
                          <TouchableOpacity 
                            style={styles.modalLinkButton}
                            onPress={() => Linking.openURL(selectedProject.github)}
                          >
                            <Ionicons name="logo-github" size={24} color="#fff" />
                            <Text style={styles.modalLinkText}>GitHub</Text>
                          </TouchableOpacity>
                        )}
                        {selectedProject.live && (
                          <TouchableOpacity 
                            style={styles.modalLinkButton}
                            onPress={() => Linking.openURL(selectedProject.live)}
                          >
                            <Ionicons name="open-outline" size={24} color="#fff" />
                            <Text style={styles.modalLinkText}>Live Demo</Text>
                          </TouchableOpacity>
                        )}
                      </View>
                    </View>

                    {/* Technologies */}
                    <View style={styles.modalSection}>
                      <Text style={styles.sectionTitle}>Technologies Used</Text>
                      <View style={styles.technologiesGrid}>
                        {selectedProject.technologies.map((tech, index) => (
                          <LinearGradient
                            key={index}
                            colors={["rgba(99, 102, 241, 0.2)", "rgba(99, 102, 241, 0.1)"]}
                            style={styles.technologyBadge}
                          >
                            <Text style={styles.technologyText}>{tech}</Text>
                          </LinearGradient>
                        ))}
                      </View>
                    </View>

                    {/* Features */}
                    <View style={styles.modalSection}>
                      <Text style={styles.sectionTitle}>Key Features</Text>
                      {selectedProject.features.map((feature, index) => (
                        <View key={index} style={styles.featureItem}>
                          <Ionicons name="checkmark-circle" size={20} color={selectedProject.color} />
                          <Text style={styles.featureText}>{feature}</Text>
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
                        <Text style={styles.closeButtonText}>Close Project</Text>
                      </LinearGradient>
                    </TouchableOpacity>
                  </>
                )}
              </Pressable>
            </ScrollView>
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
  titleContainer: {
    alignItems: 'center',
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
    fontSize: 16,
    color: '#c7d2fe',
    textAlign: 'center',
    letterSpacing: 1,
  },
  scrollContent: {
    paddingTop: 300,
    paddingBottom: 100,
    paddingHorizontal: 15,
  },
  statsContainer: {
    borderRadius: 25,
    overflow: 'hidden',
    marginBottom: 25,
  },
  statsBlur: {
    padding: 20,
    borderRadius: 25,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statCard: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 36,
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
  categoriesContainer: {
    marginBottom: 25,
  },
  categoriesScroll: {
    paddingHorizontal: 10,
  },
  categoryButtonWrapper: {
    marginHorizontal: 6,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  categoryButtonActive: {
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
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
  categoryCount: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginLeft: 8,
  },
  categoryCountActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  categoryCountText: {
    color: '#c7d2fe',
    fontSize: 12,
    fontWeight: 'bold',
  },
  categoryCountTextActive: {
    color: '#fff',
  },
  projectsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  projectCard: {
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
  projectBlur: {
    padding: 20,
    borderRadius: 20,
  },
  projectIconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    alignSelf: 'center',
  },
  projectInfo: {
    flex: 1,
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  projectDescription: {
    color: '#c7d2fe',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 12,
    textAlign: 'center',
  },
  techContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 15,
    gap: 6,
  },
  techBadge: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  techText: {
    color: '#6366f1',
    fontSize: 10,
    fontWeight: '600',
  },
  moreTechBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  moreTechText: {
    color: '#c7d2fe',
    fontSize: 10,
    fontWeight: '600',
  },
  projectFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBlur: {
    width: width * 0.95,
    maxHeight: height * 0.85,
    borderRadius: 30,
    overflow: 'hidden',
  },
  modalScroll: {
    maxHeight: height * 0.85,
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
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  },
  modalTitleContainer: {
    flex: 1,
  },
  modalTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  modalCategory: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  modalCategoryText: {
    color: '#6366f1',
    fontSize: 12,
    fontWeight: '600',
  },
  modalDescription: {
    color: '#d1d5db',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 25,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  modalStatus: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  modalStatusText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  modalLinks: {
    flexDirection: 'row',
    gap: 12,
  },
  modalLinkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 8,
  },
  modalLinkText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  modalSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  technologiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  technologyBadge: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  technologyText: {
    color: '#c7d2fe',
    fontSize: 14,
    fontWeight: '600',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  featureText: {
    color: '#d1d5db',
    fontSize: 15,
    lineHeight: 22,
    marginLeft: 12,
    flex: 1,
  },
  closeButton: {
    borderRadius: 20,
    overflow: 'hidden',
    marginTop: 20,
  },
  closeButtonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 20,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});