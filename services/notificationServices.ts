import { supabase } from '@/lib/supabase';

export const createNotification = async (notification: any) => {
    try {
        const { data, error } = await supabase.from('notifications').insert(notification).select().single();

        if (error) {
            console.log('Erreur de notification >>:', error);
            return { msg: 'Impossible de créer la notification', success: false };
        }

        return { data, success: true };
    } catch (error) {
        console.log('Erreur de notification >>:', error);
        return { msg: 'Impossible de créer la notification', success: false };
    }
};

export const fetchNotifications = async (receiverId?: string) => {
    try {
        const { data, error } = await supabase
            .from('notifications')
            .select(`*, sender: senderId(id, name, image)`)
            .eq('receiverId', receiverId)
            .order('created_at', { ascending: false });

        if (error) {
            console.log('Erreur de récupération des notifications >>:', error);
            return { msg: 'Impossible de récupérer les notifications', success: false };
        }

        return { data, success: true };
    } catch (error) {
        console.log('Erreur de récupération des notifications >>:', error);
        return { msg: 'Impossible de récupérer les notifications', success: false };
    }
};
