// This file is kept for backward compatibility
// Email functionality has been moved to Web3Forms
// AI summarization functionality is available if needed

export type FormState = {
  success: boolean;
  message: string;
  summary?: string;
  isUrgent?: boolean;
};

// Note: This file is deprecated. Forms now use Web3Forms for submission.
// If you need AI processing, import directly from the AI flows.
