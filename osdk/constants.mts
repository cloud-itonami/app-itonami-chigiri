export const REPO_FULL_NAME = "cloud-itonami/app-itonami-chigiri" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-chigiri-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.chigirireligiouscorpprocedure" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiChigiri" as const;
export const ONTOLOGY_DISPLAY_NAME = "Chigiri Legal Procedure Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed procedure substrate for a non-profit religious corporation, modelling covenant attestations, dispute mediation, jurisdiction policies, and legal aid matters within the Tamaki organism's legal" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/chigiri-religious-corp-procedure-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CovenantAttestation": "entityId",
  "DisputeMediation": "entityId",
  "JurisdictionPolicy": "entityId",
  "LegalAidMatter": "entityId",
  "StewardLaborAttestation": "entityId",
  "TaxReceipt": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "validate-covenant-attestation": {
    "objectType": "CovenantAttestation",
    "primaryKey": "entityId"
  },
  "open-dispute-mediation": {
    "objectType": "DisputeMediation",
    "primaryKey": "entityId"
  },
  "close-legal-aid-matter": {
    "objectType": "LegalAidMatter",
    "primaryKey": "entityId"
  },
  "verify-steward-labor": {
    "objectType": "StewardLaborAttestation",
    "primaryKey": "entityId"
  },
  "reconcile-tax-receipt": {
    "objectType": "TaxReceipt",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
