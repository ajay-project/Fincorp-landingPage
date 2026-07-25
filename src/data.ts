import { 
  Borrower, Loan, Collateral, Payment, Employee, ActivityLog, SystemSettings, 
  CustomerTimelineEvent, ApplicationHelpRequest, ProfileChangeRequest 
} from './types';

// Helper function to format numbers in standard Indian numbering format with Rupee symbol
export const formatIndianCurrency = (amount: number): string => {
  return '₹' + amount.toLocaleString('en-IN');
};

// Initial Indian Borrowers list
export const initialBorrowers: Borrower[] = [
  {
    id: "B-9102",
    name: "Rahul Sharma",
    email: "rahul.sharma@sharmatraders.in",
    phone: "+91 98765 43210",
    personalId: "PAN: AWYPS1234D",
    address: "Flat 402, Sai Heights, Andheri West, Mumbai, Maharashtra 400053",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256&h=256",
    company: "Sharma Traders & Logistics",
    status: "Active",
    totalLoans: 2,
    totalDebt: 410000,
    dateCreated: "2024-01-15",
    bankAccount: "State Bank of India ****8812",
    employmentStatus: "Proprietor / Business Owner",
    monthlyIncome: 145000,
    assignedEmployeeId: "EMP-002",
    notes: "Pledged BIS hallmarked gold jewellery and Swift car."
  },
  {
    id: "B-8801",
    name: "Priya Verma",
    email: "priya.verma@vermafarms.in",
    phone: "+91 99887 76655",
    personalId: "Aadhaar: 4321-8765-9012",
    address: "Farmhouse No. 12, Sector 15, Noida, Uttar Pradesh 201301",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=256&h=256",
    company: "Verma Agricultural Enterprises",
    status: "Active",
    totalLoans: 1,
    totalDebt: 750000,
    dateCreated: "2024-03-22",
    bankAccount: "HDFC Bank ****1204",
    employmentStatus: "Managing Partner",
    monthlyIncome: 88000,
    assignedEmployeeId: "EMP-002",
    notes: "Noida land registry papers on file."
  },
  {
    id: "B-7402",
    name: "Amit Kumar",
    email: "amit.kumar@kumartech.in",
    phone: "+91 91234 56789",
    personalId: "PAN: CDYPK4321F",
    address: "34, Koramangala 4th Block, Bengaluru, Karnataka 560034",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=256&h=256",
    company: "Kumar Digital Solutions",
    status: "Under Review",
    totalLoans: 1,
    totalDebt: 45000,
    dateCreated: "2024-09-01",
    bankAccount: "ICICI Bank ****4091",
    employmentStatus: "Software Consultant",
    monthlyIncome: 85000,
    assignedEmployeeId: "EMP-003",
    notes: "Royal Enfield bike collateral verified."
  },
  {
    id: "B-5301",
    name: "Neha Singh",
    email: "neha.singh@singhretail.in",
    phone: "+91 88776 65544",
    personalId: "Aadhaar: 9876-5432-1098",
    address: "Shop No. 5, Gandhi Market, T. Nagar, Chennai, Tamil Nadu 600017",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=256&h=256",
    company: "Singh Fashion Boutique",
    status: "Completed",
    totalLoans: 0,
    totalDebt: 0,
    dateCreated: "2023-06-10",
    bankAccount: "Punjab National Bank ****3302",
    employmentStatus: "Retail Shop Owner",
    monthlyIncome: 120000,
    assignedEmployeeId: "EMP-002",
    notes: "Previous loan fully settled."
  },
  {
    id: "B-4109",
    name: "Anjali Singh",
    email: "anjali.singh@singhspares.in",
    phone: "+91 90123 45678",
    personalId: "PAN: KLYPM7890C",
    address: "B-12, Lajpat Nagar, New Delhi, Delhi 110024",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256",
    company: "Singh Auto Spares",
    status: "Suspended",
    totalLoans: 1,
    totalDebt: 22000,
    dateCreated: "2024-11-01",
    bankAccount: "Axis Bank ****1204",
    employmentStatus: "Dealer Assistant",
    monthlyIncome: 35000,
    assignedEmployeeId: "EMP-003",
    notes: "Payment delay follow-up in progress."
  }
];

