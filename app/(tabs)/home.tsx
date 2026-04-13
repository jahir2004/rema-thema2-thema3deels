/**
 * Home Screen - Hoofdscherm van de StepCounter App
 * 
 * Dit scherm toont:
 * - Dagelijkse stappen counter met visuele voortgang
 * - Statistieken: afstand, verbrande calorieën, geschatte tijd
 * - Controles voor het starten/stoppen van de stap detectie
 * - Dagelijkse uitdaging status
 * - Real-time updates van stap gegevens
 */

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { StepRecord } from '@/models/StepRecord';
import { getTodaySteps, subscribeToTodaySteps } from '@/services/FirebaseService';
import { useStepDetection } from '@/services/StepDetectionService';
import { controlStyles, extraStyles, homeStyles, statsStyles } from '@/styles/homeStyles';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    ScrollView,
    TouchableOpacity,
    View
} from 'react-native';

/**
 * HomeScreen Component
 * 
 * Het hoofdscherm dat alle stap-gerelateerde informatie toont en de gebruiker
 * controle geeft over de stap detectie functionaliteit.
 */
export default function HomeScreen() {
  // Hooks voor theming en authenticatie
  const colorScheme = useColorScheme();
  const { user, userProfile } = useAuth();
  const { stepCount, isDetecting, startDetection, stopDetection, resetSteps } = useStepDetection();
  
  // State voor het beheren van vandaag's gegevens
  const [todayData, setTodayData] = useState<StepRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [unsubscribe, setUnsubscribe] = useState<(() => void) | null>(null);

  /**
   * Effect Hook: Data laden en real-time updates instellen
   * 
   * Laadt de stap-gegevens van vandaag uit Firebase en stelt een
   * real-time listener in voor automatische updates wanneer er
   * nieuwe gegevens zijn.
   */
  useEffect(() => {
    if (!user?.uid) return;

    const loadTodayData = async () => {
      try {
        setLoading(true);
        const data = await getTodaySteps(user.uid);
        setTodayData(data);

        // Real-time updates instellen voor automatische synchronisatie
        const unsubFn = subscribeToTodaySteps(user.uid, (data) => {
          setTodayData(data);
        });
        setUnsubscribe(() => unsubFn);
      } catch (error) {
        console.error('Fout bij laden van vandaag stappen:', error);
      } finally {
        setLoading(false);
      }
    };

    loadTodayData();

    // Cleanup functie om listener te verwijderen
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [user?.uid]);

  /**
   * Effect Hook: Automatisch stap detectie starten
   * 
   * Start automatisch de stap detectie wanneer het scherm laadt
   * en stopt deze weer wanneer de component wordt weggehaald.
   */
  useEffect(() => {
    startDetection();
    return () => {
      stopDetection();
    };
  }, []);

  /**
   * Berekeningen voor display waarden
   * 
   * Combineert lokale stap data met Firebase data en berekent
   * afgeleide statistieken zoals afstand en calorieën.
   */
  const currentSteps = todayData?.stepCount || stepCount;
  const goal = todayData?.goalSteps || userProfile?.dailyGoal || 10000;
  const progress = Math.min((currentSteps / goal) * 100, 100);
  
  // Bereken afgeleide statistieken
  const distance = todayData?.distance || (stepCount * 0.762) / 1000; // km
  const calories = todayData?.calories || Math.round(stepCount * 0.04); // geschatte calorieën

  return (
    <ScrollView style={homeStyles.container}>
      {/* Header sectie met datum */}
      <ThemedView style={[homeStyles.header, { backgroundColor: Colors[colorScheme ?? 'light'].tint }]}>
        <ThemedText type="title" style={homeStyles.headerTitle}>
          Vandaag
        </ThemedText>
        <ThemedText style={homeStyles.headerDate}>
          {new Date().toLocaleDateString('nl-NL', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          })}
        </ThemedText>
      </ThemedView>

      <View style={homeStyles.content}>
        {/* Hoofdkaart met stappen counter */}
        <ThemedView style={homeStyles.stepCard}>
          <View style={homeStyles.progressContainer}>
            {/* Cirkel met stappen aantal */}
            <View
              style={[
                homeStyles.progressCircle,
                { borderColor: Colors[colorScheme ?? 'light'].tint },
              ]}>
              <ThemedText type="title" style={homeStyles.stepNumber}>
                {currentSteps.toLocaleString()}
              </ThemedText>
              <ThemedText style={homeStyles.stepLabel}>Stappen</ThemedText>
            </View>

            {/* Voortgangsbalk */}
            <View style={homeStyles.progressRing}>
              <View
                style={[
                  homeStyles.progressBar,
                  {
                    backgroundColor: Colors[colorScheme ?? 'light'].tint,
                    width: `${progress}%`,
                  },
                ]}
              />
            </View>
          </View>

          {/* Doel voortgang tekst */}
          <View style={homeStyles.goalProgress}>
            <ThemedText style={homeStyles.goalText}>
              {goal - currentSteps > 0
                ? `${goal - currentSteps} stappen tot doel`
                : 'Doel bereikt! 🎉'}
            </ThemedText>
            <ThemedText style={homeStyles.goalPercent}>
              {Math.round(progress)}% voltooid
            </ThemedText>
          </View>
        </ThemedView>

        {/* Statistieken rij */}
        <View style={statsStyles.statsRow}>
          {/* Afstand kaart */}
          <ThemedView style={statsStyles.statCard}>
            <Ionicons name="footsteps" size={24} color={Colors[colorScheme ?? 'light'].tint} />
            <ThemedText style={statsStyles.statValue}>{distance.toFixed(2)}</ThemedText>
            <ThemedText style={statsStyles.statLabel}>km</ThemedText>
          </ThemedView>

          {/* Calorieën kaart */}
          <ThemedView style={statsStyles.statCard}>
            <Ionicons name="flame" size={24} color={Colors[colorScheme ?? 'light'].tint} />
            <ThemedText style={statsStyles.statValue}>{calories}</ThemedText>
            <ThemedText style={statsStyles.statLabel}>cal</ThemedText>
          </ThemedView>

          {/* Geschatte tijd kaart */}
          <ThemedView style={statsStyles.statCard}>
            <Ionicons name="timer" size={24} color={Colors[colorScheme ?? 'light'].tint} />
            <ThemedText style={statsStyles.statValue}>
              {Math.round(currentSteps / 100)}
            </ThemedText>
            <ThemedText style={statsStyles.statLabel}>min</ThemedText>
          </ThemedView>
        </View>

        {/* Controle knoppen */}
        <View style={controlStyles.controls}>
          {/* Start/Stop knop */}
          <TouchableOpacity
            style={[
              controlStyles.button,
              {
                backgroundColor: isDetecting
                  ? Colors[colorScheme ?? 'light'].tint
                  : '#ccc',
              },
            ]}
            onPress={isDetecting ? stopDetection : startDetection}>
            <Ionicons
              name={isDetecting ? 'pause' : 'play'}
              size={20}
              color="#fff"
            />
            <ThemedText style={controlStyles.buttonText}>
              {isDetecting ? 'Pauzeer' : 'Start'}
            </ThemedText>
          </TouchableOpacity>

          {/* Reset knop */}
          <TouchableOpacity
            style={[
              controlStyles.button,
              { backgroundColor: Colors[colorScheme ?? 'light'].tint },
            ]}
            onPress={resetSteps}>
            <Ionicons name="refresh" size={20} color="#fff" />
            <ThemedText style={controlStyles.buttonText}>
              Reset
            </ThemedText>
          </TouchableOpacity>
        </View>

        {/* Dagelijkse uitdaging sectie */}
        <ThemedView style={extraStyles.challengeCard}>
          <Ionicons name="trophy" size={32} color="#FFD700" />
          <View style={extraStyles.challengeContent}>
            <ThemedText type="subtitle" style={extraStyles.challengeTitle}>
              Dagelijkse Uitdaging
            </ThemedText>
            <ThemedText style={extraStyles.challengeDesc}>
              Bereik je dagelijkse doelstelling van {goal.toLocaleString()} stappen
            </ThemedText>
            {progress === 100 && (
              <ThemedText 
                style={[
                  extraStyles.challengeCompleted,
                  { color: Colors[colorScheme ?? 'light'].tint }
                ]}>
                ✓ Vandaag voltooid!
              </ThemedText>
            )}
          </View>
        </ThemedView>

        {/* Detectie status indicator */}
        <ThemedView style={extraStyles.statusCard}>
          <View
            style={[
              extraStyles.statusIndicator,
              {
                backgroundColor: isDetecting ? '#4CAF50' : '#999',
              },
            ]}
          />
          <ThemedText>
            {isDetecting ? 'Stapmeter actief' : 'Stapmeter inactief'}
          </ThemedText>
        </ThemedView>
      </View>
    </ScrollView>
  );
}
