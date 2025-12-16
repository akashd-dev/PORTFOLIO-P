import React, { useRef, useState } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Linking, 
  Dimensions,
  TextInput,
  ScrollView,
  Animated,
  KeyboardAvoidingView,
  Platform,
  Alert
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import * as Animatable from "react-native-animatable";
import Ionicons from "react-native-vector-icons/Ionicons";
import { BlurView } from "expo-blur";
import * as Clipboard from 'expo-clipboard';

const { width, height } = Dimensions.get("window");

export default function ContactScreen() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const contacts = [
    { 
      type: "Email", 
      icon: "mail-outline", 
      value: "hello@akash.dev", 
      link: "mailto:papuakash146@gmail.com",
      color: "#EA4335",
      description: "For business inquiries and collaborations"
    },
    { 
      type: "GitHub", 
      icon: "logo-github", 
      value: "@akashdev", 
      link: "https://github.com/papuakash146-debug",
      color: "#333333",
      description: "Check out my open-source projects"
    },
    { 
      type: "Phone", 
      icon: "call-outline", 
      value: "+91 7899530XXX", 
      link: "tel:+919876543210",
      color: "#25D366",
      description: "Available for urgent matters"
    },
    { 
      type: "LinkedIn", 
      icon: "logo-linkedin", 
      value: "akash-dev", 
      link: "https://linkedin.com/in/akash-dev",
      color: "#0077B5",
      description: "Let's connect professionally"
    },
    { 
      type: "Location", 
      icon: "location-outline", 
      value: "Sakaleshapur, Karnataka, India", 
      link: "https://maps.google.com/?q=sakaleshpur",
      color: "#FF6B6B",
      description: "Based in Malnad of Karnataka"
    },
  ];

  const handleCopy = async (text) => {
    await Clipboard.setStringAsync(text);
    Alert.alert("Copied!", `${text} copied to clipboard`);
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }
    
    setIsSubmitting(true);
    
    // Animation effect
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

    // Simulate API call
    setTimeout(() => {
      Alert.alert(
        "Message Sent!",
        "Thank you for reaching out. I'll get back to you soon.",
        [{ text: "OK", onPress: () => {
          setFormData({ name: "", email: "", message: "" });
          setIsSubmitting(false);
        }}]
      );
    }, 1500);
  };

  // Start pulsing animation
  React.useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <LinearGradient
      colors={["#0f0c29", "#1e1b4b", "#312e81"]}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header */}
          <Animatable.View animation="fadeInDown" style={styles.header}>
            <Text style={styles.title}>Get In Touch</Text>
            <Text style={styles.subtitle}>
              Excited to build, learn, and grow with new opportunities.
            </Text>
          </Animatable.View>

          {/* Contact Form */}
          <Animatable.View animation="fadeInUp" delay={300} style={styles.formCard}>
            <BlurView intensity={80} tint="dark" style={styles.blurCard}>
              <Text style={styles.formTitle}>Send a Message</Text>
              
              <View style={styles.inputGroup}>
                <View style={styles.inputContainer}>
                  <Ionicons name="person-outline" size={20} color="#6366f1" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Your Name"
                    placeholderTextColor="#94a3b8"
                    value={formData.name}
                    onChangeText={(text) => setFormData({...formData, name: text})}
                  />
                </View>
                
                <View style={styles.inputContainer}>
                  <Ionicons name="mail-outline" size={20} color="#6366f1" style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Your Email"
                    placeholderTextColor="#94a3b8"
                    value={formData.email}
                    onChangeText={(text) => setFormData({...formData, email: text})}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
                
                <View style={styles.inputContainer}>
                  <Ionicons name="chatbubble-outline" size={20} color="#6366f1" style={styles.inputIcon} />
                  <TextInput
                    style={[styles.input, styles.messageInput]}
                    placeholder="Your Message"
                    placeholderTextColor="#94a3b8"
                    value={formData.message}
                    onChangeText={(text) => setFormData({...formData, message: text})}
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                  />
                </View>
              </View>

              <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <TouchableOpacity
                  style={[
                    styles.submitButton,
                    isSubmitting && styles.submitButtonDisabled
                  ]}
                  onPress={handleSubmit}
                  disabled={isSubmitting}
                >
                  <LinearGradient
                    colors={isSubmitting ? ["#94a3b8", "#64748b"] : ["#6366f1", "#8B5CF6"]}
                    style={styles.submitGradient}
                  >
                    {isSubmitting ? (
                      <View style={styles.loadingContainer}>
                        <Ionicons name="refresh" size={20} color="#fff" style={styles.loadingIcon} />
                        <Text style={styles.submitText}>Sending...</Text>
                      </View>
                    ) : (
                      <>
                        <Ionicons name="paper-plane-outline" size={20} color="#fff" />
                        <Text style={styles.submitText}>Send Message</Text>
                      </>
                    )}
                  </LinearGradient>
                </TouchableOpacity>
              </Animated.View>
            </BlurView>
          </Animatable.View>

          {/* Contact Methods Grid */}
          <Animatable.View animation="fadeInUp" delay={500} style={styles.contactsSection}>
            <Text style={styles.sectionTitle}>Connect With Me</Text>
            <Text style={styles.sectionSubtitle}>Choose your preferred way to reach out</Text>
            
            <View style={styles.contactsGrid}>
              {contacts.map((contact, index) => (
                <Animatable.View
                  key={contact.type}
                  animation="zoomIn"
                  delay={600 + index * 100}
                  style={styles.contactCardWrapper}
                >
                  <BlurView intensity={80} tint="dark" style={styles.contactBlur}>
                    <View style={styles.contactHeader}>
                      <LinearGradient
                        colors={[`${contact.color}40`, `${contact.color}20`]}
                        style={styles.contactIconContainer}
                      >
                        <Ionicons name={contact.icon} size={28} color={contact.color} />
                      </LinearGradient>
                      <Text style={styles.contactType}>{contact.type}</Text>
                    </View>
                    
                    <TouchableOpacity 
                      onPress={() => Linking.openURL(contact.link)}
                      activeOpacity={0.7}
                    >
                      <Text style={styles.contactValue}>{contact.value}</Text>
                    </TouchableOpacity>
                    
                    <Text style={styles.contactDescription}>{contact.description}</Text>
                    
                    <View style={styles.contactActions}>
                      <TouchableOpacity 
                        style={styles.actionButton}
                        onPress={() => Linking.openURL(contact.link)}
                      >
                        <LinearGradient
                          colors={[contact.color, `${contact.color}80`]}
                          style={styles.actionGradient}
                        >
                          <Ionicons 
                            name={contact.type === "Email" ? "mail" : 
                                  contact.type === "Phone" ? "call" : "open-outline"} 
                            size={16} 
                            color="#fff" 
                          />
                        </LinearGradient>
                      </TouchableOpacity>
                      
                      <TouchableOpacity 
                        style={styles.actionButton}
                        onPress={() => handleCopy(contact.value)}
                      >
                        <LinearGradient
                          colors={["#94a3b8", "#64748b"]}
                          style={styles.actionGradient}
                        >
                          <Ionicons name="copy-outline" size={16} color="#fff" />
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                  </BlurView>
                </Animatable.View>
              ))}
            </View>
          </Animatable.View>

          {/* Quick Response */}
          <Animatable.View animation="fadeInUp" delay={1200} style={styles.responseCard}>
            <BlurView intensity={90} tint="dark" style={styles.responseBlur}>
              <View style={styles.responseHeader}>
                <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
                  <LinearGradient
                    colors={["#10B981", "#34D399"]}
                    style={styles.responseIconContainer}
                  >
                    <Ionicons name="time-outline" size={32} color="#fff" />
                  </LinearGradient>
                </Animated.View>
                <View style={styles.responseInfo}>
                  <Text style={styles.responseTitle}>Quick Response Time</Text>
                  <Text style={styles.responseSubtitle}>Typically replies within 24 hours</Text>
                </View>
              </View>
              <View style={styles.responseStats}>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>1</Text>
                  <Text style={styles.statLabel}>Hours Avg. </Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>100%</Text>
                  <Text style={styles.statLabel}>Response Rate </Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>24/7</Text>
                  <Text style={styles.statLabel}>Available </Text>
                </View>
              </View>
            </BlurView>
          </Animatable.View>

          {/* Footer CTA */}
          <Animatable.View animation="fadeIn" delay={1500} style={styles.footer}>
            <Text style={styles.footerText}>
              Looking forward to hearing from you!
            </Text>
            <Text style={styles.footerSubtext}>
              Let's create something extraordinary together ✨ 
            </Text>
          </Animatable.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 100,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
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
    letterSpacing: 0.5,
  },
  formCard: {
    borderRadius: 25,
    overflow: 'hidden',
    marginBottom: 30,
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
  formTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputGroup: {
    gap: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 15,
    paddingHorizontal: 16,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    paddingVertical: 16,
  },
  messageInput: {
    minHeight: 120,
    paddingTop: 16,
  },
  submitButton: {
    borderRadius: 20,
    overflow: 'hidden',
    marginTop: 20,
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitGradient: {
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    flexDirection: 'row',
    gap: 10,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  loadingIcon: {
    transform: [{ rotate: '360deg' }],
  },
  submitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  contactsSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 16,
    color: '#c7d2fe',
    marginBottom: 25,
  },
  contactsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  contactCardWrapper: {
    width: width * 0.45 - 20,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 8,
  },
  contactBlur: {
    padding: 20,
    borderRadius: 20,
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  contactIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  contactType: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  contactValue: {
    fontSize: 16,
    color: '#c7d2fe',
    marginBottom: 8,
    fontWeight: '600',
  },
  contactDescription: {
    fontSize: 12,
    color: '#94a3b8',
    marginBottom: 15,
    lineHeight: 16,
  },
  contactActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    borderRadius: 12,
    overflow: 'hidden',
    width: '48%',
  },
  actionGradient: {
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  responseCard: {
    borderRadius: 25,
    overflow: 'hidden',
    marginBottom: 30,
  },
  responseBlur: {
    padding: 25,
    borderRadius: 25,
  },
  responseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  responseIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  },
  responseInfo: {
    flex: 1,
  },
  responseTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  responseSubtitle: {
    fontSize: 14,
    color: '#c7d2fe',
  },
  responseStats: {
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#c7d2fe',
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  footerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  footerSubtext: {
    fontSize: 16,
    color: '#c7d2fe',
    textAlign: 'center',
  },
});