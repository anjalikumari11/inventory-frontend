import { z } from 'zod'

const optionalEmail = z.string().trim().max(254, 'Email must be 254 characters or fewer').refine((value) => !value || z.email().safeParse(value).success, 'Enter a valid email address')

export const customerSchema = z.object({
  name:z.string().trim().min(2, 'Full name is required').max(100, 'Name must be 100 characters or fewer'),
  phone:z.string().trim().regex(/^(?:\+91)?[6-9]\d{9}$/, 'Enter a valid Indian mobile number'),
  alternatePhone:z.string().trim().refine((value) => !value || /^(?:\+91)?[6-9]\d{9}$/.test(value), 'Enter a valid alternate mobile number'),
  email:optionalEmail,
  addressLine1:z.string().trim().min(3, 'Address line 1 is required').max(250, 'Address must be 250 characters or fewer'),
  addressLine2:z.string().trim().max(250, 'Address must be 250 characters or fewer'),
  city:z.string().trim().min(2, 'City is required').max(100),
  state:z.string().trim().min(2, 'State is required').max(100),
  pinCode:z.string().regex(/^[1-9]\d{5}$/, 'Enter a valid six-digit PIN code'),
})
