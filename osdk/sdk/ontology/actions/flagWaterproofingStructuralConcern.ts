import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagWaterproofingStructuralConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicationDate: {
      displayName: 'ApplicationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cureTimeHours: {
      displayName: 'CureTimeHours';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    materialType: {
      displayName: 'MaterialType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    structuralConcernFlag: {
      displayName: 'StructuralConcernFlag';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    surfaceAreaSqM: {
      displayName: 'SurfaceAreaSqM';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Raise a structural concern flag on a waterproofing application record for governor gate review.
   */
  export interface Params {
    readonly applicationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cureTimeHours?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly materialType: ActionParam.PrimitiveType<'string'>;

    readonly structuralConcernFlag: ActionParam.PrimitiveType<'boolean'>;

    readonly surfaceAreaSqM: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Raise a structural concern flag on a waterproofing application record for governor gate review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagWaterproofingStructuralConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagWaterproofingStructuralConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Raise a structural concern flag on a waterproofing application record for governor gate review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [applicationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [cureTimeHours]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} materialType
 * @param {ActionParam.PrimitiveType<"boolean">} structuralConcernFlag
 * @param {ActionParam.PrimitiveType<"double">} surfaceAreaSqM
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagWaterproofingStructuralConcern extends ActionDefinition<flagWaterproofingStructuralConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagWaterproofingStructuralConcern';
    description: 'Raise a structural concern flag on a waterproofing application record for governor gate review.';
    displayName: 'Flag Waterproofing Structural Concern';
    modifiedEntities: {
      WaterproofingApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: flagWaterproofingStructuralConcern.ParamsDefinition;
    rid: 'ri.action.flag-waterproofing-structural-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-waterproofing-structural-concern';

    signatures: flagWaterproofingStructuralConcern.Signatures;
  };
  apiName: 'flagWaterproofingStructuralConcern';
  type: 'action';
  unsanitizedApiName: 'flag-waterproofing-structural-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagWaterproofingStructuralConcern: flagWaterproofingStructuralConcern = {
  apiName: 'flagWaterproofingStructuralConcern',
  type: 'action',
  unsanitizedApiName: 'flag-waterproofing-structural-concern',
  osdkMetadata: $osdkMetadata,
};
