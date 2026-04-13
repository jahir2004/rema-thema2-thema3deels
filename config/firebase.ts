import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

/**
 * Firebase Configuration & Initialization
 * 
 * Dit bestand bevat de Firebase configuratie en initialiseert de Firebase services
 * die gebruikt worden in de StepCounter app:
 * - Authentication: Voor gebruikersbeheer (inloggen/registreren)
 * - Firestore: Voor het opslaan van stap-gegevens en gebruikersprofielen
 * 
 * BELANGRIJK: Vervang de demo config hieronder door je echte Firebase project configuratie
 * Deze configuratie kun je vinden in de Firebase Console onder Project Settings > Config
 */

/**
 * Firebase project configuratie
 * LET OP: Deze demo-waarden moeten vervangen worden door echte configuratie
 * van jouw Firebase project voordat de app gebruikt kan worden.
 */
const firebaseConfig = {
  // Demo configuratie - VERVANG DEZE WAARDEN
  apiKey: "AIzaSyDemoKeyHere", // Vervang met jouw API Key uit Firebase Console
  authDomain: "step-counter-app.firebaseapp.com", // Vervang met jouw domain
  projectId: "step-counter-app", // Vervang met jouw project ID
  storageBucket: "step-counter-app.appspot.com", // Vervang met jouw storage bucket
  messagingSenderId: "123456789", // Vervang met jouw sender ID
  appId: "1:123456789:web:abcdef123456" // Vervang met jouw app ID
};

/**
 * Firebase app initialiseren met de configuratie
 * Dit wordt gebruikt als basis voor alle Firebase services
 */
const app = initializeApp(firebaseConfig);

/**
 * Firebase Authentication service
 * Gebruikt voor:
 * - Gebruikers inloggen (email/wachtwoord)
 * - Nieuwe gebruikers registreren
 * - Gebruiker uitloggen
 * - Authenticatie status bijhouden
 */
export const auth = getAuth(app);

/**
 * Firestore Database service
 * Gebruikt voor:
 * - Opslaan van dagelijkse stap-gegevens per gebruiker
 * - Opslaan van gebruikersprofielen (naam, doelen, etc.)
 * - Real-time synchronisatie van gegevens tussen apparaten
 */
export const db = getFirestore(app);

// Standaard export van de Firebase app instantie
export default app;
