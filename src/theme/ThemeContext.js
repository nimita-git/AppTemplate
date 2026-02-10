import React from 'react';

export const ThemeContext = React.createContext({
  theme: {},
  fontFamily: {},
  setTheme: () => {},
  setFontFamily: () => {},
  pickedTheme:{},
  });
