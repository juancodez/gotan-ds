import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import {
  Button, Badge, Tag, Checkbox, Radio, Switch, Input, Field,
  Select, Tooltip, Alert, Card, Modal, Icon, Avatar, Tabs,
} from '../components';

const meta: Meta = {
  title: '1 — Components',
  parameters: { layout: 'centered' },
};
export default meta;

/* --- helper --- */
const Row = ({ gap = 16, children }: { gap?: number; children: React.ReactNode }) => (
  <div style={{ display: 'flex', gap, alignItems: 'center', flexWrap: 'wrap' }}>{children}</div>
);
const Col = ({ gap = 16, children }: { gap?: number; children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap }}>{children}</div>
);

/* ============ BUTTON ============ */
export const ButtonStory: StoryObj<typeof Button> = {
  name: 'Button',
  args: { variant: 'primary', size: 'md', children: 'Button', fullWidth: false, disabled: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'tertiary'] },
    size:    { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    fullWidth: { control: 'boolean' },
    disabled:  { control: 'boolean' },
  },
  render: (args) => <Button {...args} />,
};

export const ButtonMatrix: StoryObj = {
  name: 'Button · matrix',
  render: () => (
    <Col gap={24}>
      {(['sm', 'md', 'lg'] as const).map(size => (
        <Row key={size}>
          <Button variant="primary"   size={size}>Primary</Button>
          <Button variant="secondary" size={size}>Secondary</Button>
          <Button variant="tertiary"  size={size}>Tertiary</Button>
          <Button variant="primary"   size={size} disabled>Disabled</Button>
        </Row>
      ))}
    </Col>
  ),
};

/* ============ BADGE ============ */
export const BadgeStory: StoryObj<typeof Badge> = {
  name: 'Badge',
  args: { role: 'brand', children: 'Brand' },
  argTypes: {
    role: { control: 'inline-radio', options: ['brand', 'success', 'warning', 'danger', 'info', 'neutral'] },
  },
};

export const BadgeMatrix: StoryObj = {
  name: 'Badge · matrix',
  render: () => (
    <Row>
      <Badge role="brand">Brand</Badge>
      <Badge role="success">Shipped</Badge>
      <Badge role="warning">Review</Badge>
      <Badge role="danger">Failed</Badge>
      <Badge role="info">New</Badge>
      <Badge role="neutral">Draft</Badge>
    </Row>
  ),
};

/* ============ TAG ============ */
export const TagStory: StoryObj<typeof Tag> = {
  name: 'Tag',
  args: { role: 'brand', children: 'Design System' },
  argTypes: {
    role: { control: 'inline-radio', options: ['brand', 'success', 'warning', 'danger', 'info'] },
  },
};

export const TagMatrix: StoryObj = {
  name: 'Tag · matrix',
  render: () => (
    <Row>
      <Tag role="brand"   onRemove={() => {}}>Design System</Tag>
      <Tag role="success" onRemove={() => {}}>Completed</Tag>
      <Tag role="warning" onRemove={() => {}}>Pending</Tag>
      <Tag role="danger"  onRemove={() => {}}>Blocked</Tag>
      <Tag role="info"    onRemove={() => {}}>Updated</Tag>
    </Row>
  ),
};

/* ============ CHECKBOX / RADIO / SWITCH ============ */
export const CheckboxStory: StoryObj = {
  name: 'Checkbox',
  render: () => (
    <Row gap={24}>
      <Checkbox aria-label="Unchecked" />
      <Checkbox defaultChecked aria-label="Checked" />
      <Checkbox disabled aria-label="Disabled" />
    </Row>
  ),
};

export const RadioStory: StoryObj = {
  name: 'Radio',
  render: () => {
    const [value, setValue] = useState('a');
    return (
      <Row gap={24}>
        <Radio checked={value === 'a'} onChange={() => setValue('a')} aria-label="A" />
        <Radio checked={value === 'b'} onChange={() => setValue('b')} aria-label="B" />
        <Radio disabled aria-label="Disabled" />
      </Row>
    );
  },
};

export const SwitchStory: StoryObj = {
  name: 'Switch',
  render: () => (
    <Row gap={24}>
      <Switch aria-label="Off" />
      <Switch defaultChecked aria-label="On" />
      <Switch disabled aria-label="Disabled" />
    </Row>
  ),
};

/* ============ INPUT / FIELD ============ */
export const InputStory: StoryObj<typeof Input> = {
  name: 'Input',
  args: { placeholder: 'jane@example.com', state: 'default' },
  argTypes: {
    state: { control: 'inline-radio', options: ['default', 'focused', 'error', 'disabled'] },
  },
  render: (args) => <div style={{ width: 320 }}><Input {...args} /></div>,
};

