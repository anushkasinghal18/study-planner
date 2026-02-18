import React from 'react';
import Layout from '../components/Layout';
import Badge from '../components/ui/Badge';
import { Flame, CheckCircle, Trophy, Calendar, Star, Target, Zap, Award } from 'lucide-react';

const Achievements = () => {
    const badges = [
        { icon: Flame, label: "3 Day Streak", unlocked: true },
        { icon: CheckCircle, label: "First Task", unlocked: true },
        { icon: Trophy, label: "Level 5", unlocked: false },
        { icon: Calendar, label: "Week Warrior", unlocked: false },
        { icon: Star, label: "Early Bird", unlocked: true },
        { icon: Target, label: "Precision", unlocked: false },
        { icon: Zap, label: "Speedster", unlocked: false },
        { icon: Award, label: "Master Planner", unlocked: false },
    ];

    return (
        <Layout>
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pastel-primary to-pastel-secondary dark:from-neon-primary dark:to-neon-secondary mb-4">
                    Achievements
                </h1>
                <p className="text-pastel-text dark:text-gray-400 max-w-2xl mx-auto">
                    Track your progress and unlock badges as you master your study habits.
                </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {badges.map((badge, index) => (
                    <Badge key={index} {...badge} />
                ))}
            </div>
        </Layout>
    );
};

export default Achievements;
