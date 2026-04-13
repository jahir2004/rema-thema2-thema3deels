/**
 * Step Detection Service - Stappen Detectie voor StepCounter App
 * 
 * Deze service gebruikt de accelerometer van het apparaat om stappen te detecteren.
 * Het algoritme werkt als volgt:
 * 
 * 1. Lees accelerometer data (x, y, z) van het apparaat
 * 2. Bereken de magnitude van de acceleratie vector
 * 3. Pas een low-pass filter toe voor smoothing (ruis verminderen)
 * 4. Detecteer pieken in de acceleratie (mogelijke stappen)
 * 5. Tel alleen pieken die boven een drempelwaarde uitkomen
 * 6. Gebruik een minimum aantal pieken om vals positieven te voorkomen
 * 
 * Het bevat zowel een React Hook (useStepDetection) voor eenvoudig gebruik
 * in componenten, als een klasse-gebaseerde service voor geavanceerd gebruik.
 */

import { Accelerometer } from 'expo-sensors';
import { useCallback, useEffect, useState } from 'react';
import { Platform } from 'react-native';

/**
 * Interface voor accelerometer data
 */
interface AccelerometerData {
  x: number; // X-as acceleratie
  y: number; // Y-as acceleratie  
  z: number; // Z-as acceleratie
}

/**
 * Configuratie constanten voor stap detectie
 * Deze waarden kunnen aangepast worden voor betere detectie
 */
const STEP_THRESHOLD = 25; // Minimum acceleratie magnitude voor stap detectie
const STEP_COUNT_THRESHOLD = 3; // Minimum aantal pieken voordat een stap wordt geteld
const SENSOR_UPDATE_INTERVAL = 100; // Update interval van sensor in milliseconden

/**
 * ==============================================
 * UTILITY FUNCTIES
 * ==============================================
 */

/**
 * Bereken de magnitude (sterkte) van een acceleratie vector
 * 
 * De magnitude wordt berekend met de formule: √(x² + y² + z²)
 * Dit geeft ons de totale acceleratie onafhankelijk van de oriëntatie
 * van het apparaat.
 * 
 * @param x - X-as acceleratie
 * @param y - Y-as acceleratie
 * @param z - Z-as acceleratie
 * @returns De magnitude van de acceleratie vector
 */
const calculateMagnitude = (x: number, y: number, z: number): number => {
  return Math.sqrt(x * x + y * y + z * z);
};

/**
 * ==============================================
 * REACT HOOK VOOR STAP DETECTIE
 * ==============================================
 */

/**
 * React Hook voor Stap Detectie
 * 
 * Deze hook biedt een eenvoudige manier om stap detectie te gebruiken
 * in React componenten. Het beheert automatisch:
 * - Accelerometer setup en cleanup
 * - State management voor stap telling
 * - Platform compatibiliteit (werkt niet op web)
 * - Automatische filtering en detectie
 * 
 * @param enabled - Of detectie ingeschakeld moet zijn (standaard: true)
 * @returns Object met stap count en controle functies
 * 
 * Voorbeeld gebruik:
 * ```tsx
 * const { stepCount, isDetecting, startDetection, stopDetection } = useStepDetection();
 * ```
 */
