// app/Note.tsx (Assuming this is the note creation screen)

import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext'; 
import { Ionicons } from '@expo/vector-icons';
import CustomButton from '../components/CustomButton';

const NoteCreationScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { theme } = useTheme();
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('Intro to AI'); // Placeholder for course selection

  const handleSaveNote = () => {
    console.log('Saving Note:', { title: noteTitle, content: noteContent, course: selectedCourse });
    // Logic for saving the note (API call, state update)
    navigation.goBack(); 
  };
  
  const handleBack = () => {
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
          <Text style={styles.headerTitle}>Create New Note</Text>
          <TouchableOpacity onPress={() => console.log('Settings')}>
            <Ionicons name="ellipsis-vertical" size={24} color={theme.colors.text} />
          </TouchableOpacity>
        </View>

        {/* Title Input */}
        <TextInput
          style={[styles.titleInput, { 
            backgroundColor: theme.colors.card, 
            color: theme.colors.text 
          }]}
          placeholder="Note Title (e.g., Chapter 1 Summary)"
          placeholderTextColor={theme.colors.subText}
          value={noteTitle}
          onChangeText={setNoteTitle}
        />

        {/* Course/Metadata Section */}
        <View style={[styles.metaSection, { backgroundColor: theme.colors.card }]}>
            <Text style={styles.metaLabel}>Course:</Text>
            <TouchableOpacity style={styles.courseSelect}>
                <Text style={styles.courseText}>{selectedCourse}</Text>
                <Ionicons name="chevron-down" size={16} color={theme.colors.text} />
            </TouchableOpacity>
        </View>

        {/* Content Input Area */}
        <TextInput
          style={[styles.contentInput, { 
            backgroundColor: theme.colors.inputBg, 
            color: theme.colors.text 
          }]}
          placeholder="Start typing your lesson notes here..."
          placeholderTextColor={theme.colors.subText}
          multiline
          value={noteContent}
          onChangeText={setNoteContent}
        />
        
        {/* Save Button */}
        <CustomButton 
          title="Save Note" 
          onPress={handleSaveNote} 
          style={styles.saveButton}
          disabled={!noteTitle.trim() || !noteContent.trim()}
        />

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const SPACING = 16;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING,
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
  titleInput: {
    height: 50,
    paddingHorizontal: 15,
    borderRadius: 8,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  metaSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  metaLabel: {
    fontSize: 16,
    color: '#D1D1D1',
  },
  courseSelect: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  courseText: {
    fontSize: 16,
    color: '#FFF',
    marginRight: 5,
    fontWeight: '500',
  },
  contentInput: {
    flex: 1, // Allows the input to grow and take remaining space
    minHeight: 300,
    padding: 15,
    borderRadius: 8,
    fontSize: 16,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
  saveButton: {
    marginBottom: 10,
  }
});

export default NoteCreationScreen;