// app/Quiz.tsx

import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useTheme } from '../context/ThemeContext'; // 1. FIXED PATH (Out of 'app' to 'context')
import { Ionicons } from '@expo/vector-icons';
import CustomButton from '../components/CustomButton'; // FIXED PATH (Out of 'app' to 'components')

// Define constants needed for layout 
const { width } = Dimensions.get('window');
const SPACING = 16; // 2. FIXED: Define SPACING variable

const QuizScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme } = useTheme();
  const [textInput, setTextInput] = useState('');

  const handleQuiz = () => {
    // Logic for generating quiz questions
    console.log('Generate Quiz for:', textInput);
    // You would typically navigate to a Quiz loading/results screen here
  };

  const handleRandomQuestion = () => {
    // Logic for getting a random question
    console.log('Requesting Random Question');
  };
  
  const handleBack = () => {
    // This correctly navigates back to the previous screen (likely Homescreen in this flow)
    navigation.goBack(); 
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack}>
            <Ionicons name="chevron-back" size={30} color={theme.colors.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>What can I help you?</Text>
          <View style={{ width: 30 }} /> {/* Spacer for alignment */}
        </View>

        {/* Text Input Area */}
        <View style={styles.inputSection}>
          <TextInput
            style={[styles.textInput, { 
              backgroundColor: theme.colors.inputBg, 
              color: theme.colors.text 
            }]}
            placeholder="Type here..."
            placeholderTextColor={theme.colors.subText}
            multiline
            value={textInput}
            onChangeText={setTextInput}
          />
          <View style={styles.inputToolbar}>
            <View style={styles.toolbarLeft}>
              <Ionicons name="add-circle-outline" size={24} color={theme.colors.subText} style={styles.iconMargin} />
              <Ionicons name="image-outline" size={24} color={theme.colors.subText} style={styles.iconMargin} />
              <Ionicons name="folder-open-outline" size={24} color={theme.colors.subText} />
            </View>
            <TouchableOpacity onPress={() => console.log('Send')}>
              <Ionicons name="send" size={24} color={theme.colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Buttons */}
        <CustomButton 
          title="Quiz" 
          onPress={handleQuiz} 
          style={styles.quizButton}
          disabled={!textInput.trim()}
        />

        <CustomButton 
          title="Random Question" 
          onPress={handleRandomQuestion} 
          variant="secondary"
          style={styles.randomButton}
        />

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

// Removed SPACING definition from here since it's now defined above
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING, // This now references the defined constant
    paddingTop: 50, 
    paddingBottom: 20,
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFF',
  },
  inputSection: {
    marginBottom: 40,
    borderRadius: 10,
    overflow: 'hidden',
  },
  textInput: {
    minHeight: 150,
    padding: 15,
    fontSize: 16,
    textAlignVertical: 'top',
  },
  inputToolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    // Note: The toolbar background should match the input background in the UI
    backgroundColor: '#4A4363', 
    borderTopWidth: 1,
    borderTopColor: '#5B41A0',
  },
  toolbarLeft: {
    flexDirection: 'row',
  },
  iconMargin: {
    marginRight: 15,
  },
  quizButton: {
    marginBottom: 10,
  },
  randomButton: {
    // No extra style needed, CustomButton handles spacing/styling
  }
});

export default QuizScreen;