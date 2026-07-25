export type BorrowerStatus = 'Active' | 'Under Review' | 'Completed' | 'Suspended';

export type CollateralStatus = 'Verified' | 'Appraised' | 'Pending' | 'Liquidated';

export type LoanStatus = 'Pending' | 'Active' | 'Partially Paid' | 'Paid' | 'Closed' | 'Rejected';

export type Role = 'Administrator' | 'Employee';

export interface Borrower {
  id: string;
  name: string;
  email: string;
  phone: string; // Mobile Number
  personalId: string; // PAN or Aadhaar card
  address: string;
  avatar?: string;
  company: string; // Business name or shop name
  status: BorrowerStatus;
  totalLoans: number;
  totalDebt: number;
  dateCreated: string;
  bankAccount: string;
  employmentStatus: string;
  monthlyIncome: number;
  assignedEmployeeId?: string;
  notes?: string;
}

export interface Loan {
  id: string;
  borrowerId: string;
  borrowerName: string;
  amount: number;
  interestRate: number;
  termMonths: number;
  balance: number;
  status: LoanStatus;
  monthlyPayment: number;
  startDate: string;
  dueDate: string;
  paymentsMade: number;
  nextPaymentDate: string;
  rejectionComment?: string;
  rejectedBy?: string;
}

export interface Collateral {
  id: string;
  borrowerId: string;
  borrowerName: string;
  title: string;
  type: 'Gold Jewellery' | 'Silver' | 'Bike' | 'Scooter' | 'Car' | 'House Papers' | 'Land Papers' | 'Shop Papers' | 'Electronics' | 'Other';
  estimatedValue: number;
  description: string;
  serialNumber: string;
  status: CollateralStatus;
  appraisalDate: string;
  imageUrl?: string;
}

export interface Payment {
  id: string;
  loanId: string;
  borrowerName: string;
  amount: number;
  date: string;
  status: 'Completed' | 'Pending' | 'Overdue';
  paymentMethod: string;
  reference: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  personalId: string; // Aadhaar / PAN
  address: string;
  emergencyContact: string;
  role: Role | string;
  branch?: string;
  avatar?: string;
  status: 'Active' | 'Inactive' | 'Under Review' | 'Suspended';
  joinedDate: string;
  assignedCustomersCount?: number;
}

export interface ProfileChangeRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  requestedChanges?: {
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
    avatar?: string;
  };
  reason: string;
  requestDate: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  adminComment?: string;
}

export interface CustomerTimelineEvent {
  id: string;
  borrowerId: string;
  title: string;
  description: string;
  timestamp: string;
  type: 'registration' | 'collateral' | 'loan' | 'payment' | 'due' | 'rejection';
}

export interface ActivityLog {
  id: string;
  operatorName: string;
  role: Role;
  action: string;
  target: string;
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'danger';
}

export interface InquiryComment {
  id: string;
  authorName: string;
  authorRole: 'Administrator' | 'Employee' | string;
  text: string;
  timestamp: string;
}

export interface ApplicationHelpRequest {
  id: string;
  customerName?: string;
  applicantName?: string;
  phone: string;
  email?: string;
  amountRequested?: number;
  estimatedLoanAmount?: number;
  collateralType: string;
  message?: string;
  requestDate?: string;
  submittedAt?: string;
  status: 'New' | 'Contacted';
  source?: 'apply-modal' | 'contact-form';
  hiddenByAdmin?: boolean;
  comments?: InquiryComment[];
}

export interface SystemSettings {
  companyName: string;
  currencySymbol?: string;
  defaultCurrency?: string;
  dateFormat?: string;
  primaryColor?: string;
  emailNotifications?: boolean;
  smsAlerts?: boolean;
  baseInterestRate?: number;
  theme?: string;
}

// Utility helper to get initials from a person's name
export const getInitials = (name: string): string => {
  if (!name) return 'VF';
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};