// Initial Loans list with realistic Indian loan values and a rejected loan entry
export const initialLoans: Loan[] = [
  {
    id: "L-4091",
    borrowerId: "B-9102",
    borrowerName: "Rahul Sharma",
    amount: 85000,
    interestRate: 12.0,
    termMonths: 12,
    balance: 85000,
    status: "Active",
    monthlyPayment: 7550,
    startDate: "2024-01-20",
    dueDate: "2025-01-20",
    paymentsMade: 10,
    nextPaymentDate: "2024-11-20"
  },
  {
    id: "L-4092",
    borrowerId: "B-9102",
    borrowerName: "Rahul Sharma",
    amount: 325000,
    interestRate: 13.5,
    termMonths: 36,
    balance: 325000,
    status: "Active",
    monthlyPayment: 11030,
    startDate: "2024-11-01",
    dueDate: "2027-11-01",
    paymentsMade: 0,
    nextPaymentDate: "2024-12-01"
  },
  {
    id: "L-3012",
    borrowerId: "B-8801",
    borrowerName: "Priya Verma",
    amount: 750000,
    interestRate: 14.0,
    termMonths: 60,
    balance: 750000,
    status: "Partially Paid",
    monthlyPayment: 17450,
    startDate: "2024-03-30",
    dueDate: "2029-03-30",
    paymentsMade: 8,
    nextPaymentDate: "2024-11-30"
  },
  {
    id: "L-2210",
    borrowerId: "B-7402",
    borrowerName: "Amit Kumar",
    amount: 45000,
    interestRate: 11.5,
    termMonths: 12,
    balance: 45000,
    status: "Pending",
    monthlyPayment: 3980,
    startDate: "2024-11-15",
    dueDate: "2025-11-15",
    paymentsMade: 0,
    nextPaymentDate: "2024-11-15"
  },
  {
    id: "L-1102",
    borrowerId: "B-4109",
    borrowerName: "Anjali Singh",
    amount: 22000,
    interestRate: 15.0,
    termMonths: 6,
    balance: 22000,
    status: "Rejected",
    monthlyPayment: 3830,
    startDate: "2024-05-10",
    dueDate: "2024-11-10",
    paymentsMade: 0,
    nextPaymentDate: "N/A",
    rejectionComment: "Pledged collateral value (MacBook Pro) does not meet minimum coverage threshold for 15% rate. Request customer to pledge additional gold or vehicle collateral.",
    rejectedBy: "Vikas Gupta (Admin)"
  }
];

