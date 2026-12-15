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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9611 under ADR-2608130100 and ADR-0093.",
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

export const objCollectionRoute = defineObject({
  apiName: "CollectionRoute",
  displayName: "Collection Route",
  pluralDisplayName: "Collection Routes",
  description: "A scheduled garbage or recycling collection route assigned to a crew for a given service day.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    routeCode: str(),
    serviceDay: ts(),
    estimatedDurationMinutes: int(),
    totalStops: int(),
    isRecyclingRoute: bool(),
    coverageArea: str(),
    governorId: str(),
    advisorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionCrew = defineObject({
  apiName: "CollectionCrew",
  displayName: "Collection Crew",
  pluralDisplayName: "Collection Crews",
  description: "A team of garbage and recycling collectors assigned to operate collection routes.",
  primaryKeyPropertyApiName: "crewId",
  titlePropertyApiName: "crewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    crewId: str(),
    crewName: str(),
    crewSize: int(),
    certificationLevel: str(),
    isActive: bool(),
    lastInspectionDate: ts(),
    routeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionStop = defineObject({
  apiName: "CollectionStop",
  displayName: "Collection Stop",
  pluralDisplayName: "Collection Stops",
  description: "An individual waste or recycling collection point along a route.",
  primaryKeyPropertyApiName: "stopId",
  titlePropertyApiName: "stopId",
  implementsInterfaces: interfaceMapping,
  properties: {
    stopId: str(),
    stopSequence: int(),
    address: str(),
    wasteType: str(),
    estimatedVolumeLiters: dbl(),
    isSpecialHandling: bool(),
    routeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasteCollectionGovernor = defineObject({
  apiName: "WasteCollectionGovernor",
  displayName: "Waste Collection Governor",
  pluralDisplayName: "Waste Collection Governors",
  description: "The governor entity that gates decisions made by the waste collection actor, enforcing policy and approval workflows.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorPolicy: str(),
    approvalThreshold: dbl(),
    isEscalationEnabled: bool(),
    lastPolicyUpdate: ts(),
    maxConcurrentRoutes: int(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionAdvisor = defineObject({
  apiName: "CollectionAdvisor",
  displayName: "Collection Advisor",
  pluralDisplayName: "Collection Advisors",
  description: "An advisory entity that provides route optimization and crew assignment recommendations to the waste collection actor.",
  primaryKeyPropertyApiName: "advisorId",
  titlePropertyApiName: "advisorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    advisorId: str(),
    recommendationEngine: str(),
    optimizationScore: dbl(),
    lastRecommendationDate: ts(),
    isAutoApprove: bool(),
    confidenceLevel: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record of a governance decision or operational event in the waste collection system.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorId: str(),
    governorDecision: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRouteAssignedToCrew = defineLink({
  apiName: "routeAssignedToCrew",
  one: {
    object: objCollectionRoute,
    metadata: {
      apiName: "assignedRoutes",
      displayName: "assignedRoutes",
      pluralDisplayName: "assignedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionCrew,
    metadata: {
      apiName: "assignedRoute",
      displayName: "assignedRoute",
      pluralDisplayName: "assignedRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkRouteContainsStop = defineLink({
  apiName: "routeContainsStop",
  one: {
    object: objCollectionRoute,
    metadata: {
      apiName: "routeStops",
      displayName: "routeStops",
      pluralDisplayName: "routeStops",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionStop,
    metadata: {
      apiName: "parentRoute",
      displayName: "parentRoute",
      pluralDisplayName: "parentRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkGovernorOverseesRoute = defineLink({
  apiName: "governorOverseesRoute",
  one: {
    object: objWasteCollectionGovernor,
    metadata: {
      apiName: "governedRoutes",
      displayName: "governedRoutes",
      pluralDisplayName: "governedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionRoute,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkAdvisorRecommendsRoute = defineLink({
  apiName: "advisorRecommendsRoute",
  one: {
    object: objCollectionAdvisor,
    metadata: {
      apiName: "recommendedRoutes",
      displayName: "recommendedRoutes",
      pluralDisplayName: "recommendedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionRoute,
    metadata: {
      apiName: "recommendingAdvisor",
      displayName: "recommendingAdvisor",
      pluralDisplayName: "recommendingAdvisor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "advisorId",
});

export const linkAuditEntryRecordsGovernorAction = defineLink({
  apiName: "auditEntryRecordsGovernorAction",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedGovernorActions",
      displayName: "recordedGovernorActions",
      pluralDisplayName: "recordedGovernorActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasteCollectionGovernor,
    metadata: {
      apiName: "recordedByGovernor",
      displayName: "recordedByGovernor",
      pluralDisplayName: "recordedByGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionApproveCollectionRoute = defineCreateObjectAction({
  objectType: objCollectionRoute,
  apiName: "approve-collection-route",
  displayName: "Approve Collection Route",
  description: "Approve a scheduled collection route after governor review, transitioning it to active status.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    routeCode: reqStr(),
    serviceDay: reqTs(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToRoute = defineCreateObjectAction({
  objectType: objCollectionRoute,
  apiName: "assign-crew-to-route",
  displayName: "Assign Crew to Route",
  description: "Assign a collection crew to a specific route for a given service day.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    routeCode: reqStr(),
    serviceDay: reqTs(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateRouteException = defineCreateObjectAction({
  objectType: objCollectionRoute,
  apiName: "escalate-route-exception",
  displayName: "Escalate Route Exception",
  description: "Escalate a route exception (delay, hazard, equipment failure) to human operator review.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    routeCode: reqStr(),
    serviceDay: reqTs(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateCrewCertification = defineCreateObjectAction({
  objectType: objCollectionCrew,
  apiName: "update-crew-certification",
  displayName: "Update Crew Certification",
  description: "Update the certification level of a collection crew following inspection or training completion.",
  status: "active",
  parameterConfiguration: {
    crewId: reqStr(),
    crewName: reqStr(),
    crewSize: reqInt(),
    certificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Append an immutable audit ledger entry recording a governance or operational event.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateAdvisorRecommendation = defineCreateObjectAction({
  objectType: objCollectionAdvisor,
  apiName: "generate-advisor-recommendation",
  displayName: "Generate Advisor Recommendation",
  description: "Trigger the advisor to produce route optimization and crew assignment recommendations.",
  status: "active",
  parameterConfiguration: {
    advisorId: reqStr(),
    recommendationEngine: reqStr(),
    optimizationScore: reqDbl(),
    lastRecommendationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
