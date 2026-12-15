import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openDisputeMediation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disputeType: {
      displayName: 'DisputeType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    mediatorId: {
      displayName: 'MediatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    resolutionScore: {
      displayName: 'ResolutionScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    resolvedAt: {
      displayName: 'ResolvedAt';
      multiplicity: false;
      nullable: false;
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
   * Creates a new dispute mediation record, assigns a mediator, and sets openedAt to the current timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disputeType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mediatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly openedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly resolutionScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly resolvedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new dispute mediation record, assigns a mediator, and sets openedAt to the current timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openDisputeMediation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openDisputeMediation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new dispute mediation record, assigns a mediator, and sets openedAt to the current timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} disputeType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [mediatorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} openedAt
 * @param {ActionParam.PrimitiveType<"double">} [resolutionScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} resolvedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openDisputeMediation extends ActionDefinition<openDisputeMediation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openDisputeMediation';
    description: 'Creates a new dispute mediation record, assigns a mediator, and sets openedAt to the current timestamp.';
    displayName: 'Open Dispute Mediation';
    modifiedEntities: {
      DisputeMediation: {
        created: true;
        modified: false;
      };
    };
    parameters: openDisputeMediation.ParamsDefinition;
    rid: 'ri.action.open-dispute-mediation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-dispute-mediation';

    signatures: openDisputeMediation.Signatures;
  };
  apiName: 'openDisputeMediation';
  type: 'action';
  unsanitizedApiName: 'open-dispute-mediation';
  osdkMetadata: typeof $osdkMetadata;
}

export const openDisputeMediation: openDisputeMediation = {
  apiName: 'openDisputeMediation',
  type: 'action',
  unsanitizedApiName: 'open-dispute-mediation',
  osdkMetadata: $osdkMetadata,
};
