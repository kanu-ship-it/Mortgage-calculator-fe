import { agentSchema } from '../schemas/agent';
import { corporateSchema } from '../schemas/corporate';
import { jointOwnerSchema } from '../schemas/jointOwner';

export async function submitAgentSignupFD(fd: FormData) {
  // Optional client-side minimal validation: extract text fields to validate with zod
  const extract: Record<string, string> = {};
  ['fullName','phoneNumber','officialEmail','confirmOfficialEmail','password','confirmPassword','privacyPolicy','termsCondition','cookiePolicy'].forEach(k => {
    const v = fd.get(k);
    if (v != null) extract[k] = String(v);
  });

  const parseResult = agentSchema.safeParse(extract);
  if (!parseResult.success) {
    throw new Error('Validation failed: ' + JSON.stringify(parseResult.error.format()));
  }

  const res = await fetch('/api/agent-signup', {
    method: 'POST',
    body: fd
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Submission failed');
  }
  return res.json().catch(() => null);
}

export async function submitCorporateSignupFD(fd: FormData) {
  const extract: Record<string, string> = {};
  ['companyName','contactFullName','officialPhoneNumber','officialEmail','confirmEmail','password','confirmPassword','privacyPolicy','termsCondition','cookiePolicy'].forEach(k => {
    const v = fd.get(k);
    if (v != null) extract[k] = String(v);
  });

  const parseResult = corporateSchema.safeParse(extract);
  if (!parseResult.success) {
    throw new Error('Validation failed: ' + JSON.stringify(parseResult.error.format()));
  }

  const res = await fetch('/api/corporate-signup', {
    method: 'POST',
    body: fd
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Submission failed');
  }
  return res.json().catch(() => null);
}

export async function submitJointOwnerSignupFD(fd: FormData) {
  const extract: Record<string, string> = {};
  ['firstName','lastName','userEmail','confirmEmail','dateOfBirth','gender','houseAddress','phoneNumber','password','confirmPassword','referral','companyName','industry','coOwnerCompanyName','coOwnerIndustry','sourceOfFunds','coOwnerSourceOfFunds','privacyPolicy','termsCondition','cookiePolicy'].forEach(k => {
    const v = fd.get(k);
    if (v != null) extract[k] = String(v);
  });

  const parseResult = jointOwnerSchema.safeParse(extract);
  if (!parseResult.success) {
    throw new Error('Validation failed: ' + JSON.stringify(parseResult.error.format()));
  }

  const res = await fetch('/api/joint-owner-signup', {
    method: 'POST',
    body: fd
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Submission failed');
  }
  return res.json().catch(() => null);
}

