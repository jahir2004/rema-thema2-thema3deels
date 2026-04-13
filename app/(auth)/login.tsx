/**
 * Login Screen - Inlogscherm van de StepCounter App
 * 
 * Dit scherm biedt:
 * - Gebruikersvriendelijk inlog formulier
 * - Email en wachtwoord validatie
 * - Error handling met duidelijke meldingen
 * - Navigatie naar registratiescherm
 * - Automatische theming (light/dark mode)
 * - Loading states tijdens het inloggen
 */

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { authErrorStyles, authFormStyles, authLayoutStyles, getButtonStyle, getInputStyle } from '@/styles/authStyles';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

/**
 * Props type definitie voor de Login screen
 */
type Props = NativeStackScreenProps<any>;

/**
 * LoginScreen Component
 * 
 * Behandelt gebruikersauthenticatie met email en wachtwoord.
 * Toont loading states en error meldingen waar nodig.
 */
export default function LoginScreen({ navigation }: Props) {
  // Hooks voor theming en authenticatie
  const colorScheme = useColorScheme();
  const { login, error, clearError } = useAuth();
  
  // State voor formulier gegevens en UI status
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState('');

  /**
   * Handle Login Functie
   * 
   * Behandelt het inlogproces met validatie en error handling.
   * Stappen:
   * 1. Valideer of alle velden zijn ingevuld
   * 2. Probeer in te loggen via Firebase Auth
   * 3. Toon loading state tijdens proces
   * 4. Handle errors en toon gebruiksvriendelijke meldingen
   */
  const handleLogin = async () => {
    // Basis validatie - alle velden moeten ingevuld zijn
    if (!email || !password) {
      setLocalError('Vul alstublieft e-mail en wachtwoord in');
      return;
    }

    try {
      setLoading(true);
      setLocalError('');
      clearError();
      
      // Probeer in te loggen via Firebase
      await login(email, password);
      
      // Bij succes navigeert de AuthContext automatisch naar de app
    } catch (err: any) {
      // Toon gebruiksvriendelijke error melding
      setLocalError(err.message || 'Login mislukt');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[authLayoutStyles.container, { backgroundColor: Colors[colorScheme ?? 'light'].background }]}>
      
      <ThemedView style={authLayoutStyles.content}>
        {/* Header sectie met app naam */}
        <View style={authLayoutStyles.header}>
          <ThemedText type="title" style={authLayoutStyles.title}>
            StepCounter
          </ThemedText>
          <ThemedText style={authLayoutStyles.subtitle}>
            Volg je dagelijkse stappen
          </ThemedText>
        </View>

        {/* Error melding sectie */}
        {(error || localError) && (
          <ThemedView style={authErrorStyles.errorBox}>
            <ThemedText style={authErrorStyles.errorText}>
              {error || localError}
            </ThemedText>
          </ThemedView>
        )}

        {/* Login formulier */}
        <View style={authFormStyles.form}>
          {/* Email input veld */}
          <View style={authFormStyles.inputGroup}>
            <ThemedText style={authFormStyles.label}>E-mailadres</ThemedText>
            <TextInput
              style={getInputStyle(colorScheme, Colors)}
              placeholder="je@email.com"
              placeholderTextColor={Colors[colorScheme ?? 'light'].text}
              value={email}
              onChangeText={setEmail}
              editable={!loading}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
          </View>

          {/* Wachtwoord input veld */}
          <View style={authFormStyles.inputGroup}>
            <ThemedText style={authFormStyles.label}>Wachtwoord</ThemedText>
            <TextInput
              style={getInputStyle(colorScheme, Colors)}
              placeholder="••••••••"
              placeholderTextColor={Colors[colorScheme ?? 'light'].text}
              value={password}
              onChangeText={setPassword}
              editable={!loading}
              secureTextEntry
              autoComplete="current-password"
            />
          </View>

          {/* Login knop */}
          <TouchableOpacity
            style={getButtonStyle(colorScheme, Colors, loading ? 0.6 : 1)}
            onPress={handleLogin}
            disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <ThemedText style={authFormStyles.buttonText}>
                Inloggen
              </ThemedText>
            )}
          </TouchableOpacity>
        </View>
        {/* Footer met registratie link */}
        <View style={authLayoutStyles.footer}>
          <ThemedText>Nog geen account?</ThemedText>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <ThemedText 
              style={[
                authLayoutStyles.footerLinkText,
                { color: Colors[colorScheme ?? 'light'].tint }
              ]}>
              {' '}Registreer hier
            </ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>
    </KeyboardAvoidingView>
  );
}