// Initial Collateral Assets
export const initialCollaterals: Collateral[] = [
  {
    id: "C-901",
    borrowerId: "B-9102",
    borrowerName: "Rahul Sharma",
    title: "Gold Loan — 22K Wedding Jewellery Set",
    type: "Gold Jewellery",
    estimatedValue: 120000,
    description: "Traditional 22-carat gold necklace set and bangles. Net gold weight: 145 grams hallmarked by BIS.",
    serialNumber: "BIS-HM-901283",
    status: "Verified",
    appraisalDate: "2024-01-10",
    imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=600&h=400"
  },
  {
    id: "C-902",
    borrowerId: "B-9102",
    borrowerName: "Rahul Sharma",
    title: "Car Loan — Maruti Suzuki Swift VXI",
    type: "Car",
    estimatedValue: 450000,
    description: "2023 Maruti Suzuki Swift VXI, petrol, red color. Pristine condition, single owner, under 8,500 km.",
    serialNumber: "VIN: MA3FCA12S7023910",
    status: "Appraised",
    appraisalDate: "2024-10-18",
    imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=600&h=400"
  },
  {
    id: "C-801",
    borrowerId: "B-8801",
    borrowerName: "Priya Verma",
    title: "Property Loan — Noida Sector 15 Land Registry",
    type: "Land Papers",
    estimatedValue: 1200000,
    description: "Original registry deeds and conversion papers of 1,200 sq ft residential plot in Sector 15, Noida.",
    serialNumber: "UP-REG-N15-994",
    status: "Verified",
    appraisalDate: "2024-03-15",
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600&h=400"
  },
  {
    id: "C-701",
    borrowerId: "B-7402",
    borrowerName: "Amit Kumar",
    title: "Bike Loan — Royal Enfield Bullet 350",
    type: "Bike",
    estimatedValue: 65000,
    description: "Classic Royal Enfield Bullet 350, black color, electric start. Verified single owner RC.",
    serialNumber: "ENG-RE-350-109283",
    status: "Verified",
    appraisalDate: "2024-08-25",
    imageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=600&h=400"
  },
  {
    id: "C-501",
    borrowerId: "B-4109",
    borrowerName: "Anjali Singh",
    title: "Electronics Loan — Apple MacBook Pro M2",
    type: "Electronics",
    estimatedValue: 35000,
    description: "14-inch M2 MacBook Pro (16GB RAM, 512GB SSD) with original tax purchase invoice.",
    serialNumber: "SER-APP-M2-99310",
    status: "Verified",
    appraisalDate: "2024-05-08",
    imageUrl: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=600&h=400"
  }
];

// Initial Payments
export const initialPayments: Payment[] = [
  {
    id: "P-8012",
    loanId: "L-4091",
    borrowerName: "Rahul Sharma",
    amount: 7550,
    date: "2024-10-20",
    status: "Completed",
    paymentMethod: "UPI (Google Pay)",
    reference: "UPI-4293019820-SHARMA"
  },
  {
    id: "P-8011",
    loanId: "L-3012",
    borrowerName: "Priya Verma",
    amount: 17450,
    date: "2024-10-30",
    status: "Completed",
    paymentMethod: "Net Banking (IMPS)",
    reference: "IMPS-HDFC-88210-VERMA"
  },
  {
    id: "P-8022",
    loanId: "L-4091",
    borrowerName: "Rahul Sharma",
    amount: 7550,
    date: "2024-11-20",
    status: "Pending",
    paymentMethod: "UPI (PhonePe)",
    reference: "UPI-4293992019-SHARMA"
  },
  {
    id: "P-8021",
    loanId: "L-3012",
    borrowerName: "Priya Verma",
    amount: 17450,
    date: "2024-11-30",
    status: "Pending",
    paymentMethod: "Net Banking (NEFT)",
    reference: "NEFT-HDFC-88211-VERMA"
  }
];

// Initial Customer Activity Timelines
export const initialCustomerTimelines: CustomerTimelineEvent[] = [
  {
    id: "EVT-101",
    borrowerId: "B-9102",
    title: "Customer Registered",
    description: "Rahul Sharma account created at Andheri West branch.",
    timestamp: "2024-01-15 10:30 AM",
    type: "registration"
  },
  {
    id: "EVT-102",
    borrowerId: "B-9102",
    title: "Collateral Pledged",
    description: "Pledged 22K Gold Jewellery set (Valuation: ₹1,20,000).",
    timestamp: "2024-01-15 11:15 AM",
    type: "collateral"
  },
  {
    id: "EVT-103",
    borrowerId: "B-9102",
    title: "Gold Loan Approved & Disbursed",
    description: "Loan L-4091 approved by Admin for ₹85,000 at 12% interest rate.",
    timestamp: "2024-01-20 02:00 PM",
    type: "loan"
  },
  {
    id: "EVT-104",
    borrowerId: "B-9102",
    title: "Repayment Received",
    description: "Instalment payment of ₹7,550 received via UPI.",
    timestamp: "2024-10-20 11:15 AM",
    type: "payment"
  }
];

