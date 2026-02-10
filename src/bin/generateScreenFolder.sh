#!/bin/bash

# Get the directory containing the script
scriptDir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
currentDir="${PWD}"

# Append the new screen in MainRoute.js before </Stack.Navigator>
# mainRouteFile="$currentDir/src/routes/routes/MainRoute.js"
# newScreenLine="      <Stack.Screen\n        options={Options}\n        name=\"$folderName\"\n        component={MainScreens.$folderName}\n      />"

# if ! grep -q "$newScreenLine" "$mainRouteFile"; then
#   sed -i '' "/<\/Stack.Navigator>/s/.*/$newScreenLine\n&/" "$mainRouteFile"
# fi

# Check if a destination path and folder name are provided
if [ -z "$1" ] || [ -z "$2" ]; then
  echo "Usage: $0 <DestinationPath> <FolderName>"
  exit 1
fi

# Assign the provided destination path and folder name
destinationPath="$1"
folderName="$2"

# Check if the import statement already exists before appending to index.js
importStatement="import ${folderName}Screen from './${folderName}';"
indexFile="$destinationPath/index.js"

if ! grep -q "$importStatement" "$indexFile"; then
  # Prepend the import statement to the file
  tmpFile=$(mktemp)
  echo -e "$importStatement\n$(cat $indexFile)" > "$tmpFile"
  mv "$tmpFile" "$indexFile"
fi
# Append the export statement to index.js
exportStatement="  ${folderName}: ${folderName}Screen,"
if ! grep -q "${folderName}:" "$indexFile"; then
  # Insert the export statement after the last occurrence of "};"
  sed -i '' "/};/s/};/$exportStatement\n&/" "$indexFile"
else
  # If "}; is not found, append the export statement at the end
  echo -e "\n$exportStatement\n};" >> "$indexFile"
fi

# Create the folder using an absolute path
mkdir -p "$destinationPath/$folderName"

# Create Components and Style folders
mkdir "$destinationPath/$folderName/Components"
mkdir "$destinationPath/$folderName/Style"

# Create index.js file with React Native component code
echo "import {View, Text, TouchableOpacity} from 'react-native';
import React, {useContext} from 'react';
import {styles as ${folderName}Style} from './Style';
import {ThemeContext} from '../../../theme/ThemeContext';

const ${folderName}Screen = props => {
  const {navigation} = props;
  const {theme,fontFamily} = useContext(ThemeContext);
  const styles = ${folderName}Style(theme,fontFamily);
  return (
    <View style={styles.container}>
      <Text style={styles.Title}>${folderName}Screen </Text>
    </View>
  );
};

export default ${folderName}Screen;
" > "$destinationPath/$folderName/index.js"

# Create Style/index.js file with styles code
echo "import {StyleSheet} from 'react-native';

export const styles = (theme,fontFamily) =>
  StyleSheet.create({
    container: {
      height: '100%',
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme?.BackGround?.Primary,
    },
    Title: {
      color: theme?.Text?.Primary,
fontFamily: fontFamily?.Bold,
    },
    Button: {
      backgroundColor: theme?.Button?.Primary,
      width: '75%',
      paddingVertical: '5%',
      paddingHorizontal: '1%',
      alignSelf: 'center',
      alignItems: 'center',
      justifyContent: 'center',
      marginVertical: '2%',
      borderRadius: 15,
    },
    Buttontext: {
      color: theme?.ButtonText?.Primary,
    },
  });
" > "$destinationPath/$folderName/Style/index.js"



echo "Folder '$folderName' created successfully in '$destinationPath'!"
