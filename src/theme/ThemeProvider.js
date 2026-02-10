import React, { useState, useEffect } from 'react';
import { ThemeContext } from './ThemeContext';
import { COLOR_SCHEME_DARK, COLOR_SCHEME_LIGHT } from './color';
import { Font } from './font';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(COLOR_SCHEME_DARK);
  const [fontFamily, setFontFamily] = useState(Font);
  const [pickedTheme, setPickedTheme] = useState('dark');
  const [isLoader, setIsLoader] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const loadInitialSettings = async () => {
      try {
        const storedTheme = await AsyncStorage.getItem('appTheme');

        if (storedTheme) {
          const newTheme = storedTheme === 'dark' ? COLOR_SCHEME_DARK : COLOR_SCHEME_LIGHT;
          setTheme(newTheme);
          setPickedTheme(storedTheme);
        }

      } catch (e) {
        console.error('Error loading settings:', e);
      } finally {
        setIsReady(true);
      }
    };

    loadInitialSettings();
  }, []);

  const toggleTheme = async () => {
    const newThemeValue = pickedTheme === 'dark' ? 'light' : 'dark';
    const selectedTheme = newThemeValue === 'dark' ? COLOR_SCHEME_DARK : COLOR_SCHEME_LIGHT;

    setTheme(selectedTheme);
    setPickedTheme(newThemeValue);

    try {
      await AsyncStorage.setItem('appTheme', newThemeValue);
    } catch (e) {
      console.error('Error saving theme:', e);
    }
  };

  if (!isReady) return null;

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        fontFamily,
        setFontFamily,
        toggleTheme,
        pickedTheme,
        isLoader,
        setIsLoader,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
