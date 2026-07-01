'use client';

import { useMemo, useState } from 'react';

import { Button, buttonStyles } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { createWhatsAppLink } from '@/lib/links';
import { site } from '@/lib/site';

const departments = [
  'General',
  'ENT',
  'Gynecology',
  'General Surgery',
  'Orthopaedics',
  'Super Specialist',
  'ICU / Inpatient',
];

export function QuickContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [problem, setProblem] = useState('');
  const [details, setDetails] = useState('');
  const [department, setDepartment] = useState('General');

  const whatsappUrl = useMemo(
    () =>
      createWhatsAppLink({
        name,
        phone,
        department,
        problem: details.trim() ? `${problem}\n${details}` : problem,
      }),
    [department, details, name, phone, problem],
  );

  return (
    <form
      id="inquiry"
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-sm font-medium text-foreground">Patient name</span>
          <Input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter patient name"
            autoComplete="name"
            required
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-foreground">Phone number</span>
          <Input
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="Enter mobile number"
            autoComplete="tel"
            inputMode="tel"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2">
          <span className="text-sm font-medium text-foreground">Preferred department</span>
          <Select value={department} onChange={(event) => setDepartment(event.target.value)}>
            {departments.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </label>

        <label className="grid gap-2 sm:col-span-1">
          <span className="text-sm font-medium text-foreground">Quick note</span>
          <Input
            value={problem}
            onChange={(event) => setProblem(event.target.value)}
            placeholder="Describe the problem briefly"
            required
          />
        </label>
      </div>

      <label className="grid gap-2">
        <span className="text-sm font-medium text-foreground">Additional details</span>
        <Textarea
          value={details}
          onChange={(event) => setDetails(event.target.value)}
          placeholder="Add any extra details that can help the team prepare"
        />
      </label>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" size="lg" className="w-full sm:flex-1">
          WhatsApp {site.whatsappDisplay}
        </Button>
        <a
          href={site.phoneTel}
          className={buttonStyles({
            variant: 'outline',
            size: 'lg',
            className: 'w-full sm:flex-1',
          })}
        >
          Call front desk
        </a>
      </div>

      <p className="text-xs leading-6 text-muted-foreground">
        The message opens WhatsApp with the patient name and problem prefilled for{' '}
        {site.whatsappDisplay}.
      </p>
    </form>
  );
}