export const useStepDetection = (enabled: boolean = true) => {
  // State voor het bijhouden van stappen en detectie status
  const [stepCount, setStepCount] = useState(0);
  const [isDetecting, setIsDetecting] = useState(false);
  const [lastAcceleration, setLastAcceleration] = useState(0);
  const [peakCount, setPeakCount] = useState(0);
  const [smoothedAcceleration, setSmoothedAcceleration] = useState(0);

  /**
   * Effect Hook: Accelerometer Setup en Stap Detectie
   * 
   * Dit effect:
   * 1. Controleert platform compatibiliteit (geen web support)
   * 2. Configureert accelerometer update interval
   * 3. Start een listener voor accelerometer data
   * 4. Verwerkt elke data punt voor stap detectie
   * 5. Ruimt automatisch op wanneer component unmounts
   */
  useEffect(() => {
    // Stop als detectie uitgeschakeld is of niet actief
    if (!enabled || !isDetecting) return;

    // Web platform ondersteunt geen accelerometer
    if (Platform.OS === 'web') {
      console.warn('Stap detectie is niet beschikbaar op web platform');
      return;
    }

    // Configureer hoe vaak de sensor data wordt bijgewerkt
    Accelerometer.setUpdateInterval(SENSOR_UPDATE_INTERVAL);

    // Start luisteren naar accelerometer data
    const subscription = Accelerometer.addListener((data: AccelerometerData) => {
      // Bereken de totale acceleratie magnitude
      const magnitude = calculateMagnitude(data.x, data.y, data.z);
      
      // Pas low-pass filter toe om ruis te verminderen
      // 70% van vorige waarde + 30% van nieuwe waarde = smoothing
      const smoothed = smoothedAcceleration * 0.7 + magnitude * 0.3;
      setSmoothedAcceleration(smoothed);

      // Detecteer pieken (potentiële stappen)
      // Een piek is wanneer de huidige waarde boven de drempel is
      // en de vorige waarde eronder was
      if (smoothed > STEP_THRESHOLD && lastAcceleration <= STEP_THRESHOLD) {
        setPeakCount((prev) => {
          const newCount = prev + 1;
          
          // Tel pas als stap na genoeg pieken (voorkomt vals positieven)
          if (newCount >= STEP_COUNT_THRESHOLD) {
            setStepCount((currentSteps) => currentSteps + 1);
            return 0; // Reset piek teller
          }
          
          return newCount;
        });
      }

      // Bewaar huidige waarde voor volgende vergelijking
      setLastAcceleration(smoothed);
    });

    // Cleanup functie: stop listener wanneer effect opnieuw runt of component unmounts
    return () => subscription.remove();
  }, [enabled, isDetecting, lastAcceleration, smoothedAcceleration]);

  /**
   * Start stap detectie
   * 
   * Zet detectie aan en reset alle tellers voor een nieuwe sessie.
   * Dit zorgt voor nauwkeurige telling vanaf het begin.
   */
  const startDetection = useCallback(() => {
    setIsDetecting(true);
    setStepCount(0); // Start met 0 stappen
    setPeakCount(0); // Reset piek teller
  }, []);

  /**
   * Stop stap detectie
   * 
   * Zet detectie uit maar behoudt de huidige stap telling.
   * Handig voor pauzes zonder data verlies.
   */
  const stopDetection = useCallback(() => {
    setIsDetecting(false);
  }, []);

  /**
   * Reset stappen teller
   * 
   * Zet alle tellers terug naar 0 zonder detectie te stoppen.
   * Handig voor een nieuwe telling binnen dezelfde sessie.
   */
  const resetSteps = useCallback(() => {
    setStepCount(0);
    setPeakCount(0);
  }, []);

  // Return alle beschikbare functionaliteit
  return {
    stepCount, // Huidige aantal stappen
    isDetecting, // Of detectie actief is
    startDetection, // Functie om detectie te starten
    stopDetection, // Functie om detectie te stoppen
    resetSteps, // Functie om tellers te resetten
  };
};

/**
 * Service for managing step detection across app sessions
 */
export class StepDetectionService {
  private stepCount: number = 0;
  private lastAcceleration: number = 0;
  private peakCount: number = 0;
  private smoothedAcceleration: number = 0;
  private subscription: any = null;
  private listeners: ((steps: number) => void)[] = [];

  constructor(private updateInterval: number = SENSOR_UPDATE_INTERVAL) {}

  /**
   * Start detecting steps
   */
  public start(): void {
    Accelerometer.setUpdateInterval(this.updateInterval);
    
    this.subscription = Accelerometer.addListener((data: AccelerometerData) => {
      this.processAccelerometerData(data);
    });
  }

  /**
   * Stop detecting steps
   */
  public stop(): void {
    if (this.subscription) {
      this.subscription.remove();
      this.subscription = null;
    }
  }

  /**
   * Get current step count
   */
  public getStepCount(): number {
    return this.stepCount;
  }

  /**
   * Reset step count
   */
  public reset(): void {
    this.stepCount = 0;
    this.peakCount = 0;
    this.notifyListeners();
  }

  /**
   * Add listener for step count changes
   */
  public onStepCountChange(callback: (steps: number) => void): () => void {
    this.listeners.push(callback);
    
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter((l) => l !== callback);
    };
  }

  /**
   * Process accelerometer data
   */
  private processAccelerometerData(data: AccelerometerData): void {
    const magnitude = calculateMagnitude(data.x, data.y, data.z);
    
    // Apply low-pass filter
    this.smoothedAcceleration = this.smoothedAcceleration * 0.7 + magnitude * 0.3;

    // Detect peaks (step events)
    if (
      this.smoothedAcceleration > STEP_THRESHOLD &&
      this.lastAcceleration <= STEP_THRESHOLD
    ) {
      this.peakCount++;
      
      // Count as a step
      if (this.peakCount >= STEP_COUNT_THRESHOLD) {
        this.stepCount++;
        this.peakCount = 0;
        this.notifyListeners();
      }
    }

    this.lastAcceleration = this.smoothedAcceleration;
  }

  /**
   * Notify all listeners of step count change
   */
  private notifyListeners(): void {
    this.listeners.forEach((callback) => callback(this.stepCount));
  }
}

// Singleton instance
let stepDetectionService: StepDetectionService | null = null;

export const getStepDetectionService = (): StepDetectionService => {
  if (!stepDetectionService) {
    stepDetectionService = new StepDetectionService();
  }
  return stepDetectionService;
};
