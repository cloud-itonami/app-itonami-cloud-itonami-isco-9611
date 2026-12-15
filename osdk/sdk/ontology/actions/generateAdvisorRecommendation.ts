import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateAdvisorRecommendation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisorId: {
      displayName: 'AdvisorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isAutoApprove: {
      displayName: 'IsAutoApprove';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRecommendationDate: {
      displayName: 'LastRecommendationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    optimizationScore: {
      displayName: 'OptimizationScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    recommendationEngine: {
      displayName: 'RecommendationEngine';
      multiplicity: false;
      nullable: false;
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
   * Trigger the advisor to produce route optimization and crew assignment recommendations.
   */
  export interface Params {
    readonly advisorId: ActionParam.PrimitiveType<'string'>;

    readonly confidenceLevel?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAutoApprove?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRecommendationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly optimizationScore: ActionParam.PrimitiveType<'double'>;

    readonly recommendationEngine: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger the advisor to produce route optimization and crew assignment recommendations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateAdvisorRecommendation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateAdvisorRecommendation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger the advisor to produce route optimization and crew assignment recommendations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} advisorId
 * @param {ActionParam.PrimitiveType<"double">} [confidenceLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAutoApprove]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastRecommendationDate
 * @param {ActionParam.PrimitiveType<"double">} optimizationScore
 * @param {ActionParam.PrimitiveType<"string">} recommendationEngine
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateAdvisorRecommendation extends ActionDefinition<generateAdvisorRecommendation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateAdvisorRecommendation';
    description: 'Trigger the advisor to produce route optimization and crew assignment recommendations.';
    displayName: 'Generate Advisor Recommendation';
    modifiedEntities: {
      CollectionAdvisor: {
        created: true;
        modified: false;
      };
    };
    parameters: generateAdvisorRecommendation.ParamsDefinition;
    rid: 'ri.action.generate-advisor-recommendation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-advisor-recommendation';

    signatures: generateAdvisorRecommendation.Signatures;
  };
  apiName: 'generateAdvisorRecommendation';
  type: 'action';
  unsanitizedApiName: 'generate-advisor-recommendation';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateAdvisorRecommendation: generateAdvisorRecommendation = {
  apiName: 'generateAdvisorRecommendation',
  type: 'action',
  unsanitizedApiName: 'generate-advisor-recommendation',
  osdkMetadata: $osdkMetadata,
};
