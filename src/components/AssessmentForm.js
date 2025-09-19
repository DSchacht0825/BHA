import React, { useState, useEffect } from 'react';

const AssessmentForm = ({ assessment, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    therapistName: '',
    date: new Date().toISOString().split('T')[0],
    clientName: '',
    dob: '',
    age: '',
    telephone: '',
    legalStatus: {
      conservator: '',
      lps: false,
      probate: false,
      temporary: false
    },
    caseManager: {
      none: false,
      sbcm: false,
      regionalCenter: false,
      other: '',
      payee: '',
      courtMandate: false
    },
    referralSource: {
      self: false,
      probationParole: '',
      crisisCenter: false,
      hospital: false
    },
    presentingProblem: '',
    currentSymptoms: {
      paranoia: false,
      hallucinations: false,
      disorganizedThinking: false,
      delusions: false,
      alcoholDrugUse: false,
      depressedMood: false,
      hopelessness: false,
      fatigueLethargy: false,
      activityLevel: false,
      mania: false,
      eatingAppetiteDisturbance: false,
      somaticComplaints: false,
      selfMutilation: false,
      suicidalIdeation: false,
      anxietyPanic: false,
      homicidalIdeation: false,
      poorImpulseControl: false,
      angerAgitation: false,
      violenceAssaultiveBehavior: false,
      griefLoss: false,
      sleepDisturbance: false,
      pathologicalGambling: false,
      ptsdSymptoms: false,
      other: ''
    },
    comments: ''
  });

  useEffect(() => {
    if (assessment) {
      setFormData(assessment);
    }
  }, [assessment]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNestedChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <form onSubmit={handleSubmit} className="assessment-form">
      <div className="button-group no-print">
        <button type="submit" className="btn btn-success">Save Assessment</button>
        <button type="button" onClick={handlePrint} className="btn btn-primary">Print</button>
        <button type="button" onClick={onCancel} className="btn btn-secondary">Cancel</button>
      </div>

      <div className="section-header">Basic Information</div>
      <div className="two-column">
        <div className="form-group">
          <label>Therapist Name:</label>
          <input
            type="text"
            value={formData.therapistName}
            onChange={(e) => handleInputChange('therapistName', e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Date:</label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => handleInputChange('date', e.target.value)}
            required
          />
        </div>
      </div>

      <div className="section-header">Client Information</div>
      <div className="two-column">
        <div className="form-group">
          <label>Client Name:</label>
          <input
            type="text"
            value={formData.clientName}
            onChange={(e) => handleInputChange('clientName', e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Date of Birth:</label>
          <input
            type="date"
            value={formData.dob}
            onChange={(e) => handleInputChange('dob', e.target.value)}
          />
        </div>
      </div>
      <div className="two-column">
        <div className="form-group">
          <label>Age:</label>
          <input
            type="number"
            value={formData.age}
            onChange={(e) => handleInputChange('age', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Telephone:</label>
          <input
            type="tel"
            value={formData.telephone}
            onChange={(e) => handleInputChange('telephone', e.target.value)}
          />
        </div>
      </div>

      <div className="section-header">Legal Status</div>
      <div className="form-group">
        <label>Conservator:</label>
        <select
          value={formData.legalStatus.conservator}
          onChange={(e) => handleNestedChange('legalStatus', 'conservator', e.target.value)}
        >
          <option value="">Select...</option>
          <option value="none">None</option>
          <option value="lps">LPS</option>
          <option value="probate">Probate</option>
          <option value="temporary">Temporary</option>
        </select>
      </div>

      <div className="section-header">Case Management</div>
      <div className="checkbox-group">
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.caseManager.none}
            onChange={(e) => handleNestedChange('caseManager', 'none', e.target.checked)}
          />
          <label>None</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.caseManager.sbcm}
            onChange={(e) => handleNestedChange('caseManager', 'sbcm', e.target.checked)}
          />
          <label>SBCM</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.caseManager.regionalCenter}
            onChange={(e) => handleNestedChange('caseManager', 'regionalCenter', e.target.checked)}
          />
          <label>Regional Center</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.caseManager.courtMandate}
            onChange={(e) => handleNestedChange('caseManager', 'courtMandate', e.target.checked)}
          />
          <label>Court Mandate</label>
        </div>
      </div>
      <div className="two-column">
        <div className="form-group">
          <label>Other:</label>
          <input
            type="text"
            value={formData.caseManager.other}
            onChange={(e) => handleNestedChange('caseManager', 'other', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Payee:</label>
          <input
            type="text"
            value={formData.caseManager.payee}
            onChange={(e) => handleNestedChange('caseManager', 'payee', e.target.value)}
          />
        </div>
      </div>

      <div className="section-header">Referral Source</div>
      <div className="checkbox-group">
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.referralSource.self}
            onChange={(e) => handleNestedChange('referralSource', 'self', e.target.checked)}
          />
          <label>Self</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.referralSource.crisisCenter}
            onChange={(e) => handleNestedChange('referralSource', 'crisisCenter', e.target.checked)}
          />
          <label>Crisis Center</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.referralSource.hospital}
            onChange={(e) => handleNestedChange('referralSource', 'hospital', e.target.checked)}
          />
          <label>Hospital</label>
        </div>
      </div>
      <div className="form-group">
        <label>Probation/Parole Officer:</label>
        <input
          type="text"
          value={formData.referralSource.probationParole}
          onChange={(e) => handleNestedChange('referralSource', 'probationParole', e.target.value)}
        />
      </div>

      <div className="section-header">Presenting Problem</div>
      <div className="form-group">
        <label>
          Include precipitating factors that led to deterioration or behaviors. Describe events in sequence leading to admission.
          Describe primary complaint and history of present illness. Summary of client's request for services including most recent
          baseline and a subjective description of the problem/needs. Include observable and measurable impairing behaviors.
        </label>
        <textarea
          value={formData.presentingProblem}
          onChange={(e) => handleInputChange('presentingProblem', e.target.value)}
          rows={6}
        />
      </div>

      <div className="section-header">Current Symptoms</div>
      <div className="three-column">
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.paranoia}
            onChange={(e) => handleNestedChange('currentSymptoms', 'paranoia', e.target.checked)}
          />
          <label>Paranoia</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.hallucinations}
            onChange={(e) => handleNestedChange('currentSymptoms', 'hallucinations', e.target.checked)}
          />
          <label>Hallucinations</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.disorganizedThinking}
            onChange={(e) => handleNestedChange('currentSymptoms', 'disorganizedThinking', e.target.checked)}
          />
          <label>Disorganized Thinking</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.delusions}
            onChange={(e) => handleNestedChange('currentSymptoms', 'delusions', e.target.checked)}
          />
          <label>Delusions</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.alcoholDrugUse}
            onChange={(e) => handleNestedChange('currentSymptoms', 'alcoholDrugUse', e.target.checked)}
          />
          <label>Alcohol/Drug Use</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.depressedMood}
            onChange={(e) => handleNestedChange('currentSymptoms', 'depressedMood', e.target.checked)}
          />
          <label>Depressed Mood</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.hopelessness}
            onChange={(e) => handleNestedChange('currentSymptoms', 'hopelessness', e.target.checked)}
          />
          <label>Hopelessness</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.fatigueLethargy}
            onChange={(e) => handleNestedChange('currentSymptoms', 'fatigueLethargy', e.target.checked)}
          />
          <label>Fatigue/Lethargy</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.activityLevel}
            onChange={(e) => handleNestedChange('currentSymptoms', 'activityLevel', e.target.checked)}
          />
          <label>Activity Level</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.mania}
            onChange={(e) => handleNestedChange('currentSymptoms', 'mania', e.target.checked)}
          />
          <label>Mania</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.eatingAppetiteDisturbance}
            onChange={(e) => handleNestedChange('currentSymptoms', 'eatingAppetiteDisturbance', e.target.checked)}
          />
          <label>Eating / Appetite Disturbance</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.somaticComplaints}
            onChange={(e) => handleNestedChange('currentSymptoms', 'somaticComplaints', e.target.checked)}
          />
          <label>Somatic Complaints</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.selfMutilation}
            onChange={(e) => handleNestedChange('currentSymptoms', 'selfMutilation', e.target.checked)}
          />
          <label>Self-Mutilation</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.suicidalIdeation}
            onChange={(e) => handleNestedChange('currentSymptoms', 'suicidalIdeation', e.target.checked)}
          />
          <label>Suicidal Ideation</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.anxietyPanic}
            onChange={(e) => handleNestedChange('currentSymptoms', 'anxietyPanic', e.target.checked)}
          />
          <label>Anxiety / Panic</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.homicidalIdeation}
            onChange={(e) => handleNestedChange('currentSymptoms', 'homicidalIdeation', e.target.checked)}
          />
          <label>Homicidal Ideation</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.poorImpulseControl}
            onChange={(e) => handleNestedChange('currentSymptoms', 'poorImpulseControl', e.target.checked)}
          />
          <label>Poor Impulse Control</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.angerAgitation}
            onChange={(e) => handleNestedChange('currentSymptoms', 'angerAgitation', e.target.checked)}
          />
          <label>Anger / Agitation</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.violenceAssaultiveBehavior}
            onChange={(e) => handleNestedChange('currentSymptoms', 'violenceAssaultiveBehavior', e.target.checked)}
          />
          <label>Violence/Assaultive Behavior</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.griefLoss}
            onChange={(e) => handleNestedChange('currentSymptoms', 'griefLoss', e.target.checked)}
          />
          <label>Grief & Loss</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.sleepDisturbance}
            onChange={(e) => handleNestedChange('currentSymptoms', 'sleepDisturbance', e.target.checked)}
          />
          <label>Sleep Disturbance</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.pathologicalGambling}
            onChange={(e) => handleNestedChange('currentSymptoms', 'pathologicalGambling', e.target.checked)}
          />
          <label>Pathological Gambling</label>
        </div>
        <div className="checkbox-item">
          <input
            type="checkbox"
            checked={formData.currentSymptoms.ptsdSymptoms}
            onChange={(e) => handleNestedChange('currentSymptoms', 'ptsdSymptoms', e.target.checked)}
          />
          <label>PTSD Symptoms</label>
        </div>
      </div>
      <div className="form-group">
        <label>Other:</label>
        <input
          type="text"
          value={formData.currentSymptoms.other}
          onChange={(e) => handleNestedChange('currentSymptoms', 'other', e.target.value)}
        />
      </div>

      <div className="section-header">Comments</div>
      <div className="form-group">
        <textarea
          value={formData.comments}
          onChange={(e) => handleInputChange('comments', e.target.value)}
          rows={4}
        />
      </div>

      <div className="button-group no-print">
        <button type="submit" className="btn btn-success">Save Assessment</button>
        <button type="button" onClick={handlePrint} className="btn btn-primary">Print</button>
        <button type="button" onClick={onCancel} className="btn btn-secondary">Cancel</button>
      </div>
    </form>
  );
};

export default AssessmentForm;