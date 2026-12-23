import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Car, User, MapPin, Upload, Loader2 } from "lucide-react";

import {
  driverSchema,
  type DriverFormValues,
  type FileKey,
} from "../../types/driverFrom.Type";
import FormSection from "./FormSection";
import FormField from "./FormField";
import FileUploadBox from "./FileUploadField";

const inputCls =
  "w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white";

export default function AddDriverForm() {
  const [files, setFiles] = useState<Record<FileKey, File | null>>({
    license: null,
    aadhar: null,
    pan: null,
    profile: null,
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(driverSchema),
    defaultValues: {
      isActive: true,
      lat: 18.5204,
      lng: 73.8567,
    },
  });

  const onSubmit = async (values: DriverFormValues) => {
    console.log("Form values:", values, "Files:", files);
    toast.success("Driver created");
  };

  const handleFile = (key: FileKey, file: File | null) => {
    setFiles((prev) => ({ ...prev, [key]: file }));
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Car className="w-6 h-6 text-emerald-600" />
          Add Driver
        </h1>
        <p className="text-sm text-gray-500">Driver + vehicle details भरा</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Personal Info */}
        <FormSection title="Personal Information" icon={User}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FormField label="First Name" error={errors.firstName?.message}>
              <input {...register("firstName")} className={inputCls} />
            </FormField>
            <FormField label="Middle Name" error={errors.middleName?.message}>
              <input {...register("middleName")} className={inputCls} />
            </FormField>
            <FormField label="Last Name" error={errors.lastName?.message}>
              <input {...register("lastName")} className={inputCls} />
            </FormField>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Phone No" error={errors.phoneNo?.message}>
              <input {...register("phoneNo")} className={inputCls} />
            </FormField>
            <FormField label="Pin Code" error={errors.pinCode?.message}>
              <input {...register("pinCode")} className={inputCls} />
            </FormField>
          </div>

          <FormField label="Address" error={errors.address?.message}>
            <textarea {...register("address")} rows={2} className={inputCls} />
          </FormField>
        </FormSection>

        {/* Vehicle Info */}
        <FormSection title="Vehicle & Documents" icon={Car}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Car Number" error={errors.carNumber?.message}>
              <input {...register("carNumber")} className={inputCls} />
            </FormField>
            <FormField label="License No" error={errors.licenseNo?.message}>
              <input {...register("licenseNo")} className={inputCls} />
            </FormField>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="PAN No" error={errors.panNo?.message}>
              <input {...register("panNo")} className={inputCls} />
            </FormField>
            <FormField label="Aadhar No" error={errors.aadharNo?.message}>
              <input {...register("aadharNo")} className={inputCls} />
            </FormField>
          </div>
        </FormSection>

        {/* Location */}
        <FormSection title="Location & Route" icon={MapPin}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Location" error={errors.location?.message}>
              <input {...register("location")} className={inputCls} />
            </FormField>
            <FormField
              label="Car Working Location"
              error={errors.carWorkingLocation?.message}
            >
              <input {...register("carWorkingLocation")} className={inputCls} />
            </FormField>
          </div>

          <FormField label="Route" error={errors.route?.message}>
            <input {...register("route")} className={inputCls} />
          </FormField>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Latitude" error={errors.lat?.message}>
              <input
                {...register("lat")}
                type="number"
                step="any"
                className={inputCls}
              />
            </FormField>
            <FormField label="Longitude" error={errors.lng?.message}>
              <input
                {...register("lng")}
                type="number"
                step="any"
                className={inputCls}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Owner Name (optional)">
              <input {...register("ownerName")} className={inputCls} />
            </FormField>
            <label className="flex items-center gap-2 text-sm text-gray-700 pt-6">
              <input type="checkbox" {...register("isActive")} />
              Active
            </label>
          </div>
        </FormSection>

        {/* Documents */}
        <FormSection title="Documents (Photo Copy)" icon={Upload}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FileUploadBox
              label="License Photo Copy"
              file={files.license}
              onChange={(f) => handleFile("license", f)}
            />
            <FileUploadBox
              label="Aadhar Photo Copy"
              file={files.aadhar}
              onChange={(f) => handleFile("aadhar", f)}
            />
            <FileUploadBox
              label="PAN Photo Copy"
              file={files.pan}
              onChange={(f) => handleFile("pan", f)}
            />
            <FileUploadBox
              label="Profile Photo"
              file={files.profile}
              onChange={(f) => handleFile("profile", f)}
            />
          </div>
        </FormSection>

        {/* Submit */}
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 disabled:opacity-50"
          >
            {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
            Create Driver
          </button>
        </div>
      </form>
    </div>
  );
}
