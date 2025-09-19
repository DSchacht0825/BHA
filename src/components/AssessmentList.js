import React, { useState } from 'react';

const AssessmentList = ({ assessments, onEdit, onDelete, onNew }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAssessments = assessments.filter(assessment =>
    assessment.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    assessment.therapistName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    assessment.presentingProblem.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const exportData = () => {
    const dataStr = JSON.stringify(assessments, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

    const exportFileDefaultName = `bio-assessments-${new Date().toISOString().split('T')[0]}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const importData = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedData = JSON.parse(e.target.result);
          if (Array.isArray(importedData)) {
            localStorage.setItem('bioAssessments', JSON.stringify(importedData));
            window.location.reload(); // Reload to refresh the data
          } else {
            alert('Invalid file format. Please select a valid assessment backup file.');
          }
        } catch (error) {
          alert('Error reading file. Please select a valid JSON file.');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="assessment-list">
      <div className="button-group">
        <button onClick={onNew} className="btn btn-primary">New Assessment</button>
        <button onClick={exportData} className="btn btn-secondary">Export Data</button>
        <label className="btn btn-secondary">
          Import Data
          <input
            type="file"
            accept=".json"
            onChange={importData}
            style={{ display: 'none' }}
          />
        </label>
      </div>

      <div className="form-group">
        <input
          type="text"
          placeholder="Search assessments by client name, therapist, or presenting problem..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-box"
        />
      </div>

      {filteredAssessments.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          {assessments.length === 0
            ? 'No assessments found. Click "New Assessment" to get started.'
            : 'No assessments match your search criteria.'
          }
        </div>
      ) : (
        filteredAssessments.map(assessment => (
          <div key={assessment.id} className="assessment-item">
            <div className="assessment-date">
              Created: {formatDate(assessment.createdDate)} | Assessment Date: {formatDate(assessment.date)}
            </div>
            <div className="assessment-name">
              <strong>{assessment.clientName}</strong> - Therapist: {assessment.therapistName}
            </div>
            <div style={{ marginBottom: '10px', color: '#666' }}>
              {assessment.presentingProblem.substring(0, 200)}
              {assessment.presentingProblem.length > 200 ? '...' : ''}
            </div>
            <div className="button-group">
              <button onClick={() => onEdit(assessment)} className="btn btn-primary">Edit</button>
              <button onClick={() => onDelete(assessment.id)} className="btn btn-danger">Delete</button>
            </div>
          </div>
        ))
      )}

      {filteredAssessments.length > 0 && (
        <div style={{ marginTop: '20px', textAlign: 'center', color: '#666' }}>
          Showing {filteredAssessments.length} of {assessments.length} assessments
        </div>
      )}
    </div>
  );
};

export default AssessmentList;