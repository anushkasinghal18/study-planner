import React, { useState } from 'react';
import Layout from '../components/Layout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { Plus, X, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const AddSubjects = () => {
    const navigate = useNavigate();
    const [subjects, setSubjects] = useState([
        { id: 1, name: 'Operating Systems', difficulty: 'Hard', deadline: '2023-11-20' },
    ]);
    const [newSubject, setNewSubject] = useState({ name: '', difficulty: 'Medium', deadline: '' });

    const handleAddSubject = (e) => {
        e.preventDefault();
        if (!newSubject.name || !newSubject.deadline) return;
        setSubjects([...subjects, { ...newSubject, id: Date.now() }]);
        setNewSubject({ name: '', difficulty: 'Medium', deadline: '' });
    };

    const removeSubject = (id) => {
        setSubjects(subjects.filter(s => s.id !== id));
    };

    return (
        <Layout>
            <div className="flex items-center gap-4 mb-8">
                <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
                    <ArrowLeft size={20} className="text-pastel-text dark:text-neon-text" />
                </Button>
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pastel-primary to-pastel-secondary dark:from-neon-primary dark:to-neon-secondary">
                    Add Subjects
                </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Form Section */}
                <div>
                    <Card>
                        <h2 className="text-xl font-bold mb-6">New Subject Details</h2>
                        <form onSubmit={handleAddSubject} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1 opacity-80">Subject Name</label>
                                <Input
                                    placeholder="e.g. Database Management Systems"
                                    value={newSubject.name}
                                    onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1 opacity-80">Difficulty</label>
                                    <select
                                        className="flex h-12 w-full rounded-xl border border-white/20 bg-white/50 dark:bg-black/20 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pastel-primary dark:focus-visible:ring-neon-primary transition-all duration-200"
                                        value={newSubject.difficulty}
                                        onChange={(e) => setNewSubject({ ...newSubject, difficulty: e.target.value })}
                                    >
                                        <option value="Easy" className="text-black">Easy</option>
                                        <option value="Medium" className="text-black">Medium</option>
                                        <option value="Hard" className="text-black">Hard</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1 opacity-80">Deadline</label>
                                    <Input
                                        type="date"
                                        value={newSubject.deadline}
                                        onChange={(e) => setNewSubject({ ...newSubject, deadline: e.target.value })}
                                    />
                                </div>
                            </div>

                            <Button type="submit" className="w-full mt-2">
                                <Plus size={18} className="mr-2" />
                                Add Subject
                            </Button>
                        </form>
                    </Card>
                </div>

                {/* List Section */}
                <div>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold">Added Subjects</h2>
                        <span className="text-sm opacity-70">{subjects.length} subjects</span>
                    </div>

                    <div className="space-y-3">
                        <AnimatePresence>
                            {subjects.map((subject) => (
                                <motion.div
                                    key={subject.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, height: 0 }}
                                    layout
                                >
                                    <Card className="flex items-center justify-between py-3 px-4 !bg-white/40 dark:!bg-white/5 border border-white/20 hover:border-pastel-primary/50 dark:hover:border-neon-primary/50">
                                        <div>
                                            <h3 className="font-semibold">{subject.name}</h3>
                                            <div className="flex gap-3 text-xs mt-1">
                                                <span className={`px-2 py-0.5 rounded-full ${subject.difficulty === 'Hard' ? 'bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400' :
                                                    subject.difficulty === 'Medium' ? 'bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400' :
                                                        'bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400'
                                                    }`}>
                                                    {subject.difficulty}
                                                </span>
                                                <span className="opacity-70">Due: {subject.deadline}</span>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => removeSubject(subject.id)}
                                            className="text-gray-400 hover:text-red-500 transition-colors p-2"
                                        >
                                            <X size={18} />
                                        </button>
                                    </Card>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {subjects.length === 0 && (
                            <div className="text-center py-10 opacity-50 bg-gray-50/50 dark:bg-white/5 rounded-xl border border-dashed border-gray-300 dark:border-white/10">
                                No subjects added yet
                            </div>
                        )}
                    </div>
                    <div className="mt-8 flex justify-end">
                        <Button onClick={() => navigate('/weekly-planner')} variant="secondary">
                            Generate Weekly Plan
                        </Button>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default AddSubjects;
