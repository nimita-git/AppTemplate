#!/bin/bash

# Function to list all folders and files recursively
list_folders_files() {
    local folder="$1"
    local depth="$2"

    # Loop through each item in the folder
    for item in "$folder"/*; do
        # Adjust indentation based on depth
        for ((i = 0; i < depth; i++)); do
            printf "|   "
        done

        # Print the item name
        printf "|-- $(basename "$item")"

        # Check if the item is a directory
        if [ -d "$item" ]; then
            echo "/"
            # Recursively list folders and files in the directory
            list_folders_files "$item" $((depth + 1))
        else
            echo
        fi
    done
}

# Check if an argument is provided
if [ $# -ne 1 ]; then
    echo "Usage: $0 <project_folder>"
    exit 1
fi

# Check if the project folder exists
if [ ! -d "$1" ]; then
    echo "Error: Project folder '$1' not found."
    exit 1
fi

# Print the root folder name
echo "$(basename "$1")"

# Capture the output of listing folders and files
output=$(list_folders_files "$1" 1)

# Print output excluding the first line (root folder name)
echo "$output" | tail -n +1

# Check if the user wants to copy the output
read -p "Do you want to copy the output to the clipboard? (y/n): " copy_choice

if [ "$copy_choice" = "y" ]; then
    # Copy output to clipboard based on the operating system
    if command -v xclip &> /dev/null; then
        echo "$output" | tail -n +1 | xclip -selection clipboard
    elif command -v pbcopy &> /dev/null; then
        echo "$output" | tail -n +1 | pbcopy
    else
        echo "Clipboard copying not supported on this system."
    fi
fi
