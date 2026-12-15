import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitTradeAdvisorProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governorApprovalStatus: {
      displayName: 'GovernorApprovalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalType: {
      displayName: 'ProposalType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedAction: {
      displayName: 'ProposedAction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskAssessment: {
      displayName: 'RiskAssessment';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Submit an LLM-generated proposal-only artifact for governor review and approval.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalType: ActionParam.PrimitiveType<'string'>;

    readonly proposedAction: ActionParam.PrimitiveType<'string'>;

    readonly riskAssessment: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit an LLM-generated proposal-only artifact for governor review and approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitTradeAdvisorProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitTradeAdvisorProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit an LLM-generated proposal-only artifact for governor review and approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorApprovalStatus]
 * @param {ActionParam.PrimitiveType<"string">} proposalType
 * @param {ActionParam.PrimitiveType<"string">} proposedAction
 * @param {ActionParam.PrimitiveType<"string">} riskAssessment
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitTradeAdvisorProposal extends ActionDefinition<submitTradeAdvisorProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitTradeAdvisorProposal';
    description: 'Submit an LLM-generated proposal-only artifact for governor review and approval.';
    displayName: 'Submit Trade Advisor Proposal';
    modifiedEntities: {
      TradeAdvisorProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitTradeAdvisorProposal.ParamsDefinition;
    rid: 'ri.action.submit-trade-advisor-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-trade-advisor-proposal';

    signatures: submitTradeAdvisorProposal.Signatures;
  };
  apiName: 'submitTradeAdvisorProposal';
  type: 'action';
  unsanitizedApiName: 'submit-trade-advisor-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitTradeAdvisorProposal: submitTradeAdvisorProposal = {
  apiName: 'submitTradeAdvisorProposal',
  type: 'action',
  unsanitizedApiName: 'submit-trade-advisor-proposal',
  osdkMetadata: $osdkMetadata,
};
