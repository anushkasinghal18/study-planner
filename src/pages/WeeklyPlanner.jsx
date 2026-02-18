import React from 'react';
import Layout from '../components/Layout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { ArrowLeft, RefreshCw, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WeeklyPlanner = () => {
    const navigate = useNavigate();
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    // Mock data for the schedule
    const schedule = {
        Monday: [
            { subject: 'OS', duration: '2h', color: 'bg-primary/10 text-primary border-primary/20' },
            { subject: 'DBMS', duration: '1h', color: 'bg-secondary/10 text-secondary border-secondary/20' }
        ],
        Tuesday: [
            { subject: 'DSA', duration: '1.5h', color: 'bg-accent/10 text-accent border-accent/20' },
            { subject: 'Math', duration: '2h', color: 'bg-blue-50 text-blue-500 border-blue-100' }
        ],
        Wednesday: [
            { subject: 'OS', duration: '1h', color: 'bg-primary/10 text-primary border-primary/20' },
        ],
        Thursday: [
            { subject: 'DBMS', duration: '2h', color: 'bg-secondary/10 text-secondary border-secondary/20' },
            { subject: 'DSA', duration: '1h', color: 'bg-accent/10 text-accent border-accent/20' }
        ],
        Friday: [
            { subject: 'Project', duration: '3h', color: 'bg-purple-50 text-purple-600 border-purple-100' }
        ],
        Saturday: [
            { subject: 'Revision', duration: '2h', color: 'bg-orange-50 text-orange-500 border-orange-100' }
        ],
        Sunday: [
            { subject: 'Mock Test', duration: '2h', color: 'bg-red-50 text-red-500 border-red-100' }
        ]
    };

    return (
        <Layout>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => navigate('/add-subjects')}>
                        <ArrowLeft size={20} />
                    </Button>
                    <h1 className="text-3xl font-bold text-textDark">Your Weekly Plan</h1>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="gap-2">
                        <RefreshCw size={16} />
                        Regenerate
                    </Button>
                    <Button variant="primary" className="gap-2" onClick={() => navigate('/')}>
                        Save Plan
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4">
                {days.map((day) => (
                    <div key={day} className="flex flex-col gap-3">
                        <div className="text-center font-semibold text-textDark bg-white py-2 rounded-lg shadow-sm border border-gray-100">
                            {day.slice(0, 3)}
                        </div>
                        <div className="space-y-3 h-full min-h-[150px] bg-gray-50/50 rounded-xl p-2 border border-dashed border-gray-200">
                            {schedule[day]?.map((item, index) => (
                                <div
                                    key={index}
                                    className={`p-3 rounded-lg border text-sm font-medium shadow-sm cursor-pointer hover:shadow-md transition-all ${item.color}`}
                                >
                                    <div className="font-bold">{item.subject}</div>
                                    <div className="opacity-80 text-xs">{item.duration}</div>
                                </div>
                            ))}
                            {(!schedule[day] || schedule[day].length === 0) && (
                                <div className="h-full flex items-center justify-center text-xs text-gray-400 italic">
                                    Rest Day
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </Layout>
    );
};

export default WeeklyPlanner;
