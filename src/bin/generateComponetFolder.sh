#!/bin/bash

# Ensure two arguments are provided
if [ "$#" -ne 2 ]; then
  echo "Usage: $0 <pathname> <folder_name>"
  exit 1
fi

# Assign arguments to variables
pathname="$1"
folder_name="$2"

# Create the folder
mkdir -p "$pathname/$folder_name"

# Content for index.js
index_content=$(cat <<-END
import {View, Text} from 'react-native';
import React, {useContext} from 'react';
import {styles as ${folder_name}Style} from './style';
import {ThemeContext} from '../../../../../theme/ThemeContext';

const ${folder_name} = props => {
  const {navigation} = props;
  const {theme, fontFamily} = useContext(ThemeContext);
  const styles = ${folder_name}Style(theme, fontFamily);
  return (
    <View style={styles.container}>
      <Text>${folder_name}</Text>
    </View>
  );
};

export default ${folder_name};
END
)

# Content for style.js
style_content=$(cat <<-END
import {StyleSheet} from 'react-native';

export const styles = (theme, fontFamily) =>
  StyleSheet.create({
    container: {
      // Your styles here
    },
  });
END
)

# Replace IconAndTitle with the provided folder name
index_content="${index_content//IconAndTitle/$folder_name}"
style_content="${style_content//IconAndTitle/$folder_name}"

# Create the index.js file
echo "$index_content" > "$pathname/$folder_name/index.js"

# Create the style.js file
echo "$style_content" > "$pathname/$folder_name/style.js"

echo "Folder '$folder_name' created at '$pathname' with 'index.js' and 'style.js' files."
