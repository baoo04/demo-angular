export const FORM_ERRORS: Record<string, (error?: any) => string> = {
  required: () => 'This field is required',

  minlength: (error) =>
    `Minimum ${error.requiredLength} characters (currently ${error.actualLength})`,

  maxlength: (error) => `Maximum ${error.requiredLength} characters`,

  email: () => 'Invalid email format',

  pattern: () => 'Invalid format',
};
