import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import Badge from '../components/ui/Badge';
import { User, CheckCircle, Circle, Flame, Trophy, Calendar, Plus, GripVertical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Reorder, motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
    const navigate = useNavigate();
    const [tasks, setTasks] = useState([
        { id: '1', subject: 'OS', title: 'Start Memory Management', duration: '2 hrs', completed: false, xp: 50, color: 'bg-subject-os' },
        { id: '2', subject: 'DBMS', title: 'Revise Normalization', duration: '1 hr', completed: false, xp: 30, color: 'bg-subject-dbms' },
        { id: '3', subject: 'DSA', title: 'Practice Graph Problems', duration: '1.5 hrs', completed: false, xp: 40, color: 'bg-subject-dsa' },
    ]);
    const [xp, setXp] = useState(340);
    const [streak, setStreak] = useState(5);

    const toggleTask = (id) => {
        setTasks(tasks.map(t => {
            if (t.id === id) {
                const newCompleted = !t.completed;
                if (newCompleted) setXp(prev => prev + t.xp);
                else setXp(prev => prev - t.xp);
                return { ...t, completed: newCompleted };
            }
            return t;
        }));
    };

    return (
        <Layout>
            {/* Top Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pastel-primary to-pastel-secondary dark:from-neon-primary dark:to-neon-secondary mb-2">
                        Good evening, Anushka
                    </h1>
                    <p className="text-pastel-text dark:text-gray-400">Ready to level up your knowledge?</p>
                </div>

                <div className="flex gap-4">
                    <div className="flex items-center gap-2 px-4 py-2 bg-orange-100/50 dark:bg-orange-500/10 rounded-xl border border-orange-200 dark:border-orange-500/20">
                        <Flame className="text-orange-500 animate-pulse" size={24} />
                        <div>
                            <span className="block text-lg font-bold text-orange-600 dark:text-orange-400 leading-none">{streak}</span>
                            <span className="text-xs text-orange-400 dark:text-orange-500/80 uppercase font-bold">Day Streak</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Stats & Missions */}
                <div className="lg:col-span-2 space-y-8">
                    {/* XP Progress */}
                    <Card className="relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Trophy size={120} />
                        </div>
                        <div className="relative z-10">
                            <h3 className="text-xl font-bold mb-1">Level 2 Student</h3>
                            <ProgressBar value={xp} max={500} label="Current XP" className="mt-4" />
                            <p className="text-sm mt-2 text-right opacity-70">Next Level: 500 XP</p>
                        </div>
                    </Card>

                    {/* Today's Missions (DnD) */}
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                <CheckCircle className="text-pastel-secondary dark:text-neon-secondary" />
                                Today's Missions
                            </h2>
                            <Button size="sm" variant="ghost" onClick={() => navigate('/add-subjects')}>
                                <Plus size={18} /> Add Task
                            </Button>
                        </div>

                        <Reorder.Group axis="y" values={tasks} onReorder={setTasks} className="space-y-4">
                            {tasks.map((task) => (
                                <Reorder.Item key={task.id} value={task}>
                                    <Card className={`flex items-center gap-4 p-4 cursor-grab active:cursor-grabbing hover:scale-[1.02] ${task.completed ? 'opacity-60' : ''}`}>
                                        <GripVertical className="text-gray-400" />

                                        <div
                                            onClick={() => toggleTask(task.id)}
                                            className={`cursor-pointer transition-colors ${task.completed ? 'text-pastel-secondary dark:text-neon-secondary' : 'text-gray-300'}`}
                                        >
                                            {task.completed ? <CheckCircle size={28} className="fill-current" /> : <Circle size={28} />}
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex justify-between items-start">
                                                <h4 className={`font-bold text-lg ${task.completed ? 'line-through decoration-2 decoration-gray-400' : ''}`}>
                                                    {task.title}
                                                </h4>
                                                <span className={`text-xs font-bold px-2 py-1 rounded-full text-white ${task.color}`}>
                                                    {task.subject}
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-center mt-1">
                                                <span className="text-sm opacity-70 flex items-center gap-1">
                                                    <Calendar size={14} /> {task.duration}
                                                </span>
                                                <span className="text-xs font-bold text-pastel-primary dark:text-neon-primary bg-pastel-primary/10 dark:bg-neon-primary/10 px-2 py-1 rounded">
                                                    +{task.xp} XP
                                                </span>
                                            </div>
                                        </div>
                                    </Card>
                                </Reorder.Item>
                            ))}
                        </Reorder.Group>
                    </div>
                </div>

                {/* Right Column - Badges & Quick Actions */}
                <div className="space-y-8">
                    <Card>
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <Trophy size={20} className="text-yellow-500" /> Achievements
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <Badge icon={Flame} label="3 Day Streak" unlocked={true} />
                            <Badge icon={CheckCircle} label="First Task" unlocked={true} />
                            <Badge icon={Trophy} label="Level 5" unlocked={false} />
                            <Badge icon={Calendar} label="Week Warrior" unlocked={false} />
                        </div>
                        <Button variant="outline" className="w-full mt-6" onClick={() => navigate('/achievements')}>
                            View All Badges
                        </Button>
                    </Card>

                    <Card className="bg-gradient-to-br from-pastel-primary/20 to-pastel-secondary/20 dark:from-neon-primary/20 dark:to-neon-secondary/20 border-pastel-primary/30 dark:border-neon-primary/30">
                        <h3 className="text-xl font-bold mb-2">Weekly Plan</h3>
                        <p className="text-sm opacity-80 mb-4">You have 40% of your weekly goals completed.</p>
                        <Button className="w-full" onClick={() => navigate('/weekly-planner')}>
                            Open Planner
                        </Button>
                    </Card>
                </div>
            </div>
        </Layout>
    );
};

export default Dashboard;
