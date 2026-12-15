import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateRouteException {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisorId: {
      displayName: 'AdvisorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    coverageArea: {
      displayName: 'CoverageArea';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimatedDurationMinutes: {
      displayName: 'EstimatedDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isRecyclingRoute: {
      displayName: 'IsRecyclingRoute';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    routeCode: {
      displayName: 'RouteCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routeId: {
      displayName: 'RouteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceDay: {
      displayName: 'ServiceDay';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalStops: {
      displayName: 'TotalStops';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Escalate a route exception (delay, hazard, equipment failure) to human operator review.
   */
  export interface Params {
    readonly advisorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly coverageArea?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isRecyclingRoute?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly routeCode: ActionParam.PrimitiveType<'string'>;

    readonly routeId: ActionParam.PrimitiveType<'string'>;

    readonly serviceDay: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalStops?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalate a route exception (delay, hazard, equipment failure) to human operator review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateRouteException.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateRouteException.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalate a route exception (delay, hazard, equipment failure) to human operator review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [advisorId]
 * @param {ActionParam.PrimitiveType<"string">} [coverageArea]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} estimatedDurationMinutes
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isRecyclingRoute]
 * @param {ActionParam.PrimitiveType<"string">} routeCode
 * @param {ActionParam.PrimitiveType<"string">} routeId
 * @param {ActionParam.PrimitiveType<"timestamp">} serviceDay
 * @param {ActionParam.PrimitiveType<"integer">} [totalStops]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateRouteException extends ActionDefinition<escalateRouteException.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateRouteException';
    description: 'Escalate a route exception (delay, hazard, equipment failure) to human operator review.';
    displayName: 'Escalate Route Exception';
    modifiedEntities: {
      CollectionRoute: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateRouteException.ParamsDefinition;
    rid: 'ri.action.escalate-route-exception';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-route-exception';

    signatures: escalateRouteException.Signatures;
  };
  apiName: 'escalateRouteException';
  type: 'action';
  unsanitizedApiName: 'escalate-route-exception';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateRouteException: escalateRouteException = {
  apiName: 'escalateRouteException',
  type: 'action',
  unsanitizedApiName: 'escalate-route-exception',
  osdkMetadata: $osdkMetadata,
};
