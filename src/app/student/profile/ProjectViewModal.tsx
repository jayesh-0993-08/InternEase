'use client';

import React, { useState } from 'react';
import { Avatar } from '@/components/ui/Avatar';
import styles from './Profile.module.css';

interface Comment {
    id: number;
    username: string;
    text: string;
    avatar: string;
    time: string;
}

interface ProjectViewModalProps {
    isOpen: boolean;
    onClose: () => void;
    project: any;
    user: any;
}

export const ProjectViewModal = ({ isOpen, onClose, project, user }: ProjectViewModalProps) => {
    const [commentText, setCommentText] = useState('');
    const [isLiked, setIsLiked] = useState(false);
    const [comments, setComments] = useState<Comment[]>([
        { id: 1, username: 'alex_dev', text: 'This looks amazing! Great work on the UI 🎨', avatar: '', time: '2h' },
        { id: 2, username: 'sarah_m', text: 'Love the technical stack used here. Which DB are you using?', avatar: '', time: '5h' },
        { id: 3, username: 'intern_ease_ai', text: 'A solid addition to your portfolio! This demonstrates strong skill in frontend architecture.', avatar: '', time: '1d' }
    ]);

    if (!isOpen || !project) return null;

    const handlePostComment = (e: React.FormEvent) => {
        e.preventDefault();
        if (!commentText.trim()) return;

        const newComment: Comment = {
            id: Date.now(),
            username: user.username,
            text: commentText,
            avatar: user.profilePhoto || '',
            time: 'Now'
        };

        setComments(prev => [newComment, ...prev]);
        setCommentText('');
    };

    return (
        <div className={styles.projectModalOverlay} onClick={onClose}>
            <button className={styles.projectModalClose} onClick={onClose}>×</button>
            <div className={styles.projectModalContent} onClick={e => e.stopPropagation()}>
                {/* Image Area */}
                <div className={styles.projectModalImageArea}>
                    <img src={project.image} alt={project.title} className={styles.projectModalImage} />
                </div>

                {/* Sidebar Area */}
                <div className={styles.projectModalSide}>
                    {/* Header */}
                    <div className={styles.projectModalHeader}>
                        <Avatar size="sm" src={user.profilePhoto} fallback={user.firstName} />
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>{user.username}</span>
                            <span style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>Original Project</span>
                        </div>
                        <span style={{ marginLeft: 'auto', cursor: 'pointer', fontWeight: 700 }}>•••</span>
                    </div>

                    {/* Comments Area */}
                    <div className={styles.projectModalComments}>
                        {/* Caption (First Comment) */}
                        <div className={styles.comment}>
                            <Avatar size="sm" src={user.profilePhoto} fallback={user.firstName} />
                            <div className={styles.commentContent}>
                                <span style={{ fontWeight: 700, marginRight: '0.5rem' }}>{user.username}</span>
                                <span>{project.title} - A new project I've been working on to explore {project.title.toLowerCase()}. Really happy with how the architecture turned out! 🚀 #coding #webdev</span>
                                <div style={{ fontSize: '0.7rem', color: 'var(--secondary)', marginTop: '0.5rem' }}>1d</div>
                            </div>
                        </div>

                        {/* Real Comments */}
                        {comments.map(c => (
                            <div key={c.id} className={styles.comment}>
                                <Avatar size="sm" src={c.avatar} fallback={c.username} />
                                <div className={styles.commentContent}>
                                    <span style={{ fontWeight: 700, marginRight: '0.5rem' }}>{c.username}</span>
                                    <span>{c.text}</span>
                                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.25rem' }}>
                                        <span style={{ fontSize: '0.7rem', color: 'var(--secondary)' }}>{c.time}</span>
                                        <span style={{ fontSize: '0.7rem', color: 'var(--secondary)', fontWeight: 600, cursor: 'pointer' }}>Reply</span>
                                    </div>
                                </div>
                                <span style={{ marginLeft: 'auto', fontSize: '0.8rem', cursor: 'pointer', opacity: 0.5 }}>♡</span>
                            </div>
                        ))}
                    </div>

                    {/* Footer / Actions */}
                    <div className={styles.projectModalFooter}>
                        <div className={styles.actionIcons}>
                            <span
                                className={styles.actionIcon}
                                onClick={() => setIsLiked(!isLiked)}
                                style={{ color: isLiked ? '#ff4d4f' : 'inherit' }}
                            >
                                {isLiked ? '❤️' : '♡'}
                            </span>
                            <span className={styles.actionIcon}>💬</span>
                            <span className={styles.actionIcon}>✈️</span>
                            <span className={styles.actionIcon} style={{ marginLeft: 'auto' }}>🔖</span>
                        </div>
                        <div className={styles.likesCount}>
                            {isLiked ? project.likes + 1 : project.likes} likes
                        </div>
                        <div className={styles.postDate}>
                            JANUARY 8, 2026
                        </div>
                    </div>

                    {/* Comment Input */}
                    <form className={styles.commentInputArea} onSubmit={handlePostComment}>
                        <span style={{ fontSize: '1.25rem' }}>😀</span>
                        <input
                            type="text"
                            className={styles.commentInput}
                            placeholder="Add a comment..."
                            value={commentText}
                            onChange={e => setCommentText(e.target.value)}
                        />
                        <button
                            type="submit"
                            className={styles.postCommentBtn}
                            disabled={!commentText.trim()}
                        >
                            Post
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};
