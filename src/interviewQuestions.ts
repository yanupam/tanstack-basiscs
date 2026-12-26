export interface InterviewQuestion {
  path: string
  label: string
  description: string
}

export const interviewQuestions: InterviewQuestion[] = [
  {
    path: '/otp',
    label: 'OTP Input',
    description: 'Auto-advancing, paste-aware one-time-password input',
  },
  {
    path: '/stopwatch',
    label: 'Stopwatch',
    description: 'Start / pause / reset with lap tracking',
  },
  {
    path: '/timer',
    label: 'Timer',
    description: 'Countdown timer with start / pause / reset',
  },
  {
    path: '/broadcast',
    label: 'BroadcastChannel',
    description: 'Open a worker tab; finishing it closes the tab and updates this one',
  },
  {
    path: '/editors',
    label: 'Editor Launcher',
    description:
      'Config-driven external editors: redirect / postMessage launch, results into a cart',
  },
]
