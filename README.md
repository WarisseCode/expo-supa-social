# Application de Réseau Social

[![NodeJS Version](https://img.shields.io/badge/node-22.1.0-green)](https://nodejs.org/en/download/package-manager) [![Expo Version](https://img.shields.io/badge/expo-51.0.25-blue)](https://react.dev) [![React Native Version](https://img.shields.io/badge/react%20native-0.74.4-blue)](https://vite.dev) [![Java Version](https://img.shields.io/badge/java-11-blue)](https://vite.dev)

![Image](https://codewithnomi.com/_next/image?url=https%3A%2F%2Fus-east-1-shared-usea1-02.graphassets.com%2Fclypunsq001nf07lec15b85ic%2Fclyve9g3o798h07l90hen5o5e&w=1080&q=75)

## Configuration

### Commandes du Terminal

1. [Installer Node JS](https://nodejs.org/en/download/)
1. [Installer Android Studio](https://developer.android.com/studio/)
1. [Installer Xcode](https://developer.apple.com/xcode/)
1. [Installer le développement Java](https://www.oracle.com/java/technologies/downloads/)
1. Télécharger ou cloner ce dépôt
1. Installer les dépendances

    ```bash
    npm install
    ```

1. Démarrer sur Android

    ```bash
    npm run android
    ```

1. Démarrer sur IOS

    ```bash
    npm run ios
    ```

## Utilisation:

Structure des dossiers:

-   **`app`**: Une mise en page est un écran et _layout.tsx est un composant de mise en page qui empile les écrans.
-   **`assets`**: Polices, icônes SVG, images qui doivent être importées directement dans le code source du bundle.
-   **`components`**: Composants réutilisables écrits en React.JS.
-   **`constants`**: Couleurs constantes, dimensions dans l'application.
-   **`context`**: État global dans votre application React.
-   **`helpers`**: Fonctions de support d'échelle, etc.
-   **`lib`**: Configuration de connexion à la base de données.
-   **`services`**: Scripts pour les requêtes vers la base de données avec les modèles.

Les autres fichiers (tels que `.prettierrc`, `tsconfig.json`) sont des configurations pour les bibliothèques utilisées dans votre application. Consultez la documentation de la bibliothèque pour apprendre à les utiliser.
