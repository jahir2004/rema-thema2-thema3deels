import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { StepRecord } from '@/models/StepRecord';
import { calculateWeeklyStats, getRecentStepRecords } from '@/services/FirebaseService';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';

export default function HistoryScreen() {
  const colorScheme = useColorScheme();
  const { user } = useAuth();

  const [records, setRecords] = useState<StepRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState<'week' | 'month'>('week');

  // Load step records
  useEffect(() => {
    if (!user?.uid) return;

    const loadRecords = async () => {
      try {
        setLoading(true);
        const days = timeframe === 'week' ? 7 : 30;
        const data = await getRecentStepRecords(user.uid, days);
        setRecords(data);
      } catch (error) {
        console.error('Error loading step records:', error);
      } finally {
        setLoading(false);
      }
    };

    loadRecords();
  }, [user?.uid, timeframe]);

  const stats = calculateWeeklyStats(records);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('nl-NL', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const getGoalStatus = (record: StepRecord) => {
    if (record.stepCount >= record.goalSteps) {
      return { label: 'Bereikt', color: '#4CAF50' };
    } else if (record.stepCount >= record.goalSteps * 0.75) {
      return { label: 'Bijna', color: '#FF9800' };
    }
    return { label: 'Niet bereikt', color: '#F44336' };
  };

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={[styles.header, { backgroundColor: Colors[colorScheme ?? 'light'].tint }]}>
        <ThemedText type="title" style={{ color: '#fff' }}>
          Statistieken
        </ThemedText>
        <ThemedText style={{ color: '#fff', opacity: 0.8 }}>
          Je voortgang volgen
        </ThemedText>
      </ThemedView>

      <View style={styles.content}>
        {/* Timeframe Toggle */}
        <View style={styles.timeframeToggle}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              timeframe === 'week' && styles.toggleButtonActive,
            ]}
            onPress={() => setTimeframe('week')}>
            <ThemedText
              style={[
                styles.toggleLabel,
                timeframe === 'week' && { color: '#fff', fontWeight: '600' },
              ]}>
              Deze week
            </ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.toggleButton,
              timeframe === 'month' && styles.toggleButtonActive,
            ]}
            onPress={() => setTimeframe('month')}>
            <ThemedText
              style={[
                styles.toggleLabel,
                timeframe === 'month' && { color: '#fff', fontWeight: '600' },
              ]}>
              Deze maand
            </ThemedText>
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color={Colors[colorScheme ?? 'light'].tint} />
        ) : (
          <>
            {/* Summary Stats */}
            <ThemedView style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <View style={styles.summaryItem}>
                  <ThemedText style={styles.summaryLabel}>Totaal</ThemedText>
                  <ThemedText type="title" style={styles.summaryValue}>
                    {stats.totalSteps.toLocaleString()}
                  </ThemedText>
                </View>
                <View style={styles.divider} />
                <View style={styles.summaryItem}>
                  <ThemedText style={styles.summaryLabel}>Gemiddeld</ThemedText>
                  <ThemedText type="title" style={styles.summaryValue}>
                    {stats.avgStepsPerDay.toLocaleString()}
                  </ThemedText>
                </View>
              </View>

              <View style={[styles.summaryRow, { marginTop: 16 }]}>
                <View style={styles.summaryItem}>
                  <ThemedText style={styles.summaryLabel}>Doelen bereikt</ThemedText>
                  <ThemedText type="title" style={styles.summaryValue}>
                    {stats.goalsAchieved}/{records.length}
                  </ThemedText>
                </View>
                <View style={styles.divider} />
                <View style={styles.summaryItem}>
                  <ThemedText style={styles.summaryLabel}>Beste dag</ThemedText>
                  <ThemedText type="title" style={styles.summaryValue}>
                    {stats.bestDay.toLocaleString()}
                  </ThemedText>
                </View>
              </View>
            </ThemedView>

            {/* Daily Records */}
            <ThemedView style={styles.recordsSection}>
              <ThemedText type="subtitle" style={styles.recordsTitle}>
                Dagelijkse Gegevens
              </ThemedText>

              {records.length === 0 ? (
                <ThemedText style={{ textAlign: 'center', opacity: 0.6, marginTop: 20 }}>
                  Geen gegevens beschikbaar
                </ThemedText>
              ) : (
                records.map((record) => {
                  const status = getGoalStatus(record);
                  const progress = Math.min(
                    (record.stepCount / record.goalSteps) * 100,
                    100
                  );

                  return (
                    <ThemedView key={record.date} style={styles.recordItem}>
                      <View style={styles.recordLeft}>
                        <ThemedText style={styles.recordDate}>
                          {formatDate(record.date)}
                        </ThemedText>
                        <ThemedText type="title" style={styles.recordSteps}>
                          {record.stepCount.toLocaleString()}
                        </ThemedText>
                        <ThemedText style={[styles.recordStatus, { color: status.color }]}>
                          {status.label}
                        </ThemedText>
                      </View>

                      <View style={styles.recordRight}>
                        <View style={styles.progressSmall}>
                          <View
                            style={[
                              styles.progressBarSmall,
                              {
                                backgroundColor: status.color,
                                width: `${progress}%`,
                              },
                            ]}
                          />
                        </View>
                        <ThemedText style={styles.recordPercent}>
                          {Math.round(progress)}%
                        </ThemedText>
                      </View>
                    </ThemedView>
                  );
                })
              )}
            </ThemedView>

            {/* Additional Stats */}
            <ThemedView style={styles.additionalStats}>
              <ThemedText type="subtitle" style={styles.statsTitle}>
                Meer Statistieken
              </ThemedText>

              <View style={styles.statRow}>
                <View style={styles.stat}>
                  <Ionicons
                    name="flame"
                    size={24}
                    color={Colors[colorScheme ?? 'light'].tint}
                  />
                  <View style={styles.statInfo}>
                    <ThemedText style={styles.statName}>Totale Calorieën</ThemedText>
                    <ThemedText type="title">
                      {records.reduce((sum, r) => sum + r.calories, 0).toLocaleString()}
                    </ThemedText>
                  </View>
                </View>
              </View>

              <View style={styles.statRow}>
                <View style={styles.stat}>
                  <Ionicons
                    name="footsteps"
                    size={24}
                    color={Colors[colorScheme ?? 'light'].tint}
                  />
                  <View style={styles.statInfo}>
                    <ThemedText style={styles.statName}>Totale Afstand</ThemedText>
                    <ThemedText type="title">
                      {records
                        .reduce((sum, r) => sum + r.distance, 0)
                        .toFixed(2)}{' '}
                      km
                    </ThemedText>
                  </View>
                </View>
              </View>
            </ThemedView>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 30,
    alignItems: 'center',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  timeframeToggle: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.05)',
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: '#0066cc',
  },
  toggleLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  summaryCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 20,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  recordsSection: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  recordsTitle: {
    marginBottom: 12,
  },
  recordItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  recordLeft: {
    flex: 1,
  },
  recordDate: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 2,
  },
  recordSteps: {
    fontSize: 18,
    marginBottom: 2,
  },
  recordStatus: {
    fontSize: 12,
    fontWeight: '600',
  },
  recordRight: {
    marginLeft: 16,
    justifyContent: 'center',
    minWidth: 80,
  },
  progressSmall: {
    width: '100%',
    height: 6,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressBarSmall: {
    height: '100%',
    borderRadius: 3,
  },
  recordPercent: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'right',
  },
  additionalStats: {
    borderRadius: 12,
    padding: 16,
  },
  statsTitle: {
    marginBottom: 16,
  },
  statRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  stat: {
    flex: 1,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.03)',
    borderRadius: 8,
  },
  statInfo: {
    flex: 1,
  },
  statName: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 2,
  },
});
