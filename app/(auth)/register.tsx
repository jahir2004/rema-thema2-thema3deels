/**
 * Register Screen - Registratiescherm van de StepCounter App
 * 
 * Dit scherm biedt:
 * - Gebruiksvriendelijk registratie formulier
 * - Alle vereiste velden (naam, email, wachtwoord, bevestiging)
 * - Uitgebreide validatie (wachtwoord lengte, bevestiging match)
 * - Error handling met duidelijke meldingen
 * - Navigatie naar inlogscherm
 * - Automatische theming (light/dark mode)
 * - Loading states tijdens registratie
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
    ScrollView,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

/**
 * Props type definitie voor de Register screen
 */
type Props = NativeStackScreenProps<any>;

/**
 * RegisterScreen Component
 * 
 * Behandelt gebruikersregistratie met email, wachtwoord en naam.
 * Toont loading states en error meldingen waar nodig.
 * Heeft uitgebreide validatie voor alle invoer velden.
 */
export default function RegisterScreen({ navigation }: Props) {
  // Hooks voor theming en authenticatie
  const colorScheme = useColorScheme();
  const { register, error, clearError } = useAuth();
  
  // State voor formulier gegevens en UI status
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState('');

  /**
   * Handle Register Functie
   * 
   * Behandelt het registratieproces met uitgebreide validatie en error handling.
   * Validatie stappen:
   * 1. Controleer of alle velden zijn ingevuld
   * 2. Controleer of wachtwoorden overeenkomen
   * 3. Controleer wachtwoord minimum lengte (6 karakters)
   * 4. Probeer account aan te maken via Firebase Auth
   * 5. Handle errors en toon gebruiksvriendelijke meldingen
   */
  const handleRegister = async () => {
    // Basis validatie - alle velden moeten ingevuld zijn
    if (!name || !email || !password || !confirmPassword) {
      setLocalError('Vul alstublieft alle velden in');
      return;
    }

    // Controleer of wachtwoorden overeenkomen
    if (password !== confirmPassword) {
      setLocalError('Wachtwoorden komen niet overeen');
      return;
    }

    // Controleer minimum wachtwoord lengte
    if (password.length < 6) {
      setLocalError('Wachtwoord moet minstens 6 karakters lang zijn');
      return;
    }

    try {
      setLoading(true);
      setLocalError('');
      clearError();
      
      // Probeer account aan te maken via Firebase
      await register(email, password, name);
      
      // Bij succes navigeert de AuthContext automatisch naar de app
    } catch (err: any) {
      // Toon gebruiksvriendelijke error melding
      setLocalError(err.message || 'Registratie mislukt');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[authLayoutStyles.container, { backgroundColor: Colors[colorScheme ?? 'light'].background }]}>
      
      <ScrollView contentContainerStyle={{ paddingVertical: 40 }}>
        <ThemedView style={authLayoutStyles.content}>
          {/* Header sectie met titel */}
          <View style={authLayoutStyles.header}>
            <ThemedText type="title" style={authLayoutStyles.title}>
              Account Maken
            </ThemedText>
            <ThemedText style={authLayoutStyles.subtitle}>
              Word lid van StepCounter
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

          {/* Registratie formulier */}
          <View style={authFormStyles.form}>
            {/* Naam input veld */}
            <View style={authFormStyles.inputGroup}>
              <ThemedText style={authFormStyles.label}>Naam</ThemedText>
              <TextInput
                style={getInputStyle(colorScheme, Colors)}
                placeholder="Je naam"
                placeholderTextColor={Colors[colorScheme ?? 'light'].text}
                value={name}
                onChangeText={setName}
                editable={!loading}
                autoComplete="name"
              />
            </View>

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
                autoComplete="new-password"
              />
            </View>

            {/* Wachtwoord bevestiging input veld */}
            <View style={authFormStyles.inputGroup}>
              <ThemedText style={authFormStyles.label}>Bevestig Wachtwoord</ThemedText>
              <TextInput
                style={getInputStyle(colorScheme, Colors)}
                placeholder="••••••••"
                placeholderTextColor={Colors[colorScheme ?? 'light'].text}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                editable={!loading}
                secureTextEntry
                autoComplete="new-password"
              />
            </View>

            {/* Registreer knop */}
            <TouchableOpacity
              style={getButtonStyle(colorScheme, Colors, loading ? 0.6 : 1)}
              onPress={handleRegister}
              disabled={loading}>
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <ThemedText style={authFormStyles.buttonText}>
                  Registreren
                </ThemedText>
              )}
            </TouchableOpacity>
          </View>

          {/* Footer met login link */}
          <View style={authLayoutStyles.footer}>
            <ThemedText>Heb je al een account?</ThemedText>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <ThemedText 
                style={[
                  authLayoutStyles.footerLinkText,
                  { color: Colors[colorScheme ?? 'light'].tint }
                ]}>
                {' '}Log hier in
              </ThemedText>
            </TouchableOpacity>
          </View>
        </ThemedView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
