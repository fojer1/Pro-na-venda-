import {
  createEmptyAcademyProgress,
  StudentAcademyProgress,
} from '../data/academy/types';

export async function fetchStudentAcademyProgress(
  token: string
): Promise<StudentAcademyProgress> {
  const response = await fetch('/api/academy/progress', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Não foi possível carregar o seu progresso da academia.');
  }

  const data = (await response.json()) as {
    progress?: StudentAcademyProgress;
  };
  return data.progress ?? createEmptyAcademyProgress();
}

export async function saveStudentAcademyProgress(
  token: string,
  progress: StudentAcademyProgress
): Promise<StudentAcademyProgress> {
  const response = await fetch('/api/academy/progress', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ progress }),
  });

  if (!response.ok) {
    throw new Error('Não foi possível guardar o seu progresso na conta.');
  }

  const data = (await response.json()) as {
    progress?: StudentAcademyProgress;
  };
  return data.progress ?? progress;
}
