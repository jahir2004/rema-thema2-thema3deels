/**
 * Authentication Screens Styling
 * 
 * Styling voor de login en registratie schermen
 * Bevat styling voor:
 * - Container en layout elementen
 * - Header met titel en ondertitel
 * - Formulier elementen (input velden, labels)
 * - Knoppen (login, register)
 * - Error meldingen
 * - Footer elementen
 */

import { StyleSheet } from 'react-native';

/**
 * Algemene layout en container styling
 */
export const authLayoutStyles = StyleSheet.create({
  // Hoofd container
  container: {
    flex: 1,
  },
  
  // Content area
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },

  // Header sectie
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.7,
  },

  // Footer sectie
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerLinkText: {
    fontWeight: '600',
  },
});

/**
 * Formulier styling (input velden, labels, buttons)
 */
export const authFormStyles = StyleSheet.create({
  // Formulier container
  form: {
    gap: 16,
  },

  // Input groep (label + input)
  inputGroup: {
    gap: 8,
  },
  
  // Label styling
  label: {
    fontSize: 14,
    fontWeight: '500',
  },

  // Input veld styling
  input: {
    borderWidth: 2,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  
  // Lichte input achtergrond
  inputLightBackground: {
    backgroundColor: '#f5f5f5',
  },
  
  // Donkere input achtergrond  
  inputDarkBackground: {
    backgroundColor: '#1a1a1a',
  },

  // Primaire actie knop (login/register)
  primaryButton: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  
  // Button tekst
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

/**
 * Error meldingen styling
 */
export const authErrorStyles = StyleSheet.create({
  // Error container
  errorBox: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    borderColor: '#d32f2f',
  },
  
  // Error tekst
  errorText: {
    color: '#d32f2f',
  },
});

/**
 * Utility functies voor dynamische styling
 */
export const getInputStyle = (colorScheme: 'light' | 'dark' | null | undefined, colors: any) => {
  const isDark = colorScheme === 'dark';
  return [
    authFormStyles.input,
    {
      color: colors[colorScheme ?? 'light'].text,
      backgroundColor: isDark ? '#1a1a1a' : '#f5f5f5',
      borderColor: colors[colorScheme ?? 'light'].tint,
    }
  ];
};

export const getButtonStyle = (colorScheme: 'light' | 'dark' | null | undefined, colors: any, opacity: number = 1) => {
  return [
    authFormStyles.primaryButton,
    {
      backgroundColor: colors[colorScheme ?? 'light'].tint,
      opacity,
    }
  ];
};