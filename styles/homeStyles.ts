/**
 * Home Screen Styling
 * 
 * Alle styling voor het hoofdscherm van de StepCounter app
 * Bevat styling voor:
 * - Header met datum
 * - Grote stappen counter met voortgang
 * - Statistieken kaarten (afstand, calorieën, tijd)
 * - Controle knoppen (start/stop/reset)
 * - Uitdaging sectie
 * - Status indicator
 */

import { StyleSheet } from 'react-native';

/**
 * Algemene styling voor het home scherm
 */
export const homeStyles = StyleSheet.create({
  // Container en layout
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },

  // Header styling (bovenaan met datum)
  header: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 30,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
  },
  headerDate: {
    color: '#fff',
    opacity: 0.8,
  },

  // Hoofdkaart met stappen counter
  stepCard: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  progressCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  stepNumber: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  stepLabel: {
    fontSize: 14,
    opacity: 0.7,
    marginTop: 4,
  },
  
  // Voortgangsbalk styling
  progressRing: {
    width: '100%',
    height: 8,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  
  // Doel/voortgang tekst
  goalProgress: {
    marginTop: 16,
    alignItems: 'center',
  },
  goalText: {
    fontSize: 14,
    fontWeight: '500',
  },
  goalPercent: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 4,
  },
});

/**
 * Styling voor de statistieken sectie (afstand, calorieën, tijd)
 */
export const statsStyles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    gap: 8,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
});

/**
 * Styling voor controle knoppen (start/stop, reset)
 */
export const controlStyles = StyleSheet.create({
  controls: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    marginLeft: 8,
    fontWeight: '600',
  },
});

/**
 * Styling voor de uitdaging sectie en status indicator
 */
export const extraStyles = StyleSheet.create({
  // Dagelijkse uitdaging kaart
  challengeCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  challengeContent: {
    flex: 1,
  },
  challengeTitle: {
    marginBottom: 4,
  },
  challengeDesc: {
    fontSize: 12,
    opacity: 0.7,
  },
  challengeCompleted: {
    marginTop: 8,
  },

  // Status indicator (actief/inactief)
  statusCard: {
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});