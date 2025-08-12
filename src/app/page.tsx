'use client';

import { useState } from 'react';
import jsPDF from 'jspdf';

type FormData = {
  role: 'Player' | 'Coach';
  position: string;
  strengths: string;
  weaknesses: string;
  availability: string;
  email: string;
};

const defaultData: FormData = {
  role: 'Player',
  position: '',
  strengths: '',
  weaknesses: '',
  availability: '',
  email: '',
};

const drillsByPosition: Record<string, string[]> = {
  Forward: [
    'Sprint drills for acceleration',
    'Shooting practice on target',
    '1v1 attacking moves',
  ],
  Midfielder: [
    'Passing accuracy drills',
    'Ball control exercises',
    'Vision and positioning practice',
  ],
  Defender: [
    'Tackling technique drills',
    'Marking and positioning',
    'Heading and clearing exercises',
  ],
  Goalkeeper: [
    'Shot stopping practice',
    'Distribution drills',
    'Reaction and agility exercises',
  ],
  // add more as you want
};

export default function Home() {
  const [form, setForm] = useState<FormData>(defaultData);
  const [generating, setGenerating] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function generatePlan() {
    setGenerating(true);

    const doc = new jsPDF();

    doc.setFontSize(22);
    doc.text('BallerLab 6-Week Training Plan', 20, 20);

    doc.setFontSize(16);
    doc.text(`Role: ${form.role}`, 20, 40);
    doc.text(`Position: ${form.position}`, 20, 50);

    doc.setFontSize(14);
    doc.text('Strengths:', 20, 70);
    doc.text(form.strengths || 'N/A', 20, 80);

    doc.text('Weaknesses:', 20, 95);
    doc.text(form.weaknesses || 'N/A', 20, 105);

    doc.text('Availability:', 20, 120);
    doc.text(form.availability || 'N/A', 20, 130);

    const drills = drillsByPosition[form.position] || [
      'General fitness drills',
      'Ball control exercises',
      'Tactical awareness training',
    ];

    let y = 150;
    doc.setFontSize(18);
    doc.text('Weekly Plan Overview:', 20, y);
    y += 10;

    for (let week = 1; week <= 6; week++) {
      y += 15;
      doc.setFontSize(16);
      doc.text(`Week ${week}`, 20, y);
      y += 8;
      doc.setFontSize(12);

      drills.forEach((drill, idx) => {
        doc.text(`- ${drill}`, 25, y + idx * 8);
      });
      y += drills.length * 8;
    }

    doc.save('ballerlab-6week-plan.pdf');
    setGenerating(false);
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50">
      <h1 className="text-4xl font-bold mb-6 text-purple-700">BallerLab - Personalized Football Plan</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          generatePlan();
        }}
        className="w-full max-w-lg bg-white p-8 rounded shadow-md"
      >
        <label className="block mb-4">
          <span className="text-gray-700 font-semibold">Are you a Player or a Coach?</span>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
            required
          >
            <option>Player</option>
            <option>Coach</option>
          </select>
        </label>

        <label className="block mb-4">
          <span className="text-gray-700 font-semibold">Position</span>
          <select
            name="position"
            value={form.position}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
            required
          >
            <option value="">Select position</option>
            <option>Forward</option>
            <option>Midfielder</option>
            <option>Defender</option>
            <option>Goalkeeper</option>
          </select>
        </label>

        <label className="block mb-4">
          <span className="text-gray-700 font-semibold">Strengths</span>
          <textarea
            name="strengths"
            value={form.strengths}
            onChange={handleChange}
            placeholder="What are your strengths?"
            className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
            rows={2}
          />
        </label>

        <label className="block mb-4">
          <span className="text-gray-700 font-semibold">Weaknesses</span>
          <textarea
            name="weaknesses"
            value={form.weaknesses}
            onChange={handleChange}
            placeholder="What do you want to improve?"
            className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
            rows={2}
          />
        </label>

        <label className="block mb-4">
          <span className="text-gray-700 font-semibold">Availability</span>
          <input
            type="text"
            name="availability"
            value={form.availability}
            onChange={handleChange}
            placeholder="e.g., 3 days per week"
            className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
            required
          />
        </label>

        <label className="block mb-6">
          <span className="text-gray-700 font-semibold">Email</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your email"
            className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
            required
          />
        </label>

        <button
          type="submit"
          disabled={generating}
          className="w-full bg-purple-700 hover:bg-purple-800 text-white font-bold py-3 rounded disabled:opacity-50"
        >
          {generating ? 'Generating Plan...' : 'Get My Plan (PDF)'}
        </button>
      </form>
    </main>
  );
}
