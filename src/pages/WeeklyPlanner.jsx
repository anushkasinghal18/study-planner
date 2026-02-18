import React from 'react';
import Layout from '../components/Layout';
import Card from '../components/ui/Card';

const WeeklyPlanner = () => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const schedule = {
        'Monday': [
            { subject: 'OS', time: '10:00 AM', duration: '2h', color: 'bg-subject-os' },
            { subject: 'DSA', time: '2:00 PM', duration: '1.5h', color: 'bg-subject-dsa' }
        ],
        'Tuesday': [
            { subject: 'DBMS', time: '11:00 AM', duration: '1h', color: 'bg-subject-dbms' }
        ],
        // ... fill other days as needed or leave empty for design demo
    };

    return (
        <Layout>
            <h1 className="text-3xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pastel-primary to-pastel-secondary dark:from-neon-primary dark:to-neon-secondary">
                Weekly Schedule
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {days.map(day => (
                    <Card key={day} className="min-h-[200px] flex flex-col">
                        <h3 className="text-lg font-bold mb-4 border-b border-gray-200 dark:border-white/10 pb-2">
                            {day}
                        </h3>
                        <div className="space-y-3 flex-1">
                            {schedule[day]?.map((slot, index) => (
                                <div key={index} className="p-3 rounded-xl bg-white/50 dark:bg-black/20 border border-gray-100 dark:border-white/5 backdrop-blur-sm">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full text-white ${slot.color}`}>
                                            {slot.subject}
                                        </span>
                                        <span className="text-xs text-pastel-text dark:text-gray-400">{slot.duration}</span>
                                    </div>
                                    <p className="text-sm font-medium">{slot.time}</p>
                                </div>
                            )) || (
                                    <div className="h-full flex items-center justify-center opacity-30 text-sm italic">
                                        Rest Day
                                    </div>
                                )}
                        </div>
                    </Card>
                ))}
            </div>
        </Layout>
    );
};

export default WeeklyPlanner;
