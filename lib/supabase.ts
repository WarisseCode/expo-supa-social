import 'react-native-url-polyfill/auto';
import { AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

import { supabaseAnonKey, supabaseUrl } from '@/constants';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        autoRefreshToken: true,
        detectSessionInUrl: false,
        persistSession: true,
        storage: AsyncStorage,
    },
});

// Indique à Supabase Auth de rafraîchir continuellement la session automatiquement
// si l'application est au premier plan. Lorsque ceci est ajouté, vous continuerez
// à recevoir des événements `onAuthStateChange` avec l'événement `TOKEN_REFRESHED` ou
// `SIGNED_OUT` si la session de l'utilisateur est terminée. Ceci ne doit
// être enregistré qu'une seule fois.
AppState.addEventListener('change', (state) => {
    if (state === 'active') {
        supabase.auth.startAutoRefresh();
    } else {
        supabase.auth.stopAutoRefresh();
    }
});
