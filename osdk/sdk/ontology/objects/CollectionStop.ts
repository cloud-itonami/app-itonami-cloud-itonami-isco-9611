import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CollectionRoute } from './CollectionRoute.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CollectionStop {
  export type PropertyKeys =
    | 'address'
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedVolumeLiters'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSpecialHandling'
    | 'routeId'
    | 'stopId'
    | 'stopSequence'
    | 'updatedAt'
    | 'validationDigest'
    | 'wasteType';

  export interface Links {
    readonly parentRoute: $SingleLinkAccessor<CollectionRoute>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Address'
     */
    readonly address: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedVolumeLiters'
     */
    readonly estimatedVolumeLiters: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSpecialHandling'
     */
    readonly isSpecialHandling: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RouteId'
     */
    readonly routeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StopId'
     */
    readonly stopId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StopSequence'
     */
    readonly stopSequence: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WasteType'
     */
    readonly wasteType: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CollectionStop, CollectionStop.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CollectionStop.Props = keyof CollectionStop.Props,
  > = $Osdk.Instance<CollectionStop, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CollectionStop.Props = keyof CollectionStop.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CollectionStop extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CollectionStop';
  primaryKeyApiName: 'stopId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CollectionStop.ObjectSet;
    props: CollectionStop.Props;
    linksType: CollectionStop.Links;
    strictProps: CollectionStop.StrictProps;
    requiredProps: 'stopId';
    apiName: 'CollectionStop';
    description: 'An individual waste or recycling collection point along a route.';
    displayName: 'Collection Stop';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      parentRoute: $ObjectMetadata.Link<CollectionRoute, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'stopId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Address'
       */
      address: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedVolumeLiters'
       */
      estimatedVolumeLiters: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSpecialHandling'
       */
      isSpecialHandling: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteId'
       */
      routeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StopId'
       */
      stopId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StopSequence'
       */
      stopSequence: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WasteType'
       */
      wasteType: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CollectionStop';
    status: 'ACTIVE';
    titleProperty: 'stopId';
    type: 'object';
    visibility: undefined;
  };
}

export const CollectionStop = {
  type: 'object',
  apiName: 'CollectionStop',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'stopId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CollectionStop',
  },
} satisfies CollectionStop & { internalDoNotUseMetadata: { rid: string } } as CollectionStop;
