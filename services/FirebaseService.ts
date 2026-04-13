/**
 * Firebase Service - Data Management voor StepCounter App
 * 
 * Deze service behandelt alle database interacties met Firestore.
 * Functies omvatten:
 * - Gebruikersprofielen beheren (opslaan, ophalen, bijwerken)
 * - Dagelijkse stap-gegevens opslaan en ophalen
 * - Real-time data synchronisatie
 * - Historische gegevens en statistieken
 * - Data conversie tussen app models en Firestore
 * 
 * Alle functies hebben error handling en consistent data formatting.
 */

import { db } from '@/config/firebase';
import { StepRecord, UserProfile } from '@/models/StepRecord';
import {
    collection,
    doc,
    DocumentData,
    getDoc,
    getDocs,
    limit,
    onSnapshot,
    orderBy,
    query,
    setDoc,
    Timestamp,
    updateDoc,
    where
} from 'firebase/firestore';

// Firestore collectie namen
const USERS_COLLECTION = 'users';
const STEPS_COLLECTION = 'steps';

/**
 * ==============================================
 * GEBRUIKERSPROFIEL FUNCTIES
 * ==============================================
 */

/**
 * Opslaan of bijwerken van gebruikersprofiel in Firestore
 * 
 * Gebruikt merge: true om alleen de opgegeven velden bij te werken
 * zonder andere gegevens te overschrijven.
 * 
 * @param profile - Het volledige gebruikersprofiel object
 * @throws Error als het opslaan mislukt
 */
export const saveUserProfile = async (profile: UserProfile): Promise<void> => {
  try {
    const userRef = doc(db, USERS_COLLECTION, profile.uid);
    await setDoc(
      userRef,
      {
        name: profile.name,
        email: profile.email,
        dailyGoal: profile.dailyGoal,
        height: profile.height,
        updatedAt: Timestamp.now(),
      },
      { merge: true }
    );
  } catch (error) {
    console.error('Fout bij opslaan gebruikersprofiel:', error);
    throw error;
  }
};

/**
 * Ophalen van gebruikersprofiel uit Firestore
 * 
 * Haalt het volledige gebruikersprofiel op en converteert Firestore
 * timestamps naar JavaScript Date objecten. Gebruikt standaard waarden
 * voor ontbrekende velden.
 * 
 * @param uid - Unieke gebruikers ID van Firebase Auth
 * @returns Het gebruikersprofiel of null als niet gevonden
 * @throws Error als het ophalen mislukt
 */
export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  try {
    const userRef = doc(db, USERS_COLLECTION, uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      const data = userSnap.data();
      return {
        id: userSnap.id,
        uid,
        name: data.name,
        email: data.email,
        dailyGoal: data.dailyGoal || 10000, // Standaard doel: 10.000 stappen
        height: data.height || 170, // Standaard lengte: 170 cm
        createdAt: data.createdAt?.toMillis() || Date.now(),
        updatedAt: data.updatedAt?.toMillis() || Date.now(),
      };
    }
    return null;
  } catch (error) {
    console.error('Fout bij ophalen gebruikersprofiel:', error);
    throw error;
  }
};

/**
 * Opslaan van dagelijkse stappen gegevens in Firestore
 * 
 * Slaat stap gegevens op voor een specifieke datum. Gebruikt merge: true
 * om bestaande gegevens bij te werken zonder ze te overschrijven.
 * De datum wordt automatisch gegenereerd indien niet opgegeven.
 * 
 * @param userId - Unieke gebruikers ID
 * @param stepRecord - Gedeeltelijke of volledige stap record
 * @throws Error als het opslaan mislukt
 */
export const saveDailySteps = async (
  userId: string,
  stepRecord: Partial<StepRecord>
): Promise<void> => {
  try {
    // Gebruik huidige datum als geen datum wordt opgegeven
    const date = stepRecord.date || new Date().toISOString().split('T')[0];
    const stepRef = doc(db, USERS_COLLECTION, userId, STEPS_COLLECTION, date);

    await setDoc(
      stepRef,
      {
        ...stepRecord,
        userId,
        date,
        updatedAt: Timestamp.now(),
      },
      { merge: true }
    );
  } catch (error) {
    console.error('Fout bij opslaan dagelijkse stappen:', error);
    throw error;
  }
};

/**
 * Ophalen van vandaag's stappen gegevens
 * 
 * Haalt de stap gegevens op voor de huidige datum. Converteert
 * automatisch Firestore data naar het juiste StepRecord formaat.
 * 
 * @param userId - Unieke gebruikers ID
 * @returns Vandaag's stap record of null als niet gevonden
 * @throws Error als het ophalen mislukt
 */
