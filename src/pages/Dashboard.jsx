import React, { useState } from 'react';
import Layout from '../components/Layout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import { User, CheckCircle, Circle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();
    const [tasks, setTasks] = useState([
        { id: 1, subject: 'OS', duration: '2 hrs', completed: false },
        { id: 2, subject: 'DBMS', duration: '1 hr', completed: false },
        { id: 3, subject: 'DSA', duration: '1.5 hrs', completed: false },
    ]);

    const toggleTask = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    return (
        <Layout>
            {/* Top Navbar */}
            <div className="flex justify-between items-center mb-10">
                <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                    Smart Study Planner
                </h1>
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-primary shadow-soft">
                    <User size={20} />
                </div>
            </div>

            {/* Greeting */}
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-textDark mb-2">
                    Good evening, <span className="text-primary">Anushka</span>
                </h1>
                <p className="text-textLight">Ready to crush your goals today?</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Weekly Progress Card */}
                <Card className="flex flex-col justify-between h-full bg-white">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h3 className="text-xl font-bold text-textDark mb-1">Weekly Progress</h3>
                            <p className="text-textLight text-sm">You're doing great!</p>
                        </div>
                        <div className="bg-green-50 text-secondary px-3 py-1 rounded-full text-sm font-medium">
                            On Track
                        </div>
                    </div>

                    <div className="mt-auto">
                        <div className="flex justify-between mb-2">
                            <span className="text-2xl font-bold text-textDark">65%</span>
                            <span className="text-textLight text-sm self-end">Target: 80%</span>
                        </div>
                        <ProgressBar value={65} />
                    </div>
                </Card>

                {/* Today's Tasks Card */}
                <Card className="h-full bg-white">
                    <h3 className="text-xl font-bold text-textDark mb-4">Today's Tasks</h3>
                    <div className="space-y-3">
                        {tasks.map((task) => (
                            <div
                                key={task.id}
                                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border border-transparent hover:border-gray-100"
                                onClick={() => toggleTask(task.id)}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`transition-colors duration-200 ${task.completed ? 'text-secondary' : 'text-gray-300'}`}>
                                        {task.completed ? <CheckCircle size={22} className="fill-current" /> : <Circle size={22} />}
                                    </div>
                                    <span className={`font-medium ${task.completed ? 'text-gray-400 line-through' : 'text-textDark'}`}>
                                        {task.subject}
                                    </span>
                                </div>
                                <span className="text-sm text-textLight bg-gray-100 px-2 py-1 rounded-md">
                                    {task.duration}
                                </span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Action Button */}
            <div className="fixed bottom-8 left-0 right-0 flex justify-center px-6 md:static md:flex md:justify-start">
                <Button
                    onClick={() => navigate('/add-subjects')}
                    className="w-full md:w-auto shadow-lg shadow-primary/30"
                >
                    Generate New Plan
                </Button>
            </div>
        </Layout>
    );
};

export default Dashboard;
