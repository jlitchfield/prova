import { WaButton } from '@campo-design/react/button';
import { WaCallout } from '@campo-design/react/callout';
import { WaDialog } from '@campo-design/react/dialog';
import { WaIcon } from '@campo-design/react/icon';
import { WaInput } from '@campo-design/react/input';
import { WaOption } from '@campo-design/react/option';
import { WaRadio } from '@campo-design/react/radio';
import { WaRadioGroup } from '@campo-design/react/radio-group';
import { WaSelect } from '@campo-design/react/select';
import { WaSwitch } from '@campo-design/react/switch';
import { WaTab } from '@campo-design/react/tab';
import { WaTabGroup } from '@campo-design/react/tab-group';
import { WaTabPanel } from '@campo-design/react/tab-panel';
import { useState, type FormEvent } from 'react';
import type { About } from '../../experiments';
import './styles.css';

export const about: About = {
  title: 'Notification settings',
  question: 'Can a whole settings page be built from Campo’s components, with no styling of its own beyond layout?',
};

export default function NotificationSettings() {
  return (
    <div className="stack">
      <h1>Notification settings</h1>
      <WaTabGroup>
        <WaTab panel="alerts">Alerts</WaTab>
        <WaTab panel="summary">Summary email</WaTab>
        <WaTab panel="history">History</WaTab>
        <WaTabPanel name="alerts"><Alerts /></WaTabPanel>
        <WaTabPanel name="summary"><SummaryEmail /></WaTabPanel>
        <WaTabPanel name="history"><History /></WaTabPanel>
      </WaTabGroup>
    </div>
  );
}

/** Each switch takes effect at once, so there's no Save button here. */
function Alerts() {
  return (
    <div className="stack">
      <p>Changes here take effect straight away.</p>
      <WaSwitch defaultChecked>Comments on your work</WaSwitch>
      <WaSwitch defaultChecked>Mentions of your name</WaSwitch>
      <WaSwitch>New releases</WaSwitch>
    </div>
  );
}

/** A form: nothing changes until it's saved, then a message says so. */
function SummaryEmail() {
  const [saved, setSaved] = useState(false);

  function save(event: FormEvent) {
    event.preventDefault(); // stops the browser from reloading the page
    setSaved(true);
  }

  return (
    <form className="stack" onSubmit={save} onInput={() => setSaved(false)}>
      <WaInput label="Email address" name="email" type="email" autocomplete="email" required />
      <WaRadioGroup label="How often" name="frequency" defaultValue="weekly">
        <WaRadio value="daily">Every day</WaRadio>
        <WaRadio value="weekly">Every week</WaRadio>
        <WaRadio value="never">Never</WaRadio>
      </WaRadioGroup>
      <WaSelect label="Send it at" name="time" defaultValue="morning">
        <WaOption value="morning">8 in the morning</WaOption>
        <WaOption value="midday">Midday</WaOption>
        <WaOption value="evening">6 in the evening</WaOption>
      </WaSelect>
      <div className="actions">
        <WaButton type="submit" variant="brand">Save</WaButton>
      </div>
      <Result>{saved && 'Your summary email settings were saved.'}</Result>
    </form>
  );
}

/** Clearing can't be undone, so a dialog asks first. */
function History() {
  const [asking, setAsking] = useState(false);
  const [cleared, setCleared] = useState(false);

  return (
    <div className="stack">
      <p>Your notification history is kept for 90 days.</p>
      <div className="actions">
        <WaButton variant="danger" appearance="outlined" onClick={() => setAsking(true)}>
          Clear history
        </WaButton>
      </div>
      <Result>{cleared && 'Your notification history was cleared.'}</Result>
      <WaDialog label="Clear your notification history?" open={asking} onWaAfterHide={() => setAsking(false)}>
        This removes every past notification. It can’t be undone.
        <div slot="footer" className="actions">
          <WaButton variant="neutral" appearance="outlined" onClick={() => setAsking(false)}>Cancel</WaButton>
          <WaButton
            variant="danger"
            appearance="outlined"
            onClick={() => {
              setCleared(true);
              setAsking(false);
            }}
          >
            Clear history
          </WaButton>
        </div>
      </WaDialog>
    </div>
  );
}

/**
 * Campo's status-message recipe. The role="status" element is always on the
 * page, because a screen reader only announces text added to one already there.
 */
function Result({ children }: { children: string | false }) {
  return (
    <div role="status">
      {children && (
        <WaCallout variant="success">
          <WaIcon slot="icon" name="check-circle" />
          {children}
        </WaCallout>
      )}
    </div>
  );
}