export const getTodaySteps = async (userId: string): Promise<StepRecord | null> => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const stepRef = doc(db, USERS_COLLECTION, userId, STEPS_COLLECTION, today);
    const stepSnap = await getDoc(stepRef);

    if (stepSnap.exists()) {
      return convertFirestoreStepRecord(stepSnap.data());
    }
    return null;
  } catch (error) {
    console.error('Fout bij ophalen vandaag stappen:', error);
    throw error;
  }
};

/**
 * Get step records for a date range
 */
export const getStepRecordsRange = async (
  userId: string,
  startDate: string,
  endDate: string
): Promise<StepRecord[]> => {
  try {
    const stepsRef = collection(db, USERS_COLLECTION, userId, STEPS_COLLECTION);
    const q = query(
      stepsRef,
      where('date', '>=', startDate),
      where('date', '<=', endDate),
      orderBy('date', 'desc')
    );

    const querySnap = await getDocs(q);
    const records: StepRecord[] = [];

    querySnap.forEach((doc) => {
      records.push(convertFirestoreStepRecord(doc.data()));
    });

    return records;
  } catch (error) {
    console.error('Error getting step records:', error);
    throw error;
  }
};

/**
 * Get last N days of step records
 */
export const getRecentStepRecords = async (
  userId: string,
  days: number = 30
): Promise<StepRecord[]> => {
  try {
    const stepsRef = collection(db, USERS_COLLECTION, userId, STEPS_COLLECTION);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    const formattedDate = startDate.toISOString().split('T')[0];

    const q = query(
      stepsRef,
      where('date', '>=', formattedDate),
      orderBy('date', 'desc'),
      limit(days)
    );

    const querySnap = await getDocs(q);
    const records: StepRecord[] = [];

    querySnap.forEach((doc) => {
      records.push(convertFirestoreStepRecord(doc.data()));
    });

    return records;
  } catch (error) {
    console.error('Error getting recent step records:', error);
    throw error;
  }
};

/**
 * Subscribe to real-time today's step data
 */
export const subscribeToTodaySteps = (
  userId: string,
  callback: (steps: StepRecord | null) => void
): (() => void) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const stepRef = doc(db, USERS_COLLECTION, userId, STEPS_COLLECTION, today);

    const unsubscribe = onSnapshot(stepRef, (doc) => {
      if (doc.exists()) {
        callback(convertFirestoreStepRecord(doc.data()));
      } else {
        callback(null);
      }
    });

    return unsubscribe;
  } catch (error) {
    console.error('Error subscribing to today steps:', error);
    return () => {};
  }
};

/**
 * Bijwerken van gebruiker's dagelijkse stappen doel
 * 
 * Update alleen het dailyGoal veld zonder andere gebruikersgegevens te beïnvloeden.
 * 
 * @param userId - Unieke gebruikers ID
 * @param newGoal - Nieuw dagelijks stappen doel
 * @throws Error als het bijwerken mislukt
 */
export const updateDailyGoal = async (userId: string, newGoal: number): Promise<void> => {
  try {
    const userRef = doc(db, USERS_COLLECTION, userId);
    await updateDoc(userRef, {
      dailyGoal: newGoal,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Fout bij bijwerken dagelijks doel:', error);
    throw error;
  }
};

/**
 * ==============================================
 * STAPPEN DATA FUNCTIES
 * ==============================================
 */

/**
 * Helper: Convert Firestore data to StepRecord
 */
const convertFirestoreStepRecord = (data: DocumentData): StepRecord => {
  return {
    id: data.id || '',
    userId: data.userId || '',
    date: data.date || '',
    stepCount: data.stepCount || 0,
    goalSteps: data.goalSteps || 10000,
    calories: data.calories || 0,
    distance: data.distance || 0,
    startTime: data.startTime || 0,
    endTime: data.endTime || 0,
    createdAt: data.createdAt?.toMillis() || Date.now(),
    updatedAt: data.updatedAt?.toMillis() || Date.now(),
  };
};

/**
 * Calculate weekly statistics from step records
 */
export const calculateWeeklyStats = (records: StepRecord[]) => {
  if (records.length === 0) {
    return {
      totalSteps: 0,
      avgStepsPerDay: 0,
      goalsAchieved: 0,
      bestDay: 0,
    };
  }

  const totalSteps = records.reduce((sum, record) => sum + record.stepCount, 0);
  const avgStepsPerDay = Math.round(totalSteps / records.length);
  const goalsAchieved = records.filter((r) => r.stepCount >= r.goalSteps).length;
  const bestDay = Math.max(...records.map((r) => r.stepCount));

  return {
    totalSteps,
    avgStepsPerDay,
    goalsAchieved,
    bestDay,
  };
};
