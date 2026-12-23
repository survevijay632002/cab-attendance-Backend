import { z } from "zod";

/* ---------------- Zod Schema ---------------- */
export const driverSchema = z.object({
  firstName: z.string().min(2, "First name required"),
  middleName: z.string().min(1, "Middle name required"),
  lastName: z.string().min(2, "Last name required"),
  phoneNo: z.string().regex(/^[6-9]\d{9}$/, "10 digit mobile number"),
  address: z.string().min(5, "Address required"),
  pinCode: z.string().regex(/^\d{6}$/, "6 digit pin code"),
  carNumber: z.string().min(4, "Car number required"),
  licenseNo: z.string().min(4, "License no required"),
  panNo: z.string().regex(/^[A-Z]{5}\d{4}[A-Z]$/, "Format: ABCDE1234F"),
  aadharNo: z.string().regex(/^\d{12}$/, "12 digit Aadhar"),
  location: z.string().min(2, "Location required"),
  carWorkingLocation: z.string().min(2, "Working location required"),
  route: z.string().min(3, "Route required"),
  lat: z.coerce.number().min(-90, "Invalid lat").max(90, "Invalid lat"),
  lng: z.coerce.number().min(-180, "Invalid lng").max(180, "Invalid lng"),
  isActive: z.boolean().default(true),
  ownerName: z.string().optional(),
});

/* ---------------- Inferred Type ---------------- */
export type DriverFormValues = z.infer<typeof driverSchema>;

/* ---------------- Upload Files Type (optional) ---------------- */
export type DriverUploadType = "license" | "aadhar" | "pan" | "profile";

export type FileKey = "license" | "aadhar" | "pan" | "profile";

export type UploadedFileInfo = {
  fileName: string;
  fileId: string;
  fileUrl: string;
  fileType: string;
};

// फॉर्ममध्ये select केलेल्या files साठी state type
export type DriverFilesState = Record<FileKey, File | null>;

// backend upload नंतर मिळणाऱ्या files साठी
export type UploadedFilesMap = Partial<Record<FileKey, UploadedFileInfo>>;
