import React, { useState } from 'react';
import './Mood.css';

const Mood = () => {
    const [mood, setMood] = useState('');

    // Predefined exercise data for each mood
    const exerciseData = {
        Happy: [
            {
                name: 'Dancing',
                calories: 300,
                timeLimit: 30,
                description: 'Dancing is a fun way to lift your mood and burn calories!',
                image: 'https://example.com/images/dancing.jpg',
            },
            {
                name: 'Jogging',
                calories: 400,
                timeLimit: 40,
                description: 'A great way to clear your mind and stay fit.',
                image: 'https://example.com/images/jogging.jpg',
            },
            {
                name: 'Cycling',
                calories: 350,
                timeLimit: 45,
                description: 'Cycling is an excellent way to get outdoors and stay healthy.',
                image: 'https://example.com/images/cycling.jpg',
            },
            {
                name: 'Swimming',
                calories: 500,
                timeLimit: 60,
                description: 'Swimming is a full-body workout that improves fitness and mood.',
                image: 'https://example.com/images/swimming.jpg',
            },
            {
                name: 'Yoga',
                calories: 250,
                timeLimit: 40,
                description: 'Yoga helps relax the mind and body, increasing happiness and flexibility.',
                image: 'https://example.com/images/yoga.jpg',
            },
        ],
        Sad: [
            {
                name: 'Yoga',
                calories: 200,
                timeLimit: 30,
                description: 'Gentle stretches and breathing to improve mental health.',
                image: 'https://example.com/images/yoga-sad.jpg',
            },
            {
                name: 'Walking',
                calories: 250,
                timeLimit: 30,
                description: 'A peaceful walk to relieve stress and improve mood.',
                image: 'https://example.com/images/walking.jpg',
            },
            {
                name: 'Meditation',
                calories: 100,
                timeLimit: 20,
                description: 'Meditation helps calm your mind and reduce sadness.',
                image: 'https://example.com/images/meditation.jpg',
            },
            {
                name: 'Stretching',
                calories: 150,
                timeLimit: 25,
                description: 'Simple stretches to relieve tension and promote relaxation.',
                image: 'https://example.com/images/stretching.jpg',
            },
            {
                name: 'Breathing Exercises',
                calories: 50,
                timeLimit: 15,
                description: 'Breathing exercises help with emotional regulation and calm the mind.',
                image: 'https://example.com/images/breathing.jpg',
            },
        ],
        Energetic: [
            {
                name: 'HIIT',
                calories: 600,
                timeLimit: 20,
                description: 'High intensity workout for fast results and endurance.',
                image: 'https://example.com/images/hiit.jpg',
            },
            {
                name: 'Cycling',
                calories: 500,
                timeLimit: 45,
                description: 'Cycling helps build stamina and burn calories.',
                image: 'https://example.com/images/cycling-energetic.jpg',
            },
            {
                name: 'Boxing',
                calories: 700,
                timeLimit: 30,
                description: 'Boxing improves strength and energy levels.',
                image: 'https://example.com/images/boxing.jpg',
            },
            {
                name: 'Running',
                calories: 600,
                timeLimit: 40,
                description: 'Running helps with endurance and boosts energy levels.',
                image: 'https://example.com/images/running.jpg',
            },
            {
                name: 'Jump Rope',
                calories: 450,
                timeLimit: 20,
                description: 'Jump rope is a fun and intense way to burn calories quickly.',
                image: 'https://example.com/images/jump-rope.jpg',
            },
        ],
        Stressed: [
            {
                name: 'Meditation',
                calories: 100,
                timeLimit: 20,
                description: 'A mental exercise to reduce stress and calm your mind.',
                image: 'https://tse1.mm.bing.net/th?id=OIP.ISE5q72fTVTUnC3utiO0LQHaFV&pid=Api&P=0&h=180',
            },
            {
                name: 'Tai Chi',
                calories: 200,
                timeLimit: 30,
                description: 'Tai Chi is a gentle martial art to reduce stress and improve focus.',
                image: 'https://tse2.mm.bing.net/th?id=OIP.YuXVS6_2l8eWIFKcNE81RAHaFB&pid=Api&P=0&h=180',
            },
            {
                name: 'Deep Breathing',
                calories: 50,
                timeLimit: 15,
                description: 'Deep breathing exercises help activate the parasympathetic nervous system.',
                image: 'https://www.sacredearthjourneys.ca/blog/wp-content/uploads/2018/05/deep-breathing.jpg',
            },
            {
                name: 'Stretching',
                calories: 150,
                timeLimit: 25,
                description: 'Simple stretches to release tension and promote relaxation.',
                image: 'https://tse3.mm.bing.net/th?id=OIP.8cfP05MDhoejmET6b7F3RQAAAA&pid=Api&P=0&h=180',
            },
            {
                name: 'Walking',
                calories: 250,
                timeLimit: 30,
                description: 'A light walk helps clear your mind and reduce stress.',
                image: 'https://static01.nyt.com/images/2022/10/04/well/FAST-WALKING-INTENSITY1/FAST-WALKING-INTENSITY1-videoSixteenByNine3000.jpg',
            },
        ],
        Relaxed: [
            {
                name: 'Tai Chi',
                calories: 200,
                timeLimit: 30,
                description: 'A calm martial art that improves balance and mindfulness.',
                image: 'https://tse2.mm.bing.net/th?id=OIP.YuXVS6_2l8eWIFKcNE81RAHaFB&pid=Api&P=0&h=180',
            },
            {
                name: 'Swimming',
                calories: 400,
                timeLimit: 45,
                description: 'A relaxing full-body workout that reduces stress.',
                image: 'https://example.com/images/swimming-relaxed.jpg',
            },
            {
                name: 'Yoga',
                calories: 250,
                timeLimit: 40,
                description: 'Yoga helps you to stay calm and stretch your muscles.',
                image: 'https://example.com/images/yoga-relaxed.jpg',
            },
            {
                name: 'Pilates',
                calories: 350,
                timeLimit: 45,
                description: 'Pilates improves flexibility and strengthens your core.',
                image: 'https://example.com/images/pilates.jpg',
            },
            {
                name: 'Breathing Exercises',
                calories: 50,
                timeLimit: 15,
                description: 'Breathing exercises help maintain relaxation and reduce stress.',
                image: 'https://example.com/images/breathing-relaxed.jpg',
            },
        ],
    };

    const handleMoodChange = (selectedMood) => {
        setMood(selectedMood);
    };

    return (
        <div className="mood-component">
            <h2>Select Your Mood</h2>
            <div className="mood-options">
                {['Happy', 'Sad', 'Energetic', 'Stressed', 'Relaxed'].map((moodOption) => (
                    <button
                        key={moodOption}
                        className="mood-btn"
                        onClick={() => handleMoodChange(moodOption)}
                    >
                        {moodOption}
                    </button>
                ))}
            </div>

            {mood && (
                <div className="exercise-info">
                    <h3>Exercises for {mood}</h3>
                    <div className="exercise-cards">
                        {exerciseData[mood].map((exercise, index) => (
                            <div key={index} className="exercise-card">
                                <img src={exercise.image} alt={exercise.name} className="exercise-image" />
                                <h4>{exercise.name}</h4>
                                <p><strong>Calories Burned:</strong> {exercise.calories} kcal</p>
                                <p><strong>Time Limit:</strong> {exercise.timeLimit} mins</p>
                                <p><strong>Description:</strong> {exercise.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Mood;