export const FieldMatrix: StoryObj = {
  name: 'Field · matrix',
  render: () => (
    <Col gap={24}>
      <div style={{ width: 320 }}>
        <Field label="Email address" placeholder="jane@example.com" helper="Use the address associated with your account." />
      </div>
      <div style={{ width: 320 }}>
        <Field label="Email address" defaultValue="jane@example" state="error" helper="Enter a valid email address." />
      </div>
      <div style={{ width: 320 }}>
        <Field label="Email address" defaultValue="jane@example.com" state="disabled" helper="This field is read-only." />
      </div>
    </Col>
  ),
};

/* ============ SELECT ============ */
export const SelectStory: StoryObj = {
  name: 'Select',
  render: () => (
    <div style={{ width: 320 }}>
      <Select
        options={[
          { value: 'bordeaux', label: 'Bordeaux-600' },
          { value: 'gold',     label: 'Gold-600' },
          { value: 'neutral',  label: 'Neutral-900' },
        ]}
        defaultValue="bordeaux"
      />
    </div>
  ),
};

/* ============ TOOLTIP ============ */
export const TooltipStory: StoryObj = {
  name: 'Tooltip · placements',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, auto)', gap: 64, placeItems: 'center', padding: 64 }}>
      <Tooltip content="Placed top" placement="top" defaultVisible><Button variant="secondary" size="sm">Top</Button></Tooltip>
      <Tooltip content="Placed bottom" placement="bottom" defaultVisible><Button variant="secondary" size="sm">Bottom</Button></Tooltip>
      <Tooltip content="Placed left" placement="left" defaultVisible><Button variant="secondary" size="sm">Left</Button></Tooltip>
      <Tooltip content="Placed right" placement="right" defaultVisible><Button variant="secondary" size="sm">Right</Button></Tooltip>
    </div>
  ),
};

/* ============ ALERT ============ */
export const AlertMatrix: StoryObj = {
  name: 'Alert · matrix',
  render: () => (
    <Col gap={16}>
      <div style={{ width: 640 }}><Alert role="info"    title="Heads up"       description="Your draft is syncing to the cloud." /></div>
      <div style={{ width: 640 }}><Alert role="success" title="Saved"          description="All changes saved to the design system." /></div>
      <div style={{ width: 640 }}><Alert role="warning" title="Review needed"  description="2 components have missing tokens." /></div>
      <div style={{ width: 640 }}><Alert role="danger"  title="Failed"         description="Could not publish. Check the changelog." /></div>
    </Col>
  ),
};

/* ============ CARD ============ */
export const CardMatrix: StoryObj = {
  name: 'Card · matrix',
  render: () => (
    <Row>
      <div style={{ width: 320 }}>
        <Card title="Default card">Groups related information and sits on top of the page surface.</Card>
      </div>
      <div style={{ width: 320 }}>
        <Card title="Raised card" elevation="raised">Elevated variant — uses surface/raised token.</Card>
      </div>
    </Row>
  ),
};

/* ============ MODAL ============ */
export const ModalStory: StoryObj = {
  name: 'Modal',
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open modal</Button>
        <Modal
          open={open}
          title="Confirm deletion"
          size="md"
          onDismiss={() => setOpen(false)}
          actions={
            <>
              <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => setOpen(false)}>Delete</Button>
            </>
          }
        >
          This action can't be undone. All referenced tokens will unbind.
        </Modal>
      </>
    );
  },
};

/* ============ ICON ============ */
export const IconMatrix: StoryObj = {
  name: 'Icon · set',
  render: () => (
    <Row gap={24}>
      <Icon name="check" aria-label="check" />
      <Icon name="close" aria-label="close" />
      <Icon name="chevron" aria-label="chevron" />
      <Icon name="search" aria-label="search" />
      <Icon name="info" aria-label="info" />
      <Icon name="warn" aria-label="warn" />
      <Icon name="plus" aria-label="plus" />
      <Icon name="minus" aria-label="minus" />
    </Row>
  ),
};

/* ============ AVATAR ============ */
export const AvatarMatrix: StoryObj = {
  name: 'Avatar · size × content',
  render: () => (
    <Col gap={16}>
      <Row>
        <Avatar size="sm" initials="JG" />
        <Avatar size="md" initials="JG" />
        <Avatar size="lg" initials="JG" />
      </Row>
      <Row>
        <Avatar size="sm" />
        <Avatar size="md" />
        <Avatar size="lg" />
      </Row>
    </Col>
  ),
};

/* ============ TABS ============ */
export const TabsStory: StoryObj = {
  name: 'Tabs',
  render: () => (
    <div style={{ width: 640 }}>
      <Tabs
        items={[
          { value: 'overview', label: 'Overview' },
          { value: 'changes',  label: 'Changes' },
          { value: 'diff',     label: 'Diff' },
          { value: 'history',  label: 'History' },
        ]}
        defaultValue="overview"
      />
    </div>
  ),
};
