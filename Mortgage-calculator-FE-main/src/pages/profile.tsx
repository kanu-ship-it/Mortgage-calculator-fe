import React from 'react';
import { useIndividualStore } from '../store/individualStore'
import { useJointOwnerStore } from '../store/jointOwnerStore'
import { useAgentStore } from '../store/agentStore'
import { useCorporateStore } from '../store/corporateStore'

type UserType = 'individual' | 'joint-owner' | 'agent' | 'corporate' | null

const ProfilePage: React.FC = () => {
  // Load from all stores to detect user type
  const individualData = useIndividualStore((s) => s.formData)
  const jointOwnerData = useJointOwnerStore((s) => s.formData)
  const agentData = useAgentStore((s) => s.formData)
  const corporateData = useCorporateStore((s) => s.formData)

  // Detect user type by checking which store has data
  const getUserType = (): UserType => {
    if (corporateData.companyName) return 'corporate'
    if (agentData.fullName && agentData.businessName) return 'agent'
    if (jointOwnerData.firstName && jointOwnerData.coOwners.length > 0) return 'joint-owner'
    if (individualData.firstName) return 'individual'
    return null
  }

  const userType = getUserType()

  if (!userType) {
    return (
      <div className="p-6 sm:p-10 bg-white min-h-screen flex items-center justify-center">
        <div className="text-center text-gray-500">
          <p className="text-lg">No profile data found.</p>
          <p className="text-sm">Please complete your signup to view your profile.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 sm:p-10 bg-white min-h-screen">
      <div className="max-w-5xl">
        {userType === 'individual' && <IndividualProfile data={individualData} />}
        {userType === 'joint-owner' && <JointOwnerProfile data={jointOwnerData} />}
        {userType === 'agent' && <AgentProfile data={agentData} />}
        {userType === 'corporate' && <CorporateProfile data={corporateData} />}
      </div>
    </div>
  )
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const IndividualProfile: React.FC<{ data: Record<string, any> }> = ({ data }) => (
  <div className="space-y-8">
    <Section title="Individual Data">
      <div className="grid grid-cols-2 gap-6">
        <Field label="First Name" value={data.firstName} />
        <Field label="Last Name" value={data.lastName} />
      </div>
      <Field label="User Email" value={data.userEmail} />
      <div className="grid grid-cols-2 gap-6 mt-6">
        <Field label="Date of Birth" value={data.dateOfBirth} />
        <Field label="Gender" value={data.gender} />
      </div>
      <Field label="House Address" value={data.houseAddress} />
      <div className="grid grid-cols-2 gap-6 mt-6">
        <Field label="Phone Number" value={data.phoneNumber} />
        <Field label="Alternative Email" value={data.alternativeEmail} />
      </div>
      <Field label="Referral" value={data.referral} />
    </Section>

    <Section title="Employment Details">
      <Field label="Company Name" value={data.companyName} />
      <Field label="Industry" value={data.industry} />
      <Field label="Source of Funds" value={data.sourceOfFunds} />
    </Section>

    <Section title="Documentation/KYC">
      <FileField label="ID Document" value={data.idDocument} />
      <FileField label="Passport Photo" value={data.passportPhoto} />
    </Section>

    <div className="flex gap-3">
      <button className="px-6 py-2 bg-[#8b6f47] text-white rounded hover:bg-[#6d5838] transition">Save</button>
    </div>
  </div>
)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const JointOwnerProfile: React.FC<{ data: Record<string, any> }> = ({ data }) => (
  <div className="space-y-8">
    <Section title="Owner Data">
      <div className="grid grid-cols-2 gap-6">
        <Field label="First Name" value={data.firstName} />
        <Field label="Last Name" value={data.lastName} />
      </div>
      <Field label="User Email" value={data.userEmail} />
      <div className="grid grid-cols-2 gap-6 mt-6">
        <Field label="Date of Birth" value={data.dateOfBirth} />
        <Field label="Gender" value={data.gender} />
      </div>
      <Field label="House Address" value={data.houseAddress} />
      <div className="grid grid-cols-2 gap-6 mt-6">
        <Field label="Phone Number" value={data.phoneNumber} />
        <Field label="Alternative Email" value={data.alternativeEmail} />
      </div>
    </Section>

    {data.coOwners.length > 0 && (
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Co-Owner Data</h3>
        <p className="text-sm text-red-600 mb-4">You can only edit your details</p>
        {data.coOwners.map((coOwner: Record<string, string>, idx: number) => (
          <div key={coOwner.id} className="border border-gray-200 rounded p-4 mb-4">
            <h4 className="font-semibold text-gray-700 mb-4">Co-Owner {idx + 1}</h4>
            <div className="grid grid-cols-2 gap-6">
              <Field label="First Name" value={coOwner.firstName} readOnly />
              <Field label="Last Name" value={coOwner.lastName} readOnly />
            </div>
            <Field label="Email" value={coOwner.userEmail} readOnly />
            <div className="grid grid-cols-2 gap-6 mt-4">
              <Field label="Phone Number" value={coOwner.phoneNumber} readOnly />
              <Field label="Date of Birth" value={coOwner.dateOfBirth} readOnly />
            </div>
          </div>
        ))}
      </div>
    )}

    <Section title="Employment Details">
      <Field label="Company Name" value={data.companyName} />
      <Field label="Industry" value={data.industry} />
      {data.coOwners.length > 0 && (
        <>
          <Field label="Co-Owner Company Name" value={data.coOwnerCompanyName} />
          <Field label="Co-Owner Industry" value={data.coOwnerIndustry} />
        </>
      )}
    </Section>

    <Section title="Documentation/KYC">
      <FileField label="ID Document" value={data.idDocument} />
      <FileField label="Passport Photo" value={data.passportPhoto} />
      {data.coOwners.length > 0 && (
        <>
          <FileField label="Co-Owner ID Document" value={data.coOwnerIdDocument} />
          <FileField label="Co-Owner Passport Photo" value={data.coOwnerPassportPhoto} />
        </>
      )}
    </Section>

    <div className="flex gap-3">
      <button className="px-6 py-2 bg-[#8b6f47] text-white rounded hover:bg-[#6d5838] transition">Save</button>
    </div>
  </div>
)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const AgentProfile: React.FC<{ data: Record<string, any> }> = ({ data }) => (
  <div className="space-y-8">
    <Section title="Agent Data">
      <Field label="Full Name" value={data.fullName} />
      <Field label="Business Name" value={data.businessName} />
      <div className="grid grid-cols-2 gap-6 mt-6">
        <Field label="Business Registration Number" value={data.businessRegistrationNumber} />
        <Field label="CAC Number" value={data.cacNumber} />
      </div>
      <Field label="Number of Apartments Sold in a Month" value={data.apartmentsSoldInMonth} />
      <Field label="Highest Apartment Value Sold" value={data.highestApartmentValueSold} />
      <div className="grid grid-cols-2 gap-6 mt-6">
        <Field label="Official Phone Number" value={data.officialPhoneNumber} />
        <Field label="Official Email" value={data.officialEmail} />
      </div>
      <Field label="Confirm Official Email" value={data.confirmEmail} />
    </Section>

    <Section title="Documentation/KYC">
      <FileField label="Passport Photograph" value={data.passportPhoto} />
      <FileField label="Means of Identification" value={data.idDocument} />
    </Section>

    <div className="flex gap-3">
      <button className="px-6 py-2 bg-[#8b6f47] text-white rounded hover:bg-[#6d5838] transition">Save</button>
    </div>
  </div>
)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CorporateProfile: React.FC<{ data: Record<string, any> }> = ({ data }) => (
  <div className="space-y-8">
    <Section title="Company Data">
      <div className="grid grid-cols-2 gap-6">
        <Field label="Company name" value={data.companyName} />
        <Field label="Registered Company (RC) Number" value={data.registeredNumber} />
      </div>
      <Field label="Registered Company Address" value={data.registeredAddress} />
      <Field label="What Industry does your company operate in?" value={data.industry} />
      <FileField label="Certificate of Registration" value={data.idDocument} />
    </Section>

    <Section title="Contact Person's Data">
      <div className="grid grid-cols-2 gap-6">
        <Field label="Full Name" value={data.contactFullName} />
        <Field label="Designation in Company" value={data.designation} />
      </div>
      <Field label="Number of Years in Employment" value={data.yearsInEmployment} />
      <div className="grid grid-cols-2 gap-6 mt-6">
        <Field label="Official Phone Number" value={data.officialPhoneNumber} />
        <Field label="Official Email" value={data.officialEmail} />
      </div>
      <Field label="Confirm Official Email" value={data.confirmEmail} />
      <Field label="Alternate Official Email" value={data.alternateOfficialEmail} />
    </Section>

    <Section title="Documentation/KYC">
      <FileField label="Passport Photograph" value={data.passportPhoto} />
      <FileField label="Means of Identification" value={data.meansOfId} />
      <Field label="Source of Funds" value={data.sourceOfFunds} />
    </Section>

    <div className="flex gap-3">
      <button className="px-6 py-2 bg-[#8b6f47] text-white rounded hover:bg-[#6d5838] transition">Save</button>
    </div>
  </div>
)

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div>
    <h2 className="text-lg font-semibold text-gray-800 mb-4">{title}</h2>
    <div className="space-y-4">{children}</div>
  </div>
)

const Field: React.FC<{ label: string; value: string | number | File | null; readOnly?: boolean }> = ({
  label,
  value,
  readOnly
}) => (
  <div>
    <label className="block text-sm text-gray-700 mb-2">{label}</label>
    <input
      type="text"
      title={label}
      value={typeof value === 'object' ? '' : value || ''}
      readOnly={readOnly}
      disabled={readOnly}
      className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-50 text-gray-600 focus:outline-none disabled:opacity-60"
    />
  </div>
)

const FileField: React.FC<{ label: string; value: File | null }> = ({ label, value }) => (
  <div>
    <label className="block text-sm text-gray-700 mb-2">{label}</label>
    <div className="flex items-center gap-2">
      {value ? (
        <>
          <button
            type="button"
            className="bg-[#d4af37] text-white px-4 py-2 rounded cursor-pointer hover:bg-[#c49d2a]"
          >
            Change File
          </button>
          <span className="text-sm text-gray-600">{value.name}</span>
        </>
      ) : (
        <button
          type="button"
          className="bg-[#d4af37] text-white px-4 py-2 rounded cursor-pointer hover:bg-[#c49d2a]"
        >
          Choose File
        </button>
      )}
    </div>
  </div>
)

export default ProfilePage
