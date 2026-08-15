import type { BuildFormData, PCBuild } from '../types';

const API_BASE = import.meta.env.VITE_API_URL || '';

export async function generateBuild(formData: BuildFormData): Promise<PCBuild> {
  const response = await fetch(`${API_BASE}/api/generate-build`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ formData }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(errorData.error || `Server error: ${response.status}`);
  }

  const data = await response.json();

  if (!data.success || !data.build) {
    throw new Error(data.error || 'Invalid response from server');
  }

  return data.build as PCBuild;
}
