// app/(tabs)/Homescreen.tsx (or app/Homescreen.tsx if you moved it)

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
// Note: Use the corrected path for useTheme here (e.g., '../context/ThemeContext' or '../../context/ThemeContext')
import { useTheme } from '../context/ThemeContext'; 
import { Ionicons } from '@expo/vector-icons'; 

const { width } = Dimensions.get('window');

// 💡 ADD THIS LINE: Define the SPACING variable
const SPACING = 16; 
// 💡 Add another variable needed for card layout in Homescreen
const CARD_WIDTH = (width - SPACING * 3) / 2; // For 2 courses per row

// ... rest of the component code (CourseCard, FeatureButton, Homescreen)
// ... rest of the component code

const CourseCard: React.FC<{ title: string }> = ({ title }) => {
  const { theme } = useTheme();
  return (
    <TouchableOpacity style={[styles.courseCard, { backgroundColor: theme.colors.primary }]}>
      <Text style={styles.courseText}>{title}</Text>
    </TouchableOpacity>
  );
};

const FeatureButton: React.FC<{ title: string; subtitle: string; icon: keyof typeof Ionicons.glyphMap; onPress: () => void }> = ({ title, subtitle, icon, onPress }) => {
  const { theme } = useTheme();
  return (
    <TouchableOpacity style={[styles.featureButton, { backgroundColor: theme.colors.card }]} onPress={onPress}>
      <View style={styles.featureIconContainer}>
        {/* Placeholder for actual icon/image */}
        <Ionicons name={icon} size={28} color={theme.colors.text} /> 
      </View>
      <View style={styles.featureTextContainer}>
        <Text style={styles.featureTitle}>{title}</Text>
        <TouchableOpacity onPress={onPress} style={styles.letGoButton}>
          <Text style={styles.letGoText}>{subtitle}</Text>
          <Ionicons name="arrow-forward-outline" size={14} color={theme.colors.text} />
        </TouchableOpacity>
      </View>
      <Ionicons name="ellipsis-vertical" size={20} color={theme.colors.subText} />
    </TouchableOpacity>
  );
};

const Homescreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme } = useTheme();

  // Navigation handlers (to be connected to actual screens/stacks)
  const goToGenerate = () => navigation.navigate('Quiz', { screen: 'GenerateQuestion' });
  const goToQuizTime = () => navigation.navigate('Quiz');
  const goToCreateNote = () => navigation.navigate('Note'); // Assuming 'Note' is the creation screen
  const goToReview = () => navigation.navigate('Review'); 

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            {/*  - Placeholder for Avatar */}
            <View style={styles.avatarPlaceholder} /> 
            <Text style={styles.welcomeText}>Welcome, **Student!**</Text>
          </View>
          <Ionicons name="notifications-outline" size={24} color={theme.colors.text} />
        </View>

        {/* Feature Buttons Section */}
        <View style={styles.featuresSection}>
          <FeatureButton 
            title="Generate with AI" 
            subtitle="let's go" 
            icon="bulb-outline" 
            onPress={goToGenerate} 
          />
          <FeatureButton 
            title="Quiz Time" 
            subtitle="let's go" 
            icon="timer-outline" 
            onPress={goToQuizTime} 
          />
          <FeatureButton 
            title="Create Note" 
            subtitle="+ create" 
            icon="create-outline" 
            onPress={goToCreateNote} 
          />
          <FeatureButton 
            title="Review Note" 
            subtitle="+ review" 
            icon="book-outline" 
            onPress={goToReview} 
          />
        </View>

        {/* My Courses Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Courses</Text>
          <Text style={styles.sectionSubtitle}>Total 4 courses</Text>
          <View style={styles.coursesGrid}>
            <CourseCard title="Intro to AI" />
            <CourseCard title="Intro to AI" />
            <CourseCard title="Intro to AI" />
            <CourseCard title="Intro to AI" />
          </View>
          <TouchableOpacity style={styles.addCourseButton}>
            <Text style={styles.addCourseText}>+ join new course</Text>
          </TouchableOpacity>
        </View>
        
        {/* Upcoming Deadlines Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upcoming Deadlines</Text>
          <View style={[styles.deadlineCard, { backgroundColor: theme.colors.card }]}>
            <Text style={styles.deadlineTitle}>Essay on Newton's Law</Text>
            <Text style={styles.deadlineSubtitle}>11:59 pm</Text>
            <Text style={styles.dueDate}>Due Date: **21/09/2025**</Text>
          </View>
          <View style={[styles.deadlineCard, { backgroundColor: theme.colors.card }]}>
            <Text style={styles.deadlineTitle}>Quiz on Data Structure</Text>
            <Text style={styles.deadlineSubtitle}>11:59 pm</Text>
            <Text style={styles.dueDate}>Due Date: **21/09/2025**</Text>
          </View>
        </View>

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING,
    paddingTop: 50, // Adjust for status bar/notch
    paddingBottom: 100, // Space for the tab bar
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#7E69C7', // Placeholder color
    marginRight: 10,
  },
  welcomeText: {
    fontSize: 18,
    color: '#FFF',
    fontWeight: '300',
  },
  featuresSection: {
    marginBottom: 30,
  },
  featureButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  featureIconContainer: {
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTextContainer: {
    flex: 1,
    marginLeft: 15,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
  letGoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  letGoText: {
    color: '#FFF',
    fontSize: 14,
    marginRight: 5,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#D1D1D1',
    marginBottom: 10,
  },
  coursesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  courseCard: {
    width: CARD_WIDTH,
    height: CARD_WIDTH * 0.7, 
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING,
  },
  courseText: {
    color: '#FFF',
    fontWeight: '600',
    textAlign: 'center',
    padding: 5,
  },
  addCourseButton: {
    alignItems: 'center',
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#7E69C7',
    borderRadius: 8,
    borderStyle: 'dashed',
  },
  addCourseText: {
    color: '#7E69C7',
    fontWeight: '600',
  },
  deadlineCard: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  deadlineTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
  },
  deadlineSubtitle: {
    fontSize: 14,
    color: '#D1D1D1',
    marginTop: 2,
  },
  dueDate: {
    fontSize: 14,
    color: '#FFF',
    marginTop: 5,
  }
});

export default Homescreen;