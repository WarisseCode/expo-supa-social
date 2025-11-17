#!/usr/bin/env node

/**
 * Ce script est utilisé pour réinitialiser le projet à un état vide.
 * Il déplace le répertoire /app vers /app-example et crée un nouveau répertoire /app avec un fichier index.tsx et _layout.tsx.
 * Vous pouvez supprimer le script `reset-project` du package.json et supprimer ce fichier en toute sécurité après l'avoir exécuté.
 */

const fs = require('fs');
const path = require('path');

const root = process.cwd();
const oldDirPath = path.join(root, 'app');
const newDirPath = path.join(root, 'app-example');
const newAppDirPath = path.join(root, 'app');

const indexContent = `import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
    </View>
  );
}
`;

const layoutContent = `import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" />
    </Stack>
  );
}
`;

fs.rename(oldDirPath, newDirPath, (error) => {
    if (error) {
        return console.error(`Erreur lors du renommage du répertoire: ${error}`);
    }
    console.log('/app déplacé vers /app-example.');

    fs.mkdir(newAppDirPath, { recursive: true }, (error) => {
        if (error) {
            return console.error(`Erreur lors de la création du nouveau répertoire app: ${error}`);
        }
        console.log('Nouveau répertoire /app créé.');

        const indexPath = path.join(newAppDirPath, 'index.tsx');
        fs.writeFile(indexPath, indexContent, (error) => {
            if (error) {
                return console.error(`Erreur lors de la création de index.tsx: ${error}`);
            }
            console.log('app/index.tsx créé.');

            const layoutPath = path.join(newAppDirPath, '_layout.tsx');
            fs.writeFile(layoutPath, layoutContent, (error) => {
                if (error) {
                    return console.error(`Erreur lors de la création de _layout.tsx: ${error}`);
                }
                console.log('app/_layout.tsx créé.');
            });
        });
    });
});
