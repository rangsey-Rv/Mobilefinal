// app/(tabs)/Homescreen.tsx

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

const { width } = Dimensions.get('window');

// 💡 ADD THIS LINE: Define the SPACING variable
const SPACING = 16; 
// 💡 Add another variable needed for card layout in Homescreen
const CARD_WIDTH = (width - SPACING * 3) / 2; // For 2 courses per row

// ... rest of the component code (CourseCard, FeatureButton, Homescreen)
// ... rest of the component code

const CourseCard: React.FC<{ title: string; color?: string }> = ({ title, color }) => {
  const { theme } = useTheme();
  return (
    <TouchableOpacity style={[styles.courseCard, { backgroundColor: color || theme.colors.primary }]}>
      <Ionicons name="close-circle" size={20} color="white" style={styles.courseCardIcon} />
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

const Homescreen: React.FC = () => {
  const { theme } = useTheme();

  // Navigation handlers using Expo Router
  const goToGenerate = () => router.push('/AI');
  const goToQuizTime = () => router.push('/Quiz');
  const goToCreateNote = () => router.push('/Note');
  const goToReview = () => router.push('/ReviewNote'); 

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
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>My Courses</Text>
              <Text style={styles.sectionSubtitle}>Total: 4 courses</Text>
            </View>
            <TouchableOpacity>
              <Ionicons name="create-outline" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
          <View style={styles.coursesGrid}>
            <CourseCard title="Intro to AI" color="#E75AB7" />
            <CourseCard title="Intro to AI" color="#6FDB6F" />
            <CourseCard title="Intro to AI" color="#7E69C7" />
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
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#7E69C7',
    marginRight: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  welcomeText: {
    fontSize: 17,
    color: '#FFF',
    fontWeight: '400',
  },
  featuresSection: {
    marginBottom: 30,
  },
  featureButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: 15,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featureIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTextContainer: {
    flex: 1,
    marginLeft: 15,
  },
  featureTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 4,
  },
  letGoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(126, 105, 199, 0.8)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  letGoText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '600',
    marginRight: 4,
  },
  section: {
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: '#A1A1A1',
  },
  coursesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  courseCard: {
    width: CARD_WIDTH,
    height: CARD_WIDTH * 0.85, 
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING,
    position: 'relative',
  },
  courseCardIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  courseText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 15,
    textAlign: 'center',
    padding: 10,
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
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#7E69C7',
  },
  deadlineTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 4,
  },
  deadlineSubtitle: {
    fontSize: 13,
    color: '#A1A1A1',
    marginBottom: 8,
  },
  dueDate: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFF',
  }
});

export default Homescreen;