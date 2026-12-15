import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-chigiri under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCovenantAttestation = defineObject({
  apiName: "CovenantAttestation",
  displayName: "Covenant Attestation",
  pluralDisplayName: "Covenant Attestations",
  description: "A signed attestation record binding an adherent to the Charter Rider obligations under a specific covenant clause.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    covenantClause: str(),
    adherentId: str(),
    signedAt: ts(),
    isValid: bool(),
    attestationVersion: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisputeMediation = defineObject({
  apiName: "DisputeMediation",
  displayName: "Dispute Mediation Record",
  pluralDisplayName: "Dispute Mediation Records",
  description: "A cooperative mediation record for resolving internal disputes between adherents or between adherent and the corporation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disputeType: str(),
    openedAt: ts(),
    resolvedAt: ts(),
    resolutionScore: dbl(),
    mediatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionPolicy = defineObject({
  apiName: "JurisdictionPolicy",
  displayName: "Jurisdiction Policy",
  pluralDisplayName: "Jurisdiction Policys",
  description: "A policy record defining which jurisdictional authority governs a specific class of legal matters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    matterScope: str(),
    effectiveFrom: ts(),
    effectiveTo: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLegalAidMatter = defineObject({
  apiName: "LegalAidMatter",
  displayName: "Legal Aid Matter",
  pluralDisplayName: "Legal Aid Matters",
  description: "A referral record for a legal aid matter routed through the substrate to a licensed human practitioner.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    matterDescription: str(),
    referralRoute: str(),
    urgencyLevel: int(),
    openedAt: ts(),
    isClosed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStewardLaborAttestation = defineObject({
  apiName: "StewardLaborAttestation",
  displayName: "Steward Labor Attestation",
  pluralDisplayName: "Steward Labor Attestations",
  description: "An attestation record documenting labor contribution by a steward to the corporation's governance activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stewardId: str(),
    laborHours: dbl(),
    attestedAt: ts(),
    activityCategory: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxReceipt = defineObject({
  apiName: "TaxReceipt",
  displayName: "Tax Receipt",
  pluralDisplayName: "Tax Receipts",
  description: "A receipt record for tax-related transactions within the religious corporation, used for compliance and reporting.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    receiptNumber: str(),
    amount: dbl(),
    issuedAt: ts(),
    taxCategory: str(),
    isReconciled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCovenantAttestationForAdherent = defineLink({
  apiName: "covenantAttestationForAdherent",
  one: {
    object: objCovenantAttestation,
    metadata: {
      apiName: "relatedMatters",
      displayName: "relatedMatters",
      pluralDisplayName: "relatedMatters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalAidMatter,
    metadata: {
      apiName: "sourceAttestation",
      displayName: "sourceAttestation",
      pluralDisplayName: "sourceAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDisputeMediationUnderPolicy = defineLink({
  apiName: "disputeMediationUnderPolicy",
  one: {
    object: objDisputeMediation,
    metadata: {
      apiName: "governedMediations",
      displayName: "governedMediations",
      pluralDisplayName: "governedMediations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionPolicy,
    metadata: {
      apiName: "applicablePolicy",
      displayName: "applicablePolicy",
      pluralDisplayName: "applicablePolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStewardLaborSupportsMediation = defineLink({
  apiName: "stewardLaborSupportsMediation",
  one: {
    object: objStewardLaborAttestation,
    metadata: {
      apiName: "supportedMediations",
      displayName: "supportedMediations",
      pluralDisplayName: "supportedMediations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisputeMediation,
    metadata: {
      apiName: "contributingAttestation",
      displayName: "contributingAttestation",
      pluralDisplayName: "contributingAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaxReceiptForLegalAid = defineLink({
  apiName: "taxReceiptForLegalAid",
  one: {
    object: objTaxReceipt,
    metadata: {
      apiName: "relatedReceipts",
      displayName: "relatedReceipts",
      pluralDisplayName: "relatedReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalAidMatter,
    metadata: {
      apiName: "sourceMatter",
      displayName: "sourceMatter",
      pluralDisplayName: "sourceMatter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionPolicyGovernsAttestation = defineLink({
  apiName: "jurisdictionPolicyGovernsAttestation",
  one: {
    object: objJurisdictionPolicy,
    metadata: {
      apiName: "governedAttestations",
      displayName: "governedAttestations",
      pluralDisplayName: "governedAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCovenantAttestation,
    metadata: {
      apiName: "applicablePolicy",
      displayName: "applicablePolicy",
      pluralDisplayName: "applicablePolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionValidateCovenantAttestation = defineCreateObjectAction({
  objectType: objCovenantAttestation,
  apiName: "validate-covenant-attestation",
  displayName: "Validate Covenant Attestation",
  description: "Runs validation gates on a covenant attestation to confirm it satisfies Charter Rider §2 requirements and sets isValid accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    covenantClause: reqStr(),
    adherentId: reqStr(),
    signedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenDisputeMediation = defineCreateObjectAction({
  objectType: objDisputeMediation,
  apiName: "open-dispute-mediation",
  displayName: "Open Dispute Mediation",
  description: "Creates a new dispute mediation record, assigns a mediator, and sets openedAt to the current timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disputeType: reqStr(),
    openedAt: reqTs(),
    resolvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseLegalAidMatter = defineCreateObjectAction({
  objectType: objLegalAidMatter,
  apiName: "close-legal-aid-matter",
  displayName: "Close Legal Aid Matter",
  description: "Marks a legal aid matter as closed after the referral has been fulfilled or withdrawn.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matterDescription: reqStr(),
    referralRoute: reqStr(),
    urgencyLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyStewardLabor = defineCreateObjectAction({
  objectType: objStewardLaborAttestation,
  apiName: "verify-steward-labor",
  displayName: "Verify Steward Labor Attestation",
  description: "Performs independent verification of a steward labor attestation and updates isVerified status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stewardId: reqStr(),
    laborHours: reqDbl(),
    attestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileTaxReceipt = defineCreateObjectAction({
  objectType: objTaxReceipt,
  apiName: "reconcile-tax-receipt",
  displayName: "Reconcile Tax Receipt",
  description: "Reconciles a tax receipt against the corporation ledger and updates isReconciled status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    receiptNumber: reqStr(),
    amount: reqDbl(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