// Initial Staff Employees with full authenticity details
export const initialEmployees: Employee[] = [
  {
    id: "EMP-001",
    name: "Vikas Gupta",
    email: "vikas.gupta@vikasfinance.in",
    phone: "+91 98200 11223",
    personalId: "PAN: ABGPG1290K",
    address: "701, Emerald Towers, Bandra West, Mumbai, Maharashtra 400050",
    emergencyContact: "Sunita Gupta (Wife): +91 98200 99887",
    role: "Administrator",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=256&h=256",
    status: "Active",
    joinedDate: "2021-04-12",
    assignedCustomersCount: 0
  },
  {
    id: "EMP-002",
    name: "Rahul Sharma (Staff)",
    email: "r.sharma@vikasfinance.in",
    phone: "+91 98765 12345",
    personalId: "Aadhaar: 5491-0029-8812",
    address: "Flat 204, Green Park, Goregaon East, Mumbai, Maharashtra 400063",
    emergencyContact: "Mahesh Sharma (Father): +91 98765 99000",
    role: "Employee",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=256&h=256",
    status: "Active",
    joinedDate: "2022-08-20",
    assignedCustomersCount: 3
  },
  {
    id: "EMP-003",
    name: "Neha Verma",
    email: "n.verma@vikasfinance.in",
    phone: "+91 99112 33445",
    personalId: "PAN: CDYPV9921M",
    address: "B-402, Lotus Apartments, Malad West, Mumbai, Maharashtra 400064",
    emergencyContact: "Rajesh Verma (Spouse): +91 99112 88776",
    role: "Employee",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=256&h=256",
    status: "Active",
    joinedDate: "2023-01-15",
    assignedCustomersCount: 2
  }
];

// Initial Staff Profile Change Requests
export const initialProfileChangeRequests: ProfileChangeRequest[] = [
  {
    id: "REQ-EMP-101",
    employeeId: "EMP-002",
    employeeName: "Rahul Sharma (Staff)",
    requestedChanges: {
      phone: "+91 98765 88990",
      address: "Flat 301, Sai Residency, Andheri East, Mumbai 400069"
    },
    reason: "Relocated to new residential address in Andheri East and updated primary contact number.",
    requestDate: "2024-11-21",
    status: "Pending"
  }
];

// Simplified Activity logs
export const initialLogs: ActivityLog[] = [
  {
    id: "LOG-001",
    operatorName: "Vikas Gupta",
    role: "Administrator",
    action: "Approved Gold Loan request",
    target: "L-4091 for Rahul Sharma (₹85,000)",
    timestamp: "2024-01-20 14:00:11",
    type: "success"
  },
  {
    id: "LOG-002",
    operatorName: "Vikas Gupta",
    role: "Administrator",
    action: "Rejected Loan request with feedback",
    target: "L-1102 for Anjali Singh (Insufficient collateral)",
    timestamp: "2024-05-10 16:22:05",
    type: "danger"
  }
];

// Public Loan Help Requests
export const initialHelpRequests: ApplicationHelpRequest[] = [
  {
    id: "REQ-301",
    applicantName: "Sanjay Mishra",
    phone: "+91 98112 23344",
    email: "sanjay.m@gmail.com",
    collateralType: "Gold Jewellery",
    estimatedLoanAmount: 85000,
    message: "Looking for an urgent gold loan for business expansion.",
    requestDate: "2024-11-20",
    status: "New"
  }
];

// Default System Settings
export const defaultSystemSettings: SystemSettings = {
  companyName: "Vikas Finance Corp",
  baseInterestRate: 12.0,
  defaultCurrency: "INR (₹)",
  theme: "system"
};

// LocalStorage helpers
export const getLocalStorage = <T>(key: string, initialValue: T): T => {
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : initialValue;
  } catch (error) {
    console.error("Error reading localStorage key " + key, error);
    return initialValue;
  }
};

export const setLocalStorage = <T>(key: string, value: T): void => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Error setting localStorage key " + key, error);
  }
};
