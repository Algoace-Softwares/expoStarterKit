import {z} from 'zod';
import {REGEX} from '../constants/regex';
import {translate} from '@/i18n/utils';
import {en} from '@/labels';

/*
 ** Validation schema for email
 */
export const emailSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, {message: en.MESSAGES.emailRequired})
    .email({message: en.MESSAGES.emailInvalid})
    .toLowerCase(),
});

/*
 ** Validation schema for password when login in
 */
export const loginPasswordSchema = z.object({
  password: z.string().trim().min(1, {message: en.MESSAGES.passwordReq}),
});

/*
 ** Validation schema for password when login in
 */
export const signUpPasswordSchema = z.object({
  password: z
    .string()
    .trim()
    .min(1, {message: en.MESSAGES.passwordReq})
    .max(25, {message: en.MESSAGES.passwordTooLong})
    .regex(REGEX.password, {message: en.MESSAGES.passwordLength}),
});

/*
 ** Validation schema for change password
 */
export const changePasswordSchema = z
  .object({
    currentPassword: z.string().trim().min(1, {message: en.MESSAGES.oldPasswordReq}),
    newPassword: z
      .string()
      .trim()
      .min(1, {message: en.MESSAGES.newPasswordReq})
      .max(25, {message: en.MESSAGES.passwordTooLong})
      .regex(REGEX.password, {message: en.MESSAGES.passwordLength}),
    confirmNewPassword: z.string().trim().min(1, {message: en.MESSAGES.confirmPasswordReq}),
  })
  .superRefine((data, ctx) => {
    if (data.newPassword && data.confirmNewPassword && data.newPassword?.trim() !== data.confirmNewPassword?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: translate('MESSAGES.passwordNotMatch'),
        path: ['confirmNewPassword'],
      });
    }
  });

/*
 ** Validation schema for newPasswordSchema
 */
export const newPasswordSchema = z
  .object({
    password: z
      .string()
      .min(1, {message: 'MESSAGES.passwordReq'})
      .max(25, {message: en.MESSAGES.passwordTooLong})
      .regex(REGEX.password, {message: 'MESSAGES.passwordLength'}),
    confirmPassword: z.string().min(1, {message: 'MESSAGES.confirmPasswordReq'}),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'MESSAGES.passwordNotMatch',
    path: ['confirmPassword'],
  });

export const nameSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, {message: en.MESSAGES.firstNameRequired})
    .min(2, {message: en.MESSAGES.firstNameLength})
    .max(25, {message: en.MESSAGES.firstNameLength})
    .regex(/^[a-zA-Z]+(?:\s+[a-zA-Z]+)*$/, {message: en.MESSAGES.firstNameLength}),

  lastName: z
    .string()
    .trim()
    .max(25, {message: en.MESSAGES.lastNameLength})
    .optional()
    .default('')
    .refine(value => value === '' || /^[a-zA-Z]+(?: [a-zA-Z]+)*\.?[a-zA-Z]*$/.test(value), {
      message: en.MESSAGES.lastNameLength,
    }),
});

/*
 ** OTP filed Schema
 */
export const OTPCodeSchema = z.object({
  confirmationCode: z
    .string()
    .trim()
    .min(1, {message: en.MESSAGES.enterOTP})
    .length(6, {message: en.MESSAGES.otpLength})
    .regex(/^\d{6}$/, {message: en.MESSAGES.otpLength}),
});

/*
 ** Login form schema
 */
export const loginUserSchema = emailSchema.merge(loginPasswordSchema);

/*
 ** signup form schema
 */
export const signUpUserSchema = emailSchema.merge(signUpPasswordSchema);
/*
 ** reset form schema
 */
export const resetPasswordSchema = OTPCodeSchema.extend({
  newPassword: z
    .string()
    .trim()
    .min(1, {message: en.MESSAGES.newPasswordReq})
    .max(25, {message: en.MESSAGES.newPasswordTooLong})
    .regex(REGEX.password, {message: en.MESSAGES.newPasswordLength}),
  confirmPassword: z.string().trim().min(1, {message: en.MESSAGES.confirmPasswordReq}),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: en.MESSAGES.passwordNotMatch,
  path: ['confirmPassword'],
});

/*
 ** Validation schema for signup
 */
export const UserSignup = nameSchema
  .merge(signUpUserSchema)
  .extend({
    confirmPassword: z.string().trim().min(1, {message: en.MESSAGES.confirmPasswordReq}),
    dob: z
      .date({
        required_error: 'Date of birth is required',
        invalid_type_error: 'Date of birth is required',
      })
      .nullable()
      .refine(val => val !== null, {message: 'Date of birth is required'})
      .refine(
        val => {
          if (!val) return false;
          const today = new Date();
          const age = today.getFullYear() - val.getFullYear();
          const monthDiff = today.getMonth() - val.getMonth();
          const dayDiff = today.getDate() - val.getDate();
          return age > 18 || (age === 18 && (monthDiff > 0 || (monthDiff === 0 && dayDiff >= 0)));
        },
        {message: 'You must be at least 18 years old'},
      ),
    role: z.string().min(1, {message: 'Role selection is required'}),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: en.MESSAGES.passwordNotMatch,
    path: ['confirmPassword'],
  });
