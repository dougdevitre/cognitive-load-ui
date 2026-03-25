/**
 * Step Wizard Demo
 *
 * A multi-step form using the StepWizard component to walk a user
 * through filing a small claims case. Each step is small, focused,
 * and includes encouragement messages to reduce anxiety.
 */

import React, { useState } from 'react';
import { StepWizard } from '../src/components/StepWizard';

/* ------------------------------------------------------------------ */
/*  Individual step content components                                 */
/* ------------------------------------------------------------------ */

function PersonalInfoStep() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <div className="step-content">
      <p className="step-help-text">
        We just need your basic contact information to get started.
        Everything you enter is saved automatically.
      </p>
      <label htmlFor="full-name">Full Legal Name</label>
      <input
        id="full-name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="e.g. Jane Doe"
        aria-required="true"
      />
      <label htmlFor="email">Email Address</label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="e.g. jane@example.com"
        aria-required="true"
      />
    </div>
  );
}

function CaseDetailsStep() {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  return (
    <div className="step-content">
      <p className="step-help-text">
        Describe what happened in your own words. There are no wrong answers
        here -- just tell your story.
      </p>
      <label htmlFor="description">What happened?</label>
      <textarea
        id="description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={4}
        placeholder="Describe the situation in plain language..."
        aria-required="true"
      />
      <label htmlFor="amount">How much are you owed?</label>
      <input
        id="amount"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="e.g. 2500"
        aria-required="true"
      />
    </div>
  );
}

function ReviewStep() {
  return (
    <div className="step-content">
      <p className="step-help-text">
        Take a moment to review everything. You can go back and change
        anything before submitting.
      </p>
      <div className="review-summary">
        <h3>Your Information</h3>
        <p>Name and email will appear here from saved progress.</p>
        <h3>Case Details</h3>
        <p>Case description and amount will appear here.</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main demo                                                          */
/* ------------------------------------------------------------------ */

export default function StepWizardDemo() {
  const steps = [
    {
      title: 'About You',
      description: 'Basic contact information (2 fields)',
      content: <PersonalInfoStep />,
    },
    {
      title: 'What Happened',
      description: 'Tell us about your case (2 fields)',
      content: <CaseDetailsStep />,
    },
    {
      title: 'Review & Submit',
      description: 'Check everything before filing',
      content: <ReviewStep />,
    },
  ];

  function handleComplete() {
    console.log('Filing submitted successfully!');
  }

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: '2rem' }}>
      <h1>File a Small Claims Case</h1>
      <p>This should take about 10 minutes. You can save and come back anytime.</p>
      <StepWizard
        steps={steps}
        onComplete={handleComplete}
        allowSaveProgress={true}
      />
    </div>
  );
}
