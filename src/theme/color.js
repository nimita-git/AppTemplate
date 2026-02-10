import React, {Component} from 'react';

export const COLORS = {
  white: '#ffffff',
  black: '#000000',
  blue: '#0355d5',
 

};

export const COLOR_SCHEME_LIGHT = {
  HEADER_COLOR:'#f7b1e4',
  APP_THEME_COLOR:'#ffffff',
  APP_THEME_FONT:'#000000',
  ...COLORS
};

export const COLOR_SCHEME_DARK = {
  HEADER_COLOR:'#1a271f',
  APP_THEME_COLOR:'#ffffff',
  APP_THEME_FONT:'#ffffff',
  ...COLORS
};

export const DarkTheme = COLOR_SCHEME_DARK;
export const LightTheme = COLOR_SCHEME_LIGHT;
