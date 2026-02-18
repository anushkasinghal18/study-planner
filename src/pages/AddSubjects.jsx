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
                    <ArrowLeft size={20} />
                </Button>
                <h1 className="text-3xl font-bold text-textDark">Add Subjects</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Form Section */}
                <div>
                    <Card className="bg-white">
                        <h2 className="text-xl font-bold mb-6">New Subject Details</h2>
                        <form onSubmit={handleAddSubject} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-textDark mb-1">Subject Name</label>
                                <Input
                                    placeholder="e.g. Database Management Systems"
                                    value={newSubject.name}
                                    onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-textDark mb-1">Difficulty</label>
                                    <select
                                        className="flex h-12 w-full rounded-[10px] border border-gray-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all duration-200"
                                        value={newSubject.difficulty}
                                        onChange={(e) => setNewSubject({ ...newSubject, difficulty: e.target.value })}
                                    >
                                        <option value="Easy">Easy</option>
                                        <option value="Medium">Medium</option>
                                        <option value="Hard">Hard</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-textDark mb-1">Deadline</label>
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
                        <h2 className="text-xl font-bold text-textDark">Added Subjects</h2>
                        <span className="text-sm text-textLight">{subjects.length} subjects</span>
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
                                    <Card className="flex items-center justify-between py-3 px-4 bg-white border border-gray-100/50 hover:border-primary/20 transition-colors">
                                        <div>
                                            <h3 className="font-semibold text-textDark">{subject.name}</h3>
                                            <div className="flex gap-3 text-xs mt-1">
                                                <span className={`px-2 py-0.5 rounded-full ${subject.difficulty === 'Hard' ? 'bg-red-50 text-red-500' :
                                                        subject.difficulty === 'Medium' ? 'bg-orange-50 text-orange-500' :
                                                            'bg-green-50 text-green-500'
                                                    }`}>
                                                    {subject.difficulty}
                                                </span>
                                                <span className="text-textLight">Due: {subject.deadline}</span>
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
                            <div className="text-center py-10 text-gray-400 bg-gray-50 rounded-xl border border-dashed border-gray-200">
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
