import React, { useState, useEffect } from 'react';
import AssessmentForm from './components/AssessmentForm';
import AssessmentList from './components/AssessmentList';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('list');
  const [editingAssessment, setEditingAssessment] = useState(null);
  const [assessments, setAssessments] = useState([]);

  useEffect(() => {
    loadAssessments();
  }, []);

  const loadAssessments = () => {
    const saved = localStorage.getItem('bioAssessments');
    if (saved) {
      setAssessments(JSON.parse(saved));
    }
  };

  const saveAssessment = (assessment) => {
    const newAssessments = editingAssessment
      ? assessments.map(a => a.id === editingAssessment.id ? assessment : a)
      : [...assessments, { ...assessment, id: Date.now(), createdDate: new Date().toISOString() }];

    setAssessments(newAssessments);
    localStorage.setItem('bioAssessments', JSON.stringify(newAssessments));
    setCurrentView('list');
    setEditingAssessment(null);
  };

  const editAssessment = (assessment) => {
    setEditingAssessment(assessment);
    setCurrentView('form');
  };

  const deleteAssessment = (id) => {
    if (window.confirm('Are you sure you want to delete this assessment?')) {
      const newAssessments = assessments.filter(a => a.id !== id);
      setAssessments(newAssessments);
      localStorage.setItem('bioAssessments', JSON.stringify(newAssessments));
    }
  };

  const newAssessment = () => {
    setEditingAssessment(null);
    setCurrentView('form');
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Bio Psychosocial History & Assessment</h1>

        {currentView === 'list' && (
          <AssessmentList
            assessments={assessments}
            onEdit={editAssessment}
            onDelete={deleteAssessment}
            onNew={newAssessment}
          />
        )}

        {currentView === 'form' && (
          <AssessmentForm
            assessment={editingAssessment}
            onSave={saveAssessment}
            onCancel={() => {
              setCurrentView('list');
              setEditingAssessment(null);
            }}
          />
        )}
      </div>
    </div>
  );
}

export default App;