export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4390" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-439-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isic4390specializedconstruction" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4390" as const;
export const ONTOLOGY_DISPLAY_NAME = "Other Specialized Construction Activities" as const;
export const ONTOLOGY_SUMMARY = "Coordination-only ontology for ISIC Rev.5 4390 specialized construction trades covering scaffolding erection, foundation-piling, waterproofing, and similar specialty trades outside 4321/4322/4329/4330" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isic-4390-specialized-construction-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SpecializedTradeProject": "entityId",
  "ScaffoldInspection": "entityId",
  "PileDrivingRecord": "entityId",
  "WaterproofingApplication": "entityId",
  "GovernorGate": "entityId",
  "TradeAdvisorProposal": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-specialized-trade-project": {
    "objectType": "SpecializedTradeProject",
    "primaryKey": "entityId"
  },
  "log-scaffold-inspection": {
    "objectType": "ScaffoldInspection",
    "primaryKey": "entityId"
  },
  "record-pile-driving-vibration": {
    "objectType": "PileDrivingRecord",
    "primaryKey": "entityId"
  },
  "evaluate-governor-gate": {
    "objectType": "GovernorGate",
    "primaryKey": "entityId"
  },
  "submit-trade-advisor-proposal": {
    "objectType": "TradeAdvisorProposal",
    "primaryKey": "entityId"
  },
  "flag-waterproofing-structural-concern": {
    "objectType": "WaterproofingApplication",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
