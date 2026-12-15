import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logScaffoldInspection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    basePlateCount: {
      displayName: 'BasePlateCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    collapseHazardFlag: {
      displayName: 'CollapseHazardFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectCount: {
      displayName: 'DefectCount';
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
    inspectionDate: {
      displayName: 'InspectionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    inspectorId: {
      displayName: 'InspectorId';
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
    wallTieCount: {
      displayName: 'WallTieCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Record a scaffold erection or inspection event with wall-tie and base-plate findings.
   */
  export interface Params {
    readonly basePlateCount: ActionParam.PrimitiveType<'integer'>;

    readonly collapseHazardFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly inspectorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wallTieCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a scaffold erection or inspection event with wall-tie and base-plate findings.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logScaffoldInspection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logScaffoldInspection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a scaffold erection or inspection event with wall-tie and base-plate findings.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} basePlateCount
 * @param {ActionParam.PrimitiveType<"boolean">} [collapseHazardFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [defectCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} inspectionDate
 * @param {ActionParam.PrimitiveType<"string">} [inspectorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} wallTieCount
 */
export interface logScaffoldInspection extends ActionDefinition<logScaffoldInspection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logScaffoldInspection';
    description: 'Record a scaffold erection or inspection event with wall-tie and base-plate findings.';
    displayName: 'Log Scaffold Inspection';
    modifiedEntities: {
      ScaffoldInspection: {
        created: true;
        modified: false;
      };
    };
    parameters: logScaffoldInspection.ParamsDefinition;
    rid: 'ri.action.log-scaffold-inspection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-scaffold-inspection';

    signatures: logScaffoldInspection.Signatures;
  };
  apiName: 'logScaffoldInspection';
  type: 'action';
  unsanitizedApiName: 'log-scaffold-inspection';
  osdkMetadata: typeof $osdkMetadata;
}

export const logScaffoldInspection: logScaffoldInspection = {
  apiName: 'logScaffoldInspection',
  type: 'action',
  unsanitizedApiName: 'log-scaffold-inspection',
  osdkMetadata: $osdkMetadata,
};
