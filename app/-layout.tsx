// app/_layout.tsx

import { Stack } from 'expo-router'; 
// CRITICAL: Ensure this path is correct. 
// If your 'context' folder is a sibling of your 'app' folder:
import { ThemeProvider } from '../context/ThemeContext'; 

// --- OR ---

// If your 'context' folder is INSIDE your 'app' folder:
// import { ThemeProvider } from './context/ThemeContext'; 


const RootLayout = () => {
  return (
    // The entire app MUST be wrapped here
    <ThemeProvider> 
      <RootLayoutNav />
    </ThemeProvider>
  );
};

function RootLayoutNav() {
  return (
    <Stack>
      {/* The rest of your stack setup... */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="Quiz" options={{ headerShown: false }} />
      <Stack.Screen name="Note" options={{ headerShown: false }} />
      <Stack.Screen name="ReviewNote" options={{ headerShown: false }} />
      <Stack.Screen name="JoinQuiz" options={{ headerShown: false, presentation: 'modal' }}/>
      <Stack.Screen name="NoteDetail" options={{ headerShown: false }} />
    </Stack>
  );
}

export default RootLayout;