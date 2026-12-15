import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateCrewCertification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationLevel: {
      displayName: 'CertificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crewId: {
      displayName: 'CrewId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    crewName: {
      displayName: 'CrewName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    crewSize: {
      displayName: 'CrewSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspectionDate: {
      displayName: 'LastInspectionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    routeId: {
      displayName: 'RouteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Update the certification level of a collection crew following inspection or training completion.
   */
  export interface Params {
    readonly certificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crewId: ActionParam.PrimitiveType<'string'>;

    readonly crewName: ActionParam.PrimitiveType<'string'>;

    readonly crewSize: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspectionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly routeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the certification level of a collection crew following inspection or training completion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateCrewCertification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateCrewCertification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the certification level of a collection crew following inspection or training completion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crewId
 * @param {ActionParam.PrimitiveType<"string">} crewName
 * @param {ActionParam.PrimitiveType<"integer">} crewSize
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectionDate]
 * @param {ActionParam.PrimitiveType<"string">} [routeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateCrewCertification extends ActionDefinition<updateCrewCertification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateCrewCertification';
    description: 'Update the certification level of a collection crew following inspection or training completion.';
    displayName: 'Update Crew Certification';
    modifiedEntities: {
      CollectionCrew: {
        created: true;
        modified: false;
      };
    };
    parameters: updateCrewCertification.ParamsDefinition;
    rid: 'ri.action.update-crew-certification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-crew-certification';

    signatures: updateCrewCertification.Signatures;
  };
  apiName: 'updateCrewCertification';
  type: 'action';
  unsanitizedApiName: 'update-crew-certification';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateCrewCertification: updateCrewCertification = {
  apiName: 'updateCrewCertification',
  type: 'action',
  unsanitizedApiName: 'update-crew-certification',
  osdkMetadata: $osdkMetadata,
};
