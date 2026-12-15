import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordPileDrivingVibration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    drivingDate: {
      displayName: 'DrivingDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    maxVibrationMmPerSec: {
      displayName: 'MaxVibrationMmPerSec';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    neighboringStructureId: {
      displayName: 'NeighboringStructureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    occupantDisturbanceReported: {
      displayName: 'OccupantDisturbanceReported';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pileCount: {
      displayName: 'PileCount';
      multiplicity: false;
      nullable: false;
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
    vibrationExceededThreshold: {
      displayName: 'VibrationExceededThreshold';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Log pile driving activity with ground-borne vibration measurements and neighboring-structure impact data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly drivingDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maxVibrationMmPerSec: ActionParam.PrimitiveType<'double'>;

    readonly neighboringStructureId: ActionParam.PrimitiveType<'string'>;

    readonly occupantDisturbanceReported?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pileCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vibrationExceededThreshold?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log pile driving activity with ground-borne vibration measurements and neighboring-structure impact data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordPileDrivingVibration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordPileDrivingVibration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log pile driving activity with ground-borne vibration measurements and neighboring-structure impact data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [drivingDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} maxVibrationMmPerSec
 * @param {ActionParam.PrimitiveType<"string">} neighboringStructureId
 * @param {ActionParam.PrimitiveType<"boolean">} [occupantDisturbanceReported]
 * @param {ActionParam.PrimitiveType<"integer">} pileCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [vibrationExceededThreshold]
 */
export interface recordPileDrivingVibration extends ActionDefinition<recordPileDrivingVibration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPileDrivingVibration';
    description: 'Log pile driving activity with ground-borne vibration measurements and neighboring-structure impact data.';
    displayName: 'Record Pile Driving Vibration';
    modifiedEntities: {
      PileDrivingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordPileDrivingVibration.ParamsDefinition;
    rid: 'ri.action.record-pile-driving-vibration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-pile-driving-vibration';

    signatures: recordPileDrivingVibration.Signatures;
  };
  apiName: 'recordPileDrivingVibration';
  type: 'action';
  unsanitizedApiName: 'record-pile-driving-vibration';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordPileDrivingVibration: recordPileDrivingVibration = {
  apiName: 'recordPileDrivingVibration',
  type: 'action',
  unsanitizedApiName: 'record-pile-driving-vibration',
  osdkMetadata: $osdkMetadata,
};
