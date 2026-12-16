import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCovenantAttestation = defineObject({
  apiName: "CovenantAttestation",
  displayName: "Covenant Attestation",
  pluralDisplayName: "Covenant Attestations",
  description: "On-chain attestation record binding a procedural act to the Chigiri covenant framework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didSubject: str(),
    covenantScope: str(),
    attestedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisputeMediation = defineObject({
  apiName: "DisputeMediation",
  displayName: "Dispute Mediation",
  pluralDisplayName: "Dispute Mediations",
  description: "Procedural record tracking a dispute mediation case through Council gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disputeOrigin: str(),
    councilLevel: int(),
    mediationStatus: str(),
    openedAt: ts(),
    resolutionRequired: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionPolicy = defineObject({
  apiName: "JurisdictionPolicy",
  displayName: "Jurisdiction Policy",
  pluralDisplayName: "Jurisdiction Policys",
  description: "Policy record defining jurisdictional boundaries and routing rules for legal procedures.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionScope: str(),
    routingRule: str(),
    policyVersion: int(),
    effectiveFrom: ts(),
    activeFlag: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLegalAidMatter = defineObject({
  apiName: "LegalAidMatter",
  displayName: "Legal Aid Matter",
  pluralDisplayName: "Legal Aid Matters",
  description: "Record of a legal aid matter referred through the Chigiri substrate for human actor review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    matterType: str(),
    referralRoute: str(),
    priorityLevel: int(),
    openedAt: ts(),
    closedFlag: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStewardLaborAttestation = defineObject({
  apiName: "StewardLaborAttestation",
  displayName: "Steward Labor Attestation",
  pluralDisplayName: "Steward Labor Attestations",
  description: "Attestation record verifying steward labor contributions and compliance within the organism.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stewardId: str(),
    laborScope: str(),
    verificationDigest: str(),
    attestedAt: ts(),
    compliantFlag: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxReceipt = defineObject({
  apiName: "TaxReceipt",
  displayName: "Tax Receipt",
  pluralDisplayName: "Tax Receipts",
  description: "Tax receipt record for financial transactions within the religious-corporation procedure substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    receiptAmount: dbl(),
    fiscalYear: int(),
    reconciledFlag: bool(),
    issuedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCovenantAttestsToDispute = defineLink({
  apiName: "covenantAttestsToDispute",
  one: {
    object: objCovenantAttestation,
    metadata: {
      apiName: "disputeMediations",
      displayName: "disputeMediations",
      pluralDisplayName: "disputeMediations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisputeMediation,
    metadata: {
      apiName: "covenantAttestations",
      displayName: "covenantAttestations",
      pluralDisplayName: "covenantAttestations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionGovernsLegalAid = defineLink({
  apiName: "jurisdictionGovernsLegalAid",
  one: {
    object: objJurisdictionPolicy,
    metadata: {
      apiName: "legalAidMatters",
      displayName: "legalAidMatters",
      pluralDisplayName: "legalAidMatters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalAidMatter,
    metadata: {
      apiName: "jurisdictionPolicies",
      displayName: "jurisdictionPolicies",
      pluralDisplayName: "jurisdictionPolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStewardAttestsForLegalAid = defineLink({
  apiName: "stewardAttestsForLegalAid",
  one: {
    object: objStewardLaborAttestation,
    metadata: {
      apiName: "legalAidMatters",
      displayName: "legalAidMatters",
      pluralDisplayName: "legalAidMatters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalAidMatter,
    metadata: {
      apiName: "stewardLaborAttestations",
      displayName: "stewardLaborAttestations",
      pluralDisplayName: "stewardLaborAttestations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaxReceiptLinkedToDispute = defineLink({
  apiName: "taxReceiptLinkedToDispute",
  one: {
    object: objTaxReceipt,
    metadata: {
      apiName: "disputeMediations",
      displayName: "disputeMediations",
      pluralDisplayName: "disputeMediations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisputeMediation,
    metadata: {
      apiName: "taxReceipts",
      displayName: "taxReceipts",
      pluralDisplayName: "taxReceipts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionPolicyCoversCovenant = defineLink({
  apiName: "jurisdictionPolicyCoversCovenant",
  one: {
    object: objJurisdictionPolicy,
    metadata: {
      apiName: "covenantAttestations",
      displayName: "covenantAttestations",
      pluralDisplayName: "covenantAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCovenantAttestation,
    metadata: {
      apiName: "jurisdictionPolicies",
      displayName: "jurisdictionPolicies",
      pluralDisplayName: "jurisdictionPolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "chigiriReligiousCorpProcedureToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "chigiriReligiousCorpProcedureGovernedRecords",
      displayName: "chigiriReligiousCorpProcedureGovernedRecords",
      pluralDisplayName: "chigiriReligiousCorpProcedureGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCovenantAttestation,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "chigiriReligiousCorpProcedureToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "chigiriReligiousCorpProcedureDomainItems",
      displayName: "chigiriReligiousCorpProcedureDomainItems",
      pluralDisplayName: "chigiriReligiousCorpProcedureDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCovenantAttestation,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionValidateCovenantAttestation = defineCreateObjectAction({
  objectType: objCovenantAttestation,
  apiName: "validate-covenant-attestation",
  displayName: "Validate Covenant Attestation",
  description: "Validates a covenant attestation record against the validation digest and egress policy constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didSubject: reqStr(),
    covenantScope: reqStr(),
    attestedAt: reqTs(),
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
  description: "Opens a new dispute mediation case and assigns the required Council voting level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disputeOrigin: reqStr(),
    councilLevel: reqInt(),
    mediationStatus: reqStr(),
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
  description: "Reconciles a tax receipt against fiscal records and updates the reconciled flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    receiptAmount: reqDbl(),
    fiscalYear: reqInt(),
    reconciledFlag: reqBool(),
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
  displayName: "Verify Steward Labor",
  description: "Verifies a steward labor attestation against the verification digest and compliance requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stewardId: reqStr(),
    laborScope: reqStr(),
    verificationDigest: reqStr(),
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
  description: "Closes a legal aid matter after referral completion and updates the closed flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matterType: reqStr(),
    referralRoute: reqStr(),
    priorityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
