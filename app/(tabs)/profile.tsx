import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { updateDailyGoal } from '@/services/FirebaseService';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const { user, userProfile, logout } = useAuth();

  const [dailyGoal, setDailyGoal] = useState(userProfile?.dailyGoal?.toString() || '10000');
  const [height, setHeight] = useState(userProfile?.height?.toString() || '170');
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (userProfile) {
      setDailyGoal(userProfile.dailyGoal.toString());
      setHeight(userProfile.height.toString());
    }
  }, [userProfile]);

  const handleSaveGoal = async () => {
    if (!user?.uid) return;

    const goalValue = parseInt(dailyGoal) || 10000;

    if (goalValue < 1000) {
      Alert.alert('Fout', 'Het doel moet minimaal 1000 stappen zijn');
      return;
    }

    try {
      setSaving(true);
      await updateDailyGoal(user.uid, goalValue);
      setIsEditing(false);
      Alert.alert('Succes', 'Je dagelijkse doel is bijgewerkt');
    } catch (error) {
      Alert.alert('Fout', 'Kon het doel niet bijwerken');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Uitloggen', 'Weet je zeker dat je uit wilt loggen?', [
      { text: 'Annuleren', onPress: () => {} },
      {
        text: 'Uitloggen',
        onPress: async () => {
          try {
            await logout();
          } catch (error) {
            Alert.alert('Fout', 'Kon niet uitloggen');
          }
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={[styles.header, { backgroundColor: Colors[colorScheme ?? 'light'].tint }]}>
        <View style={styles.profilePicture}>
          <Ionicons name="person" size={48} color="#fff" />
        </View>
        <ThemedText type="title" style={{ color: '#fff', marginTop: 12 }}>
          {userProfile?.name || 'Gebruiker'}
        </ThemedText>
        <ThemedText style={{ color: '#fff', opacity: 0.8, fontSize: 14 }}>
          {userProfile?.email}
        </ThemedText>
      </ThemedView>

      <View style={styles.content}>
        {/* Settings Section */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Doelen & Instellingen
          </ThemedText>

          {/* Daily Goal */}
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons
                name="flag"
                size={24}
                color={Colors[colorScheme ?? 'light'].tint}
              />
              <View style={styles.settingInfo}>
                <ThemedText style={styles.settingLabel}>Dagelijks doel</ThemedText>
                <ThemedText style={styles.settingValue}>
                  {isEditing ? dailyGoal : parseInt(dailyGoal).toLocaleString()} stappen
                </ThemedText>
              </View>
            </View>

            {isEditing && (
              <TextInput
                style={[
                  styles.goalInput,
                  {
                    color: Colors[colorScheme ?? 'light'].text,
                    borderColor: Colors[colorScheme ?? 'light'].tint,
                  },
                ]}
                value={dailyGoal}
                onChangeText={setDailyGoal}
                keyboardType="number-pad"
                editable={!saving}
              />
            )}
          </View>

          {/* Height */}
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="body" size={24} color={Colors[colorScheme ?? 'light'].tint} />
              <View style={styles.settingInfo}>
                <ThemedText style={styles.settingLabel}>Lengte</ThemedText>
                <ThemedText style={styles.settingValue}>{height} cm</ThemedText>
              </View>
            </View>
          </View>

          {/* Edit/Save Button */}
          {isEditing ? (
            <View style={styles.buttonGroup}>
              <TouchableOpacity
                style={[
                  styles.settingButton,
                  { backgroundColor: Colors[colorScheme ?? 'light'].tint },
                ]}
                onPress={handleSaveGoal}
                disabled={saving}>
                <ThemedText style={{ color: '#fff', fontWeight: '600' }}>
                  {saving ? 'Opslaan...' : 'Opslaan'}
                </ThemedText>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.settingButton, { backgroundColor: '#999' }]}
                onPress={() => setIsEditing(false)}
                disabled={saving}>
                <ThemedText style={{ color: '#fff', fontWeight: '600' }}>
                  Annuleren
                </ThemedText>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={[
                styles.settingButton,
                { backgroundColor: Colors[colorScheme ?? 'light'].tint },
              ]}
              onPress={() => setIsEditing(true)}>
              <Ionicons name="create" size={18} color="#fff" />
              <ThemedText style={{ color: '#fff', fontWeight: '600', marginLeft: 8 }}>
                Bewerken
              </ThemedText>
            </TouchableOpacity>
          )}
        </ThemedView>

        {/* Stats Section */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Statistieken
          </ThemedText>

          <View style={styles.infoItem}>
            <Ionicons
              name="information-circle"
              size={24}
              color={Colors[colorScheme ?? 'light'].tint}
            />
            <View style={styles.infoContent}>
              <ThemedText style={styles.infoLabel}>
                Stappen naar kilometers
              </ThemedText>
              <ThemedText style={styles.infoValue}>
                Geschat op 0.762m per stap
              </ThemedText>
            </View>
          </View>

          <View style={styles.infoItem}>
            <Ionicons
              name="information-circle"
              size={24}
              color={Colors[colorScheme ?? 'light'].tint}
            />
            <View style={styles.infoContent}>
              <ThemedText style={styles.infoLabel}>Calorieeverbruik</ThemedText>
              <ThemedText style={styles.infoValue}>
                Geschat op 0.04 calorieën per stap
              </ThemedText>
            </View>
          </View>
        </ThemedView>

        {/* Account Section */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Account
          </ThemedText>

          <View style={styles.accountInfo}>
            <Ionicons name="mail" size={20} color={Colors[colorScheme ?? 'light'].tint} />
            <View style={styles.accountContent}>
              <ThemedText style={styles.accountLabel}>E-mailadres</ThemedText>
              <ThemedText style={styles.accountValue}>{userProfile?.email}</ThemedText>
            </View>
          </View>

          <View style={styles.accountInfo}>
            <Ionicons name="calendar" size={20} color={Colors[colorScheme ?? 'light'].tint} />
            <View style={styles.accountContent}>
              <ThemedText style={styles.accountLabel}>Lid sinds</ThemedText>
              <ThemedText style={styles.accountValue}>
                {userProfile?.createdAt
                  ? new Date(userProfile.createdAt).toLocaleDateString('nl-NL')
                  : 'Onbekend'}
              </ThemedText>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.logoutButton, { borderColor: '#d32f2f' }]}
            onPress={handleLogout}>
            <Ionicons name="log-out" size={20} color="#d32f2f" />
            <ThemedText style={{ color: '#d32f2f', fontWeight: '600', marginLeft: 8 }}>
              Uitloggen
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>

        {/* Help Section */}
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Hulp
          </ThemedText>

          <TouchableOpacity style={styles.helpItem}>
            <Ionicons
              name="help-circle"
              size={24}
              color={Colors[colorScheme ?? 'light'].tint}
            />
            <View style={styles.helpContent}>
              <ThemedText style={styles.helpLabel}>Over StepCounter</ThemedText>
              <ThemedText style={styles.helpDesc}>
                v1.0 - School Project
              </ThemedText>
            </View>
            <Ionicons name="chevron-forward" size={20} color="rgba(0,0,0,0.3)" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.helpItem}>
            <Ionicons
              name="heart"
              size={24}
              color={Colors[colorScheme ?? 'light'].tint}
            />
            <View style={styles.helpContent}>
              <ThemedText style={styles.helpLabel}>Feedback Geven</ThemedText>
              <ThemedText style={styles.helpDesc}>
                Help ons de app te verbeteren
              </ThemedText>
            </View>
            <Ionicons name="chevron-forward" size={20} color="rgba(0,0,0,0.3)" />
          </TouchableOpacity>
        </ThemedView>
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
  profilePicture: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  section: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    marginBottom: 16,
    marginLeft: 0,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  settingLeft: {
    flexDirection: 'row',
    gap: 12,
    flex: 1,
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 14,
    opacity: 0.7,
  },
  settingValue: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 2,
  },
  goalInput: {
    borderWidth: 2,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
    minWidth: 100,
    fontSize: 14,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  settingButton: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  infoItem: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 12,
    opacity: 0.6,
  },
  accountInfo: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  accountContent: {
    flex: 1,
  },
  accountLabel: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 2,
  },
  accountValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  logoutButton: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  helpItem: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 12,
    gap: 12,
    backgroundColor: 'rgba(0,0,0,0.03)',
    borderRadius: 8,
    marginBottom: 8,
    alignItems: 'center',
  },
  helpContent: {
    flex: 1,
  },
  helpLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  helpDesc: {
    fontSize: 12,
    opacity: 0.6,
  },
});
