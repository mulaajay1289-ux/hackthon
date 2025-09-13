import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Calendar, TrendingUp, Heart, Brain, Activity, Sun, Moon, Coffee, Droplets, Book, Music, Users, Target, ChevronRight, Plus, CheckCircle } from 'lucide-react';

const MentalHealthPlatform = () => {
  // State management
  const [currentView, setCurrentView] = useState('dashboard');
  const [moodData, setMoodData] = useState([]);
  const [todayMood, setTodayMood] = useState(null);
  const [journalEntry, setJournalEntry] = useState('');
  const [goals, setGoals] = useState([]);
  const [activities, setActivities] = useState([]);

  // Initialize with sample data
  useEffect(() => {
    const sampleMoodData = [
      { date: '2025-09-07', mood: 7, energy: 6, stress: 4, sleep: 7, sentiment: 'positive' },
      { date: '2025-09-08', mood: 6, energy: 5, stress: 6, sleep: 6, sentiment: 'neutral' },
      { date: '2025-09-09', mood: 8, energy: 8, stress: 3, sleep: 8, sentiment: 'positive' },
      { date: '2025-09-10', mood: 5, energy: 4, stress: 7, sleep: 5, sentiment: 'negative' },
      { date: '2025-09-11', mood: 7, energy: 7, stress: 4, sleep: 7, sentiment: 'positive' },
      { date: '2025-09-12', mood: 6, energy: 6, stress: 5, sleep: 6, sentiment: 'neutral' },
      { date: '2025-09-13', mood: 8, energy: 7, stress: 3, sleep: 8, sentiment: 'positive' }
    ];
    
    const sampleGoals = [
      { id: 1, title: 'Meditate 10 minutes daily', completed: true, streak: 5 },
      { id: 2, title: 'Drink 8 glasses of water', completed: false, streak: 3 },
      { id: 3, title: 'Get 7+ hours of sleep', completed: true, streak: 7 },
      { id: 4, title: 'Practice gratitude journaling', completed: false, streak: 2 }
    ];

    const sampleActivities = [
      { id: 1, name: 'Morning meditation', time: '08:00', completed: true },
      { id: 2, name: 'Gratitude journaling', time: '09:30', completed: true },
      { id: 3, name: 'Nature walk', time: '17:00', completed: false },
      { id: 4, name: 'Evening reflection', time: '21:00', completed: false }
    ];

    setMoodData(sampleMoodData);
    setGoals(sampleGoals);
    setActivities(sampleActivities);
  }, []);

  // Sentiment analysis simulation
  const analyzeSentiment = (text) => {
    const positiveWords = ['happy', 'good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'joy', 'peaceful'];
    const negativeWords = ['sad', 'bad', 'terrible', 'awful', 'hate', 'angry', 'stressed', 'anxious', 'worried', 'depressed'];
    
    const words = text.toLowerCase().split(' ');
    let positiveScore = 0;
    let negativeScore = 0;

    words.forEach(word => {
      if (positiveWords.includes(word)) positiveScore++;
      if (negativeWords.includes(word)) negativeScore++;
    });

    if (positiveScore > negativeScore) return 'positive';
    if (negativeScore > positiveScore) return 'negative';
    return 'neutral';
  };

  // Generate personalized recommendations based on mood data
  const getPersonalizedRecommendations = () => {
    const recentMoods = moodData.slice(-7);
    const avgMood = recentMoods.reduce((sum, day) => sum + day.mood, 0) / recentMoods.length;
    const avgStress = recentMoods.reduce((sum, day) => sum + day.stress, 0) / recentMoods.length;
    const avgSleep = recentMoods.reduce((sum, day) => sum + day.sleep, 0) / recentMoods.length;
    const avgEnergy = recentMoods.reduce((sum, day) => sum + day.energy, 0) / recentMoods.length;

    const recommendations = [];

    if (avgMood < 6) {
      recommendations.push({
        type: 'mood',
        title: 'Mood Boost Activities',
        items: ['Try a 10-minute walk in nature', 'Listen to uplifting music', 'Connect with a friend'],
        icon: <Heart className="w-5 h-5" />
      });
    }

    if (avgStress > 6) {
      recommendations.push({
        type: 'stress',
        title: 'Stress Management',
        items: ['Practice deep breathing', 'Try progressive muscle relaxation', 'Consider yoga or meditation'],
        icon: <Brain className="w-5 h-5" />
      });
    }

    if (avgSleep < 6) {
      recommendations.push({
        type: 'sleep',
        title: 'Sleep Improvement',
        items: ['Maintain a consistent bedtime', 'Limit screen time before bed', 'Create a calming bedtime routine'],
        icon: <Moon className="w-5 h-5" />
      });
    }

    if (avgEnergy < 6) {
      recommendations.push({
        type: 'energy',
        title: 'Energy Enhancement',
        items: ['Stay hydrated throughout the day', 'Take short breaks every hour', 'Consider light exercise'],
        icon: <Sun className="w-5 h-5" />
      });
    }

    return recommendations;
  };

  const handleMoodSubmit = (moodValue) => {
    const today = new Date().toISOString().split('T')[0];
    const sentiment = journalEntry ? analyzeSentiment(journalEntry) : 'neutral';
    
    const newEntry = {
      date: today,
      mood: moodValue,
      energy: Math.floor(Math.random() * 5) + 4, // Simulated
      stress: Math.floor(Math.random() * 4) + 3, // Simulated
      sleep: Math.floor(Math.random() * 3) + 6, // Simulated
      sentiment: sentiment,
      journal: journalEntry
    };

    setMoodData(prev => [...prev.filter(d => d.date !== today), newEntry]);
    setTodayMood(moodValue);
    setJournalEntry('');
  };

  const toggleGoal = (goalId) => {
    setGoals(prev => prev.map(goal => 
      goal.id === goalId 
        ? { ...goal, completed: !goal.completed, streak: goal.completed ? goal.streak : goal.streak + 1 }
        : goal
    ));
  };

  const toggleActivity = (activityId) => {
    setActivities(prev => prev.map(activity =>
      activity.id === activityId
        ? { ...activity, completed: !activity.completed }
        : activity
    ));
  };

  // Dashboard component
  const Dashboard = () => {
    const today = new Date().toISOString().split('T')[0];
    const todayData = moodData.find(d => d.date === today);
    const completedGoals = goals.filter(g => g.completed).length;
    const completedActivities = activities.filter(a => a.completed).length;

    return (
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
          <h2 className="text-2xl font-bold mb-2">Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}!</h2>
          <p className="text-blue-100">How are you feeling today?</p>
          {!todayData && (
            <button 
              onClick={() => setCurrentView('mood-check')}
              className="mt-4 bg-white text-blue-600 px-6 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors"
            >
              Log Today's Mood
            </button>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Today's Mood</p>
                <p className="text-2xl font-bold text-gray-900">{todayData?.mood || '--'}/10</p>
              </div>
              <Heart className="w-8 h-8 text-pink-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Goals Complete</p>
                <p className="text-2xl font-bold text-gray-900">{completedGoals}/{goals.length}</p>
              </div>
              <Target className="w-8 h-8 text-green-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Activities</p>
                <p className="text-2xl font-bold text-gray-900">{completedActivities}/{activities.length}</p>
              </div>
              <Activity className="w-8 h-8 text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Streak</p>
                <p className="text-2xl font-bold text-gray-900">{Math.max(...goals.map(g => g.streak))}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-orange-500" />
            </div>
          </div>
        </div>

        {/* Today's Activities */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Today's Activities</h3>
          <div className="space-y-3">
            {activities.map(activity => (
              <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg border hover:bg-gray-50">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleActivity(activity.id)}
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      activity.completed ? 'bg-green-500 border-green-500' : 'border-gray-300'
                    }`}
                  >
                    {activity.completed && <CheckCircle className="w-3 h-3 text-white" />}
                  </button>
                  <div>
                    <p className={`font-medium ${activity.completed ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                      {activity.name}
                    </p>
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Personalized Recommendations */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Personalized Recommendations</h3>
          <div className="space-y-4">
            {getPersonalizedRecommendations().map((rec, index) => (
              <div key={index} className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  {rec.icon}
                  <h4 className="font-medium text-gray-900">{rec.title}</h4>
                </div>
                <ul className="space-y-1">
                  {rec.items.map((item, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-center space-x-2">
                      <ChevronRight className="w-3 h-3" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Mood Check-in component
  const MoodCheckIn = () => {
    const [selectedMood, setSelectedMood] = useState(null);
    
    const moodEmojis = ['😢', '😔', '😐', '🙂', '😊', '😃', '😄', '🤩', '🥰', '🌟'];
    const moodLabels = ['Terrible', 'Very Bad', 'Bad', 'Below Average', 'Okay', 'Good', 'Very Good', 'Great', 'Excellent', 'Amazing'];

    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Daily Mood Check-in</h2>
          <p className="text-gray-600">How are you feeling today? Rate your mood from 1-10</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="grid grid-cols-5 gap-4 mb-6">
            {moodEmojis.map((emoji, index) => (
              <button
                key={index}
                onClick={() => setSelectedMood(index + 1)}
                className={`p-4 rounded-xl text-3xl transition-all hover:scale-110 ${
                  selectedMood === index + 1 
                    ? 'bg-blue-100 ring-2 ring-blue-500' 
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                {emoji}
              </button>
            ))}
          </div>

          {selectedMood && (
            <div className="text-center mb-4">
              <p className="text-lg font-medium text-gray-900">
                {selectedMood}/10 - {moodLabels[selectedMood - 1]}
              </p>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                How was your day? (Optional)
              </label>
              <textarea
                value={journalEntry}
                onChange={(e) => setJournalEntry(e.target.value)}
                placeholder="Share your thoughts, experiences, or anything on your mind..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={4}
              />
            </div>

            {selectedMood && (
              <button
                onClick={() => handleMoodSubmit(selectedMood)}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Submit Check-in
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Analytics component
  const Analytics = () => {
    const sentimentData = [
      { name: 'Positive', value: moodData.filter(d => d.sentiment === 'positive').length, color: '#10B981' },
      { name: 'Neutral', value: moodData.filter(d => d.sentiment === 'neutral').length, color: '#6B7280' },
      { name: 'Negative', value: moodData.filter(d => d.sentiment === 'negative').length, color: '#EF4444' }
    ];

    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Wellness Analytics</h2>
          <p className="text-gray-600">Track your progress and identify patterns</p>
        </div>

        {/* Mood Trend Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Mood Trends (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={moodData.slice(-7)}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tickFormatter={(date) => new Date(date).toLocaleDateString()} />
              <YAxis domain={[1, 10]} />
              <Tooltip />
              <Line type="monotone" dataKey="mood" stroke="#3B82F6" strokeWidth={3} dot={{ fill: '#3B82F6', strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Multi-metric Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Daily Metrics Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={moodData.slice(-7)}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tickFormatter={(date) => new Date(date).toLocaleDateString()} />
              <YAxis domain={[1, 10]} />
              <Tooltip />
              <Line type="monotone" dataKey="mood" stroke="#3B82F6" name="Mood" />
              <Line type="monotone" dataKey="energy" stroke="#10B981" name="Energy" />
              <Line type="monotone" dataKey="stress" stroke="#EF4444" name="Stress" />
              <Line type="monotone" dataKey="sleep" stroke="#8B5CF6" name="Sleep Quality" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Sentiment Analysis */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="text-lg font-semibold mb-4">Sentiment Distribution</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  dataKey="value"
                >
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center space-x-4 mt-4">
              {sentimentData.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-gray-600">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <h3 className="text-lg font-semibold mb-4">Weekly Averages</h3>
            <div className="space-y-4">
              {[
                { label: 'Average Mood', value: (moodData.reduce((sum, d) => sum + d.mood, 0) / moodData.length).toFixed(1), color: 'bg-blue-500' },
                { label: 'Average Energy', value: (moodData.reduce((sum, d) => sum + d.energy, 0) / moodData.length).toFixed(1), color: 'bg-green-500' },
                { label: 'Average Stress', value: (moodData.reduce((sum, d) => sum + d.stress, 0) / moodData.length).toFixed(1), color: 'bg-red-500' },
                { label: 'Average Sleep', value: (moodData.reduce((sum, d) => sum + d.sleep, 0) / moodData.length).toFixed(1), color: 'bg-purple-500' }
              ].map((metric, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">{metric.label}</span>
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${metric.color}`}></div>
                    <span className="text-lg font-semibold">{metric.value}/10</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Goals component
  const Goals = () => {
    const [newGoal, setNewGoal] = useState('');
    
    const addGoal = () => {
      if (newGoal.trim()) {
        setGoals(prev => [...prev, {
          id: Date.now(),
          title: newGoal,
          completed: false,
          streak: 0
        }]);
        setNewGoal('');
      }
    };

    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Wellness Goals</h2>
          <p className="text-gray-600">Set and track your daily wellness objectives</p>
        </div>

        {/* Add New Goal */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex space-x-3">
            <input
              type="text"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              placeholder="Add a new wellness goal..."
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              onKeyPress={(e) => e.key === 'Enter' && addGoal()}
            />
            <button
              onClick={addGoal}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Goal</span>
            </button>
          </div>
        </div>

        {/* Goals List */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Today's Goals</h3>
          <div className="space-y-3">
            {goals.map(goal => (
              <div key={goal.id} className="flex items-center justify-between p-4 rounded-lg border hover:bg-gray-50">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleGoal(goal.id)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      goal.completed ? 'bg-green-500 border-green-500' : 'border-gray-300'
                    }`}
                  >
                    {goal.completed && <CheckCircle className="w-4 h-4 text-white" />}
                  </button>
                  <div>
                    <p className={`font-medium ${goal.completed ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                      {goal.title}
                    </p>
                    <p className="text-sm text-gray-500">Streak: {goal.streak} days</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    goal.completed ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {goal.completed ? 'Completed' : 'Pending'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Brain className="w-8 h-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">MindfulWell</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: Activity },
                { id: 'mood-check', label: 'Mood Check', icon: Heart },
                { id: 'analytics', label: 'Analytics', icon: TrendingUp },
                { id: 'goals', label: 'Goals', icon: Target }
              ].map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                      currentView === item.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <div className="md:hidden bg-white border-b">
        <div className="flex overflow-x-auto px-4 py-2 space-x-4">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: Activity },
            { id: 'mood-check', label: 'Mood Check', icon: Heart },
            { id: 'analytics', label: 'Analytics', icon: TrendingUp },
            { id: 'goals', label: 'Goals', icon: Target }
          ].map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  currentView === item.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'dashboard' && <Dashboard />}
        {currentView === 'mood-check' && <MoodCheckIn />}
        {currentView === 'analytics' && <Analytics />}
        {currentView === 'goals' && <Goals />}
      </main>
    </div>
  );
};

export default MentalHealthPlatform;