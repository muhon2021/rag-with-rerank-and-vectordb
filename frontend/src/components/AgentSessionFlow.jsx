import { useEffect, useState } from 'react';
import WorkshopStepControls from './WorkshopStepControls.jsx';
import PointSlide from './PointSlide.jsx';
import { AGENT_SESSION_STEPS, getNextStepLabel } from '../constants/agentSession.js';

export default function AgentSessionFlow({ onOpenRag }) {
  const [stepIndex, setStepIndex] = useState(0);
  const step = AGENT_SESSION_STEPS[stepIndex];
  const isLastStep = stepIndex >= AGENT_SESSION_STEPS.length - 1;
  const nextLabel = getNextStepLabel(stepIndex);

  useEffect(() => {
    document.title = 'OpenCode';
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || event.target?.isContentEditable) return;
      if (event.key === 'ArrowRight' && stepIndex < AGENT_SESSION_STEPS.length - 1) {
        setStepIndex((i) => i + 1);
      }
      if (event.key === 'ArrowLeft' && stepIndex > 0) {
        setStepIndex((i) => i - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stepIndex]);

  const goNext = () => {
    if (stepIndex < AGENT_SESSION_STEPS.length - 1) {
      setStepIndex((i) => i + 1);
    }
  };

  const goBack = () => {
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
    }
  };

  return (
    <div className="workshop-shell session-agents">
      <header className="workshop-top workshop-top-compact session-agents-top">
        <div className="session-agents-bar">
          <a
            className="oc-logo-link"
            href="https://opencode.ai"
            target="_blank"
            rel="noreferrer"
            aria-label="OpenCode"
          >
            <img
              src="/brand/opencode-logo-dark.svg"
              alt=""
              width="48"
              height="60"
            />
          </a>
          <a
            className="oc-site-link"
            href="https://opencode.ai"
            target="_blank"
            rel="noreferrer"
          >
            opencode.ai
          </a>
        </div>
        {step.type !== 'title' && step.type !== 'thanks' && (
          <div className="workshop-stage-line">
            <strong className="workshop-stage-name">{step.title}</strong>
          </div>
        )}
      </header>

      <div className="workshop-content">
        <div className="workshop-body workshop-body-expanded">
          {step.type === 'point' && (
            <PointSlide key={step.id} say={step.say} links={step.links} />
          )}
        </div>
      </div>

      <WorkshopStepControls
        onNext={isLastStep ? undefined : goNext}
        nextLabel={isLastStep ? null : nextLabel}
        onBack={goBack}
        showBack={stepIndex > 0}
      />
    </div>
  );
}
