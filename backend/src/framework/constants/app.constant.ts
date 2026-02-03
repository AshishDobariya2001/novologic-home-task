export const APP_NAME = 'MedC';

export enum DefaultStatus {
  ACTIVE = 'active',
  BLOCKED = 'blocked',
  DELETED = 'deleted',
  INACTIVE = 'inactive',
  DRAFT = 'draft',
}
export enum LoginRegisterType {
  EMAIL = 'email',
  MOBILE_NUMBER = 'mobile_number',
}

export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  DOCTOR = 'doctor',
  PATIENT = 'patient',
  HOSPITAL_ADMIN = 'hospital_admin',
  LAB_ADMIN = 'lab_admin',
}
