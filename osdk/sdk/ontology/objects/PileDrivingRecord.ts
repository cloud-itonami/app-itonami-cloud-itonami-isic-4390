import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SpecializedTradeProject } from './SpecializedTradeProject.js';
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

export namespace PileDrivingRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'drivingDate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'maxVibrationMmPerSec'
    | 'neighboringStructureId'
    | 'occupantDisturbanceReported'
    | 'pileCount'
    | 'updatedAt'
    | 'validationDigest'
    | 'vibrationExceededThreshold';

  export interface Links {
    readonly parentProject: $SingleLinkAccessor<SpecializedTradeProject>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DrivingDate'
     */
    readonly drivingDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'MaxVibrationMmPerSec'
     */
    readonly maxVibrationMmPerSec: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NeighboringStructureId'
     */
    readonly neighboringStructureId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OccupantDisturbanceReported'
     */
    readonly occupantDisturbanceReported: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PileCount'
     */
    readonly pileCount: $PropType['integer'] | undefined;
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
     *   display name: 'VibrationExceededThreshold'
     */
    readonly vibrationExceededThreshold: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PileDrivingRecord, PileDrivingRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PileDrivingRecord.Props = keyof PileDrivingRecord.Props,
  > = $Osdk.Instance<PileDrivingRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PileDrivingRecord.Props = keyof PileDrivingRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PileDrivingRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PileDrivingRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PileDrivingRecord.ObjectSet;
    props: PileDrivingRecord.Props;
    linksType: PileDrivingRecord.Links;
    strictProps: PileDrivingRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PileDrivingRecord';
    description: 'Record of foundation-piling work including ground-borne vibration measurements and neighboring-structure impact assessments.';
    displayName: 'Pile Driving Record';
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
      parentProject: $ObjectMetadata.Link<SpecializedTradeProject, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DrivingDate'
       */
      drivingDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'MaxVibrationMmPerSec'
       */
      maxVibrationMmPerSec: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NeighboringStructureId'
       */
      neighboringStructureId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OccupantDisturbanceReported'
       */
      occupantDisturbanceReported: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PileCount'
       */
      pileCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'VibrationExceededThreshold'
       */
      vibrationExceededThreshold: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.PileDrivingRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PileDrivingRecord = {
  type: 'object',
  apiName: 'PileDrivingRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PileDrivingRecord',
  },
} satisfies PileDrivingRecord & { internalDoNotUseMetadata: { rid: string } } as PileDrivingRecord;
