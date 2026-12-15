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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4390 under ADR-2608130100 and ADR-0093.",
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

export const objSpecializedTradeProject = defineObject({
  apiName: "SpecializedTradeProject",
  displayName: "Specialized Trade Project",
  pluralDisplayName: "Specialized Trade Projects",
  description: "A coordination record for a specialized construction trade project under ISIC 4390, tracking scope, permits, and operational status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    tradeCategory: str(),
    siteAddress: str(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScaffoldInspection = defineObject({
  apiName: "ScaffoldInspection",
  displayName: "Scaffold Inspection",
  pluralDisplayName: "Scaffold Inspections",
  description: "Record of a scaffold erection or inspection event, tracking wall-tie integrity, base-plate condition, and collapse-hazard findings.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionDate: ts(),
    wallTieCount: int(),
    basePlateCount: int(),
    defectCount: int(),
    collapseHazardFlag: bool(),
    inspectorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPileDrivingRecord = defineObject({
  apiName: "PileDrivingRecord",
  displayName: "Pile Driving Record",
  pluralDisplayName: "Pile Driving Records",
  description: "Record of foundation-piling work including ground-borne vibration measurements and neighboring-structure impact assessments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pileCount: int(),
    maxVibrationMmPerSec: dbl(),
    neighboringStructureId: str(),
    vibrationExceededThreshold: bool(),
    occupantDisturbanceReported: bool(),
    drivingDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaterproofingApplication = defineObject({
  apiName: "WaterproofingApplication",
  displayName: "Waterproofing Application",
  pluralDisplayName: "Waterproofing Applications",
  description: "Record of a waterproofing trade application including material specifications, structural concern flags, and completion status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialType: str(),
    surfaceAreaSqM: dbl(),
    structuralConcernFlag: bool(),
    applicationDate: ts(),
    cureTimeHours: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Governor Gate",
  pluralDisplayName: "Governor Gates",
  description: "A closed-op-allowlist gate managed by the Specialized Trade Governor, enforcing site-and-permit verification, scaffold-inspection, pile-driving-vibration, and unresolved-concern ha",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateType: str(),
    gateStatus: str(),
    verificationRequired: bool(),
    lastEvaluatedAt: ts(),
    allowlistEntryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTradeAdvisorProposal = defineObject({
  apiName: "TradeAdvisorProposal",
  displayName: "Trade Advisor Proposal",
  pluralDisplayName: "Trade Advisor Proposals",
  description: "An LLM-generated proposal-only artifact from the Specialized Trade Advisor, containing proposed scheduling, flagging, or logging actions for governor review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalType: str(),
    proposedAction: str(),
    riskAssessment: str(),
    governorApprovalStatus: str(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectHasScaffoldInspection = defineLink({
  apiName: "projectHasScaffoldInspection",
  one: {
    object: objSpecializedTradeProject,
    metadata: {
      apiName: "scaffoldInspections",
      displayName: "scaffoldInspections",
      pluralDisplayName: "scaffoldInspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScaffoldInspection,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasPileDrivingRecord = defineLink({
  apiName: "projectHasPileDrivingRecord",
  one: {
    object: objSpecializedTradeProject,
    metadata: {
      apiName: "pileDrivingRecords",
      displayName: "pileDrivingRecords",
      pluralDisplayName: "pileDrivingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPileDrivingRecord,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasWaterproofingApplication = defineLink({
  apiName: "projectHasWaterproofingApplication",
  one: {
    object: objSpecializedTradeProject,
    metadata: {
      apiName: "waterproofingApplications",
      displayName: "waterproofingApplications",
      pluralDisplayName: "waterproofingApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaterproofingApplication,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectGovernedByGate = defineLink({
  apiName: "projectGovernedByGate",
  one: {
    object: objSpecializedTradeProject,
    metadata: {
      apiName: "governorGates",
      displayName: "governorGates",
      pluralDisplayName: "governorGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorGate,
    metadata: {
      apiName: "governedProject",
      displayName: "governedProject",
      pluralDisplayName: "governedProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasAdvisorProposal = defineLink({
  apiName: "projectHasAdvisorProposal",
  one: {
    object: objSpecializedTradeProject,
    metadata: {
      apiName: "advisorProposals",
      displayName: "advisorProposals",
      pluralDisplayName: "advisorProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTradeAdvisorProposal,
    metadata: {
      apiName: "originatingProject",
      displayName: "originatingProject",
      pluralDisplayName: "originatingProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSpecializedTradeProject = defineCreateObjectAction({
  objectType: objSpecializedTradeProject,
  apiName: "register-specialized-trade-project",
  displayName: "Register Specialized Trade Project",
  description: "Create a new specialized trade project coordination record under ISIC 4390 scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    tradeCategory: reqStr(),
    siteAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogScaffoldInspection = defineCreateObjectAction({
  objectType: objScaffoldInspection,
  apiName: "log-scaffold-inspection",
  displayName: "Log Scaffold Inspection",
  description: "Record a scaffold erection or inspection event with wall-tie and base-plate findings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionDate: reqTs(),
    wallTieCount: reqInt(),
    basePlateCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPileDrivingVibration = defineCreateObjectAction({
  objectType: objPileDrivingRecord,
  apiName: "record-pile-driving-vibration",
  displayName: "Record Pile Driving Vibration",
  description: "Log pile driving activity with ground-borne vibration measurements and neighboring-structure impact data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pileCount: reqInt(),
    maxVibrationMmPerSec: reqDbl(),
    neighboringStructureId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGovernorGate = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "evaluate-governor-gate",
  displayName: "Evaluate Governor Gate",
  description: "Run the closed-op-allowlist evaluation for a governor gate and update its status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateType: reqStr(),
    gateStatus: reqStr(),
    verificationRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitTradeAdvisorProposal = defineCreateObjectAction({
  objectType: objTradeAdvisorProposal,
  apiName: "submit-trade-advisor-proposal",
  displayName: "Submit Trade Advisor Proposal",
  description: "Submit an LLM-generated proposal-only artifact for governor review and approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalType: reqStr(),
    proposedAction: reqStr(),
    riskAssessment: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagWaterproofingStructuralConcern = defineCreateObjectAction({
  objectType: objWaterproofingApplication,
  apiName: "flag-waterproofing-structural-concern",
  displayName: "Flag Waterproofing Structural Concern",
  description: "Raise a structural concern flag on a waterproofing application record for governor gate review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialType: reqStr(),
    surfaceAreaSqM: reqDbl(),
    structuralConcernFlag: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
