import { supabase } from '@/lib/supabase';
import { uploadFile } from './imageServices';

export const createOrUpdatePost = async (post: any) => {
    try {
        /** Télécharger l'image */
        if (post.file && typeof post.file === 'object') {
            let isImage = post?.file?.type === 'image';
            let folderName = isImage ? 'postImages' : 'postVideos';

            let fileResult = await uploadFile(folderName, post?.file?.uri, isImage);
            if (fileResult.success) {
                post.file = fileResult.data;
            } else {
                return fileResult;
            }
        }

        const { data, error } = await supabase.from('posts').upsert(post).select().single();

        if (error) {
            console.log('Erreur de création de publication >>:', error);
            return { msg: 'Impossible de créer votre publication', success: false };
        }

        return { data, success: true };
    } catch (error) {
        console.log('Erreur de création de publication >>:', error);
        return { msg: 'Impossible de créer votre publication', success: false };
    }
};

export const fetchPosts = async (limit = 10, userId?: string) => {
    try {
        if (userId) {
            const { data, error } = await supabase
                .from('posts')
                .select(`*, user: users (id, name, image), postLikes (*), comments (count)`)
                .order('created_at', { ascending: false })
                .eq('userId', userId)
                .limit(limit);

            if (error) {
                console.log('Fetch posts error >>:', error);
                return { msg: 'Could not fetch the posts', success: false };
            }

            return { data, success: true };
        } else {
            const { data, error } = await supabase
                .from('posts')
                .select(`*, user: users (id, name, image), postLikes (*), comments (count)`)
                .order('created_at', { ascending: false })
                .limit(limit);

            if (error) {
                console.log('Fetch posts error >>:', error);
                return { msg: 'Could not fetch the posts', success: false };
            }

            return { data, success: true };
        }
    } catch (error) {
        console.log('Erreur de récupération des publications >>:', error);
        return { msg: 'Impossible de récupérer les publications', success: false };
    }
};

export const fetchPostDetails = async (postId: string) => {
    try {
        const { data, error } = await supabase
            .from('posts')
            .select(`*, user: users (id, name, image), postLikes (*), comments (*, user: users(id, name, image))`)
            .eq('id', postId)
            .order('created_at', { ascending: false, foreignTable: 'comments' })
            .single();

        if (error) {
            console.log('Erreur de récupération du détail de la publication >>:', error);
            return { msg: 'Impossible de récupérer le détail de la publication', success: false };
        }

        return { data, success: true };
    } catch (error) {
        console.log('Erreur de récupération du détail de la publication >>:', error);
        return { msg: 'Impossible de récupérer le détail de la publication', success: false };
    }
};

export const createPostLike = async (postLike: any) => {
    try {
        const { data, error } = await supabase.from('postLikes').insert(postLike).select().single();

        if (error) {
            console.log('Erreur de like de publication >>:', error);
            return { msg: 'Impossible de créer le like de la publication', success: false };
        }

        return { data, success: true };
    } catch (error) {
        console.log('Erreur de like de publication >>:', error);
        return { msg: 'Impossible de créer le like de la publication', success: false };
    }
};

export const removePostLike = async (postId: string, userId?: string) => {
    try {
        const { error } = await supabase.from('postLikes').delete().eq('userId', userId).eq('postId', postId);

        if (error) {
            console.log('Erreur de like de publication >>:', error);
            return { msg: 'Impossible de supprimer le like de la publication', success: false };
        }

        return { success: true };
    } catch (error) {
        console.log('Post like error >>:', error);
        return { msg: 'Could not remove the post like', success: false };
    }
};

export const createPostComment = async (comment: any) => {
    try {
        const { data, error } = await supabase.from('comments').insert(comment).select().single();

        if (error) {
            console.log('Erreur de commentaire >>:', error);
            return { msg: 'Impossible de créer le commentaire', success: false };
        }

        return { data, success: true };
    } catch (error) {
        console.log('Post like error >>:', error);
        return { msg: 'Could not create comment', success: false };
    }
};

export const removePostComment = async (commentId: any) => {
    try {
        const { error } = await supabase.from('comments').delete().eq('id', commentId);

        if (error) {
            console.log('Erreur de commentaire >>:', error);
            return { msg: 'Impossible de supprimer le commentaire', success: false };
        }

        return { success: true };
    } catch (error) {
        console.log('Comment error >>:', error);
        return { msg: 'Could not remove the comment', success: false };
    }
};

export const removePost = async (postId: any) => {
    try {
        const { error } = await supabase.from('posts').delete().eq('id', postId);

        if (error) {
            console.log('Erreur de suppression de publication >>:', error);
            return { msg: 'Impossible de supprimer la publication', success: false };
        }

        return { success: true };
    } catch (error) {
        console.log('Erreur de suppression >>:', error);
        return { msg: 'Impossible de supprimer la publication', success: false };
    }
};
