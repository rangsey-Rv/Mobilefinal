// app/ReviewNote.tsx

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
// 1. FIXED PATH: Assumes the file is now in 'app/' and 'context/' is a sibling folder
import { useTheme } from '../context/ThemeContext'; 
import { Ionicons } from '@expo/vector-icons';

// Sample data structure for a Note Card
interface NoteData {
    id: string;
    course: string;
    title: string;
    date: string;
    summary: string;
}

const sampleNotes: NoteData[] = [
    { id: '1', course: 'Intro to AI', title: 'Introduction to AI', date: '08/10/2025', summary: 'AI stands for Artificial Intelligence. The usage of AI is now really popular.' },
    { id: '2', course: 'Intro to AI', title: 'Introduction to AI', date: '08/10/2025', summary: 'AI stands for Artificial Intelligence. The usage of AI is now really popular.' },
    { id: '3', course: 'Intro to AI', title: 'Introduction to AI', date: '08/10/2025', summary: 'AI stands for Artificial Intelligence. The usage of AI is now really popular.' },
    { id: '4', course: 'Intro to AI', title: 'Introduction to AI', date: '09/10/2025', summary: 'AI stands for Artificial Intelligence. The usage of AI is now really popular.' },
    { id: '5', course: 'Intro to AI', title: 'Introduction to AI', date: '09/10/2025', summary: 'AI stands for Artificial Intelligence. The usage of AI is now really popular.' },
];

// Define constants needed for layout, placed here for cleaner code execution
const SPACING = 16; 
const CARD_SIZE = 70;

const NoteCard: React.FC<{ note: NoteData; onPress: () => void }> = ({ note, onPress }) => {
    const { theme } = useTheme();
    return (
        <TouchableOpacity 
            style={[styles.noteCard, { backgroundColor: theme.colors.card }]}
            onPress={onPress}
        >
            <Text style={styles.noteCardTitle}>{note.title}</Text>
            <Text style={styles.noteCardDate}>{note.date}</Text>
            <Text style={styles.noteCardSummary} numberOfLines={2}>
                {note.summary}
            </Text>
        </TouchableOpacity>
    );
};

const ReviewNoteScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const { theme } = useTheme();

    const goToNoteDetail = (note: NoteData) => {
        // Navigate to the Note Detail screen (you should create a file app/NoteDetail.tsx)
        navigation.navigate('NoteDetail', { noteId: note.id, noteTitle: note.title });
    };
    
    const handleBack = () => {
        // This leads back to the previous screen (likely Homescreen)
        navigation.goBack();
    };

    // Filter to get unique courses for "My Courses" section
    const uniqueCourses = [...new Set(sampleNotes.map(note => note.course))].slice(0, 4);

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={handleBack}>
                        <Ionicons name="chevron-back" size={30} color={theme.colors.text} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Review Note</Text>
                    <View style={{ width: 30 }} /> 
                </View>

                {/* My Courses Section (Similar to Home screen) */}
                <View style={styles.courseSection}>
                    <Text style={styles.courseSectionTitle}>My Courses</Text>
                    <Text style={styles.courseSectionSubtitle}>Total {uniqueCourses.length} courses</Text>
                    <View style={styles.courseChipsContainer}>
                        {uniqueCourses.map((course, index) => (
                            <View key={index} style={[styles.courseChip, { backgroundColor: theme.colors.primary }]}>
                                <Text style={styles.courseChipText}>{course}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Latest Note Section */}
                <View style={styles.latestNoteSection}>
                    <Text style={styles.latestNoteTitle}>Latest Note</Text>
                    {sampleNotes.map((note) => (
                        <NoteCard 
                            key={note.id} 
                            note={note} 
                            onPress={() => goToNoteDetail(note)} 
                        />
                    ))}
                </View>
                
            </ScrollView>
        </View>
    );
};

// Removed the duplicate SPACING and CARD_SIZE definitions here
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: SPACING,
        paddingTop: 50, 
        paddingBottom: 20,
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
    
    // Courses
    courseSection: {
        marginBottom: 30,
    },
    courseSectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFF',
    },
    courseSectionSubtitle: {
        fontSize: 14,
        color: '#D1D1D1',
        marginBottom: 10,
    },
    courseChipsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'flex-start',
    },
    courseChip: {
        width: CARD_SIZE,
        height: CARD_SIZE, 
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
        marginTop: 5,
    },
    courseChipText: {
        color: '#FFF',
        fontWeight: '600',
        textAlign: 'center',
        padding: 5,
        fontSize: 12,
    },

    // Notes List
    latestNoteSection: {
        marginBottom: 20,
    },
    latestNoteTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFF',
        marginBottom: 10,
    },
    noteCard: {
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
    },
    noteCardTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#FFF',
    },
    noteCardDate: {
        fontSize: 12,
        color: '#D1D1D1',
        alignSelf: 'flex-end',
        position: 'absolute',
        top: 15,
        right: 15,
    },
    noteCardSummary: {
        fontSize: 14,
        color: '#D1D1D1',
        marginTop: 5,
    },
});

export default ReviewNoteScreen;