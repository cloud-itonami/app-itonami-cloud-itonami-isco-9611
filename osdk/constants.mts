export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9611" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-961-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.wastecollectionroutescheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9611" as const;
export const ONTOLOGY_DISPLAY_NAME = "Garbage and Recycling Collection Route Scheduling" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 9611 garbage-and-recycling collection route scheduling, crew management, and logistics coordination under a governor-gated actor pattern." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/waste-collection-route-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CollectionRoute": "routeId",
  "CollectionCrew": "crewId",
  "CollectionStop": "stopId",
  "WasteCollectionGovernor": "governorId",
  "CollectionAdvisor": "advisorId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "approve-collection-route": {
    "objectType": "CollectionRoute",
    "primaryKey": "routeId"
  },
  "assign-crew-to-route": {
    "objectType": "CollectionRoute",
    "primaryKey": "routeId"
  },
  "escalate-route-exception": {
    "objectType": "CollectionRoute",
    "primaryKey": "routeId"
  },
  "update-crew-certification": {
    "objectType": "CollectionCrew",
    "primaryKey": "crewId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "generate-advisor-recommendation": {
    "objectType": "CollectionAdvisor",
    "primaryKey": "advisorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
