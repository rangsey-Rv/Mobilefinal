// app/JoinQuiz.tsx

import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Dimensions } from 'react-native';
// Corrected Path: Go up one level (out of 'app'), then into 'context'
import { useTheme } from '../context/ThemeContext'; 
import { Ionicons } from '@expo/vector-icons';
// Corrected Path: Go up one level (out of 'app'), then into 'components'
import CustomButton from '../components/CustomButton'; 

const { width } = Dimensions.get('window');

// Define constants needed for layout
const SPACING = 16; 


const JoinQuiz: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme } = useTheme();
  const [gamePin, setGamePin] = useState('');

  const handleEnter = () => {
    console.log('Entering quiz with PIN:', gamePin);
    // Logic to join the quiz
  };
  
  const handleBack = () => {
    // This will lead back to the previous screen in the stack (e.g., Homescreen or Quiz.tsx)
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack}>
          <Ionicons name="chevron-back" size={30} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Join Quiz!!</Text>
        <View style={{ width: 30 }} /> 
      </View>

      <View style={styles.content}>
        <CustomButton 
          title="Game Pin" 
          onPress={() => {}} 
          variant="secondary"
          style={styles.gamePinButton}
          textStyle={{ fontSize: 18 }}
        />

        <TextInput
          style={[styles.input, { 
            backgroundColor: theme.colors.card, 
            color: theme.colors.text,
            borderColor: theme.colors.primary,
          }]}
          placeholder="Enter"
          placeholderTextColor={theme.colors.subText}
          keyboardType="numeric"
          value={gamePin}
          onChangeText={setGamePin}
          maxLength={6} // Typical PIN length
        />
        
        <CustomButton 
          title="Enter" 
          onPress={handleEnter} 
          style={styles.enterButton}
          disabled={gamePin.length < 4}
        />
      </View>

    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACING,
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 50,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFF',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  gamePinButton: {
    width: width * 0.4, 
    alignSelf: 'center',
    marginBottom: 30,
    marginTop: 50, 
  },
  input: {
    width: '100%',
    height: 55,
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    borderWidth: 1,
  },
  enterButton: {
    width: '100%',
    marginTop: 30,
  }
});

// FIX: Export the correct component name
export default JoinQuiz;